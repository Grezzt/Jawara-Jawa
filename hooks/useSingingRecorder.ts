"use client";

import { useState, useRef, useEffect } from "react";

export type PitchData = {
  time: number;
  freq: number | null;
};

export type ProcessingState = "idle" | "recording" | "processing" | "completed";

interface UseSingingRecorderProps {
  targetSequence: PitchData[];
  tolerance?: number; // +/- Hz, default 20
}

interface UseSingingRecorderResult {
  startRecording: () => Promise<void>;
  stopRecording: () => void;
  cancelRecording: () => void;
  processingState: ProcessingState;
  score: number;
  feedbackMessage: string;
  error: string | null;
  recordedAudioUrl: string | null;
}

const useSingingRecorder = ({
  targetSequence,
  tolerance = 20,
}: UseSingingRecorderProps): UseSingingRecorderResult => {
  const [processingState, setProcessingState] = useState<ProcessingState>("idle");
  const [score, setScore] = useState<number>(0);
  const [feedbackMessage, setFeedbackMessage] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [recordedAudioUrl, setRecordedAudioUrl] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const audioContextRef = useRef<AudioContext | null>(null);
  const ml5Ref = useRef<any>(null);
  const analysisCleanupRef = useRef<(() => void) | null>(null); // Store cleanup function

  // Load ml5 once
  useEffect(() => {
    const loadMl5 = async () => {
        try {
            let ml5: any;
            try {
                const ml5Module = await import("ml5");
                ml5 = ml5Module.default || ml5Module;
            } catch (e) {
                console.warn("ml5 import failed", e);
            }
            if (!ml5) ml5 = (window as any).ml5;
            if (ml5) ml5Ref.current = ml5;
        } catch (e) {
            console.error("Failed to load ml5", e);
        }
    };
    loadMl5();
  }, []);

  // Cleanup AudioContext on unmount
  useEffect(() => {
    return () => {
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, []);

  // Cleanup recorded URL when it changes
  useEffect(() => {
    return () => {
      if (recordedAudioUrl) {
        URL.revokeObjectURL(recordedAudioUrl);
      }
    };
  }, [recordedAudioUrl]);

  const startRecording = async () => {
    try {
      setError(null);
      setScore(0);
      setFeedbackMessage("");
      setRecordedAudioUrl(null); // Clear previous recording URL to free memory
      chunksRef.current = [];

      // Initialize AudioContext here (User Gesture Context)
      if (!audioContextRef.current || audioContextRef.current.state === 'closed') {
          const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
          audioContextRef.current = new AudioContext();
      }
      if (audioContextRef.current.state === 'suspended') {
          await audioContextRef.current.resume();
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
          channelCount: 1,
          sampleRate: 44100,
        },
      });
      const mediaRecorder = new MediaRecorder(stream);

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunksRef.current.push(e.data);
        }
      };

      mediaRecorder.start();
      mediaRecorderRef.current = mediaRecorder;
      setProcessingState("recording");
    } catch (err: any) {
      console.error("Error starting recording:", err);
      setError("Gagal memulai rekaman. Pastikan izin mikrofon aktif.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
      mediaRecorderRef.current.stop();
      
      // Stop all tracks to turn off the microphone
      mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());

      mediaRecorderRef.current.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        const url = URL.createObjectURL(blob);
        setRecordedAudioUrl(url);
        setProcessingState("processing");
        processAudio(blob, url);
      };
    }
  };

  const cancelRecording = () => {
    // 1. Stop MediaRecorder without triggering processing
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.onstop = null; // Remove handler
      if (mediaRecorderRef.current.state !== "inactive") {
        mediaRecorderRef.current.stop();
      }
      mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
    }

    // 2. Stop any ongoing analysis
    if (analysisCleanupRef.current) {
        analysisCleanupRef.current();
        analysisCleanupRef.current = null;
    }

    // 3. Reset State
    setProcessingState("idle");
    setScore(0);
    setFeedbackMessage("");
    setRecordedAudioUrl(null);
    chunksRef.current = [];
  };

  const processAudio = async (blob: Blob, audioUrl: string) => {
    try {
      const ml5 = ml5Ref.current;
      if (!ml5) throw new Error("ml5 library not loaded yet");

      const audioContext = audioContextRef.current;
      if (!audioContext) throw new Error("AudioContext not initialized");

      // 3. Create Audio Element from URL (Reuse the one created for UI)
      const audioEl = new Audio(audioUrl);
      // Important: We need to play it to analyze it with ml5's stream-based approach
      // Note: createMediaElementSource will re-route audio into the graph, so it won't play to speakers automatically
      
      // Setup Audio Graph for Noise Filtering (Layer 3)
      const source = audioContext.createMediaElementSource(audioEl);
      
      // High-pass filter (80Hz)
      const highPass = audioContext.createBiquadFilter();
      highPass.type = "highpass";
      highPass.frequency.value = 80;

      // Low-pass filter (2000Hz) - Human voice range usually < 1100Hz but harmonics exist
      const lowPass = audioContext.createBiquadFilter();
      lowPass.type = "lowpass";
      lowPass.frequency.value = 2000;

      // Analyser for Audio Gate (Layer 2)
      const analyser = audioContext.createAnalyser();
      analyser.fftSize = 2048;

      // Destination for ml5
      const destination = audioContext.createMediaStreamDestination();

      // Connect: Source -> HighPass -> LowPass -> Analyser -> Destination
      source.connect(highPass);
      highPass.connect(lowPass);
      lowPass.connect(analyser);
      analyser.connect(destination);
      
      const cleanup = () => {
          source.disconnect();
          highPass.disconnect();
          lowPass.disconnect();
          analyser.disconnect();
          destination.disconnect();
          audioEl.pause();
          audioEl.src = "";
      };
      analysisCleanupRef.current = cleanup;

      // 5. Initialize Pitch Detection
      const pitchDetector = ml5.pitchDetection(
        "https://cdn.jsdelivr.net/gh/ml5js/ml5-data-and-models/models/pitch-detection/crepe/",
        audioContext,
        destination.stream,
        () => {
          // Model Loaded
          analyzePitchSequence(pitchDetector, audioEl, analyser, cleanup);
        }
      );

    } catch (err: any) {
      console.error("Error processing audio:", err);
      setError("Gagal memproses audio.");
      setProcessingState("idle");
    }
  };

  const analyzePitchSequence = (pitchDetector: any, audioEl: HTMLAudioElement, analyser: AnalyserNode, cleanup: () => void) => {
    const userPitchData: PitchData[] = [];
    let rafId: number;
    const dataArray = new Uint8Array(analyser.frequencyBinCount);

    const collectPitch = () => {
      if (audioEl.paused || audioEl.ended) {
        cancelAnimationFrame(rafId);
        cleanup(); // Disconnect audio nodes
        console.log("Analysis finished. Collected samples:", userPitchData.length);
        finalizeAnalysis(userPitchData);
        return;
      }

      // Layer 2: Audio Gate (RMS Threshold)
      analyser.getByteTimeDomainData(dataArray);
      let sum = 0;
      for (let i = 0; i < dataArray.length; i++) {
        const x = (dataArray[i] - 128) / 128.0;
        sum += x * x;
      }
      const rms = Math.sqrt(sum / dataArray.length);

      // Threshold 0.02 (adjustable)
      if (rms < 0.02) {
        // Silence detected, skip pitch detection for this frame
        rafId = requestAnimationFrame(collectPitch);
        return;
      }

      pitchDetector.getPitch((err: any, frequency: number) => {
        if (frequency) {
          userPitchData.push({
            time: audioEl.currentTime,
            freq: frequency
          });
        }
        rafId = requestAnimationFrame(collectPitch);
      });
    };

    audioEl.play().then(() => {
      console.log("Starting playback for analysis...");
      collectPitch();
    }).catch(e => {
        console.error("Playback failed", e);
        setError("Gagal memutar audio untuk analisis.");
        setProcessingState("idle");
    });
  };

  const finalizeAnalysis = (userPitchData: PitchData[]) => {
    console.log("Finalizing analysis...", { userSamples: userPitchData.length, targetSamples: targetSequence.length });
    
    if (userPitchData.length === 0) {
      setScore(0);
      setFeedbackMessage("Tidak ada suara terdeteksi.");
      setProcessingState("completed");
      return;
    }

    // 1. Normalize: Calculate Mean Frequency (Key)
    const userFreqs = userPitchData.map(d => d.freq!).filter(f => f > 0);
    const targetFreqs = targetSequence.map(d => d.freq!).filter(f => f !== null);

    console.log("Frequencies:", { userFreqCount: userFreqs.length, targetFreqCount: targetFreqs.length });

    if (userFreqs.length === 0 || targetFreqs.length === 0) {
        setScore(0);
        setFeedbackMessage("Data tidak cukup.");
        setProcessingState("completed");
        return;
    }

    const userMean = userFreqs.reduce((a, b) => a + b, 0) / userFreqs.length;
    const targetMean = targetFreqs.reduce((a, b) => a + b, 0) / targetFreqs.length;
    
    const keyShift = targetMean - userMean;
    console.log("Normalization:", { userMean, targetMean, keyShift });

    // 2. Compare
    let totalScore = 0;
    let matchCount = 0;

    // We iterate through target sequence and find closest user pitch in time
    targetSequence.forEach(targetFrame => {
        if (targetFrame.freq === null) return; // Skip silence in target

        // Find user frame close to this time
        const userFrame = userPitchData.find(u => Math.abs(u.time - targetFrame.time) < 0.2); // 200ms window

        if (userFrame && userFrame.freq) {
            const normalizedUserFreq = userFrame.freq + keyShift;
            const diff = Math.abs(normalizedUserFreq - targetFrame.freq);
            
            // Debug log for first few frames
            if (matchCount < 5) {
                console.log("Frame comparison:", { 
                    time: targetFrame.time, 
                    target: targetFrame.freq, 
                    userRaw: userFrame.freq, 
                    userNorm: normalizedUserFreq, 
                    diff 
                });
            }

            if (diff <= tolerance) {
                totalScore += 1;
            } else if (diff <= tolerance * 2) {
                totalScore += 0.5;
            }
            matchCount++;
        }
    });

    console.log("Scoring:", { totalScore, matchCount });

    // Calculate percentage
    const finalScore = matchCount > 0 ? (totalScore / matchCount) * 100 : 0;
    
    setScore(Math.round(finalScore));
    
    if (finalScore > 80) setFeedbackMessage("Luar Biasa! Nada Anda sangat tepat.");
    else if (finalScore > 60) setFeedbackMessage("Bagus! Terus berlatih.");
    else setFeedbackMessage("Perlu latihan lagi. Coba dengarkan nadanya lebih teliti.");

    setProcessingState("completed");
  };

  return {
    startRecording,
    stopRecording,
    cancelRecording,
    processingState,
    score,
    feedbackMessage,
    error,
    recordedAudioUrl
  };
};

export default useSingingRecorder;
