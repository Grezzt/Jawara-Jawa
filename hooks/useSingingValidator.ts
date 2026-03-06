"use client";

import { useState, useEffect, useRef } from "react";

export type PitchData = {
  time: number;
  freq: number | null;
};

export type AccuracyStatus = "perfect" | "good" | "miss" | "silent";

interface UseSingingValidatorProps {
  targetSequence: PitchData[];
  isPlaying: boolean;
  currentTime: number;
  tolerance?: number; // +/- Hz, default 20
}

interface UseSingingValidatorResult {
  userPitch: number | null;
  targetPitch: number | null;
  accuracyStatus: AccuracyStatus;
  score: number;
  isModelLoaded: boolean;
  error: string | null;
}

const useSingingValidator = ({
  targetSequence,
  isPlaying,
  currentTime,
  tolerance = 20,
}: UseSingingValidatorProps): UseSingingValidatorResult => {
  const [userPitch, setUserPitch] = useState<number | null>(null);
  const [targetPitch, setTargetPitch] = useState<number | null>(null);
  const [accuracyStatus, setAccuracyStatus] = useState<AccuracyStatus>("silent");
  const [score, setScore] = useState<number>(0);
  const [isModelLoaded, setIsModelLoaded] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const audioContextRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const pitchDetectorRef = useRef<any>(null);
  const rafIdRef = useRef<number | null>(null);
  const lastProcessedTimeRef = useRef<number>(0);
  const lastTargetIndexRef = useRef<number>(0);

  // Initialize ml5 and Microphone
  useEffect(() => {
    let isMounted = true;

    const initPitchDetection = async () => {
      try {
        // Dynamically import ml5 to avoid SSR issues
        let ml5: any;
        try {
            const ml5Module = await import("ml5");
            ml5 = ml5Module.default || ml5Module;
        } catch (e) {
            console.warn("ml5 import failed", e);
        }
        
        if (!ml5) ml5 = (window as any).ml5;

        if (!ml5) {
          throw new Error("ml5 library not found");
        }

        const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
        const audioContext = new AudioContext();
        audioContextRef.current = audioContext;

        // Resume audio context if suspended (browser policy)
        if (audioContext.state === 'suspended') {
            await audioContext.resume();
        }

        const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
        streamRef.current = stream;

        // Define loop function
        const getPitch = () => {
          if (!pitchDetectorRef.current) return;

          pitchDetectorRef.current.getPitch((err: any, frequency: number) => {
            if (err) {
                console.error("Pitch detection error:", err);
            }
            if (isMounted) {
              const now = Date.now();
              // Throttle updates to ~10 times per second (100ms)
              if (now - lastProcessedTimeRef.current > 100) {
                  if (frequency) {
                    setUserPitch(frequency);
                  } else {
                    setUserPitch(null);
                  }
                  lastProcessedTimeRef.current = now;
              }
              // Continue loop
              rafIdRef.current = requestAnimationFrame(getPitch);
            }
          });
        };

        // Initialize pitch detection with CREPE model
        const pitchDetector = ml5.pitchDetection(
          "https://cdn.jsdelivr.net/gh/ml5js/ml5-data-and-models/models/pitch-detection/crepe/",
          audioContext,
          stream,
          () => {
            if (isMounted) {
              setIsModelLoaded(true);
              console.log("Model Loaded");
              getPitch(); // Start loop only after model is loaded
            }
          }
        );
        
        pitchDetectorRef.current = pitchDetector;

      } catch (err: any) {
        console.error("Error initializing pitch detection:", err);
        if (isMounted) setError(err.message || "Failed to initialize microphone");
      }
    };

    initPitchDetection();

    return () => {
      isMounted = false;
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, []);

  // Validation Logic
  useEffect(() => {
    if (!isPlaying || !targetSequence || targetSequence.length === 0) {
      setAccuracyStatus("silent");
      setTargetPitch(null);
      return;
    }

    // Optimized Target Search
    let bestFrame = targetSequence[lastTargetIndexRef.current];
    let minDiff = Math.abs(bestFrame.time - currentTime);
    
    // Try searching forward first (most common case)
    let i = lastTargetIndexRef.current;
    while (i < targetSequence.length) {
        const diff = Math.abs(targetSequence[i].time - currentTime);
        if (diff < minDiff) {
            minDiff = diff;
            bestFrame = targetSequence[i];
            lastTargetIndexRef.current = i;
        } else if (targetSequence[i].time > currentTime && diff > minDiff) {
            // If we've gone past the time and diff is increasing, stop
            break;
        }
        i++;
    }

    // If forward search didn't find a close match (e.g. user seeked back), search from start
    // This is a fallback; for a perfect implementation we'd search backward too or use binary search
    if (minDiff > 0.5) {
         // Reset and search from beginning if we are too far off
         // This handles seeking backwards
         let globalMinDiff = Infinity;
         let globalBestIndex = 0;
         
         for(let j=0; j < targetSequence.length; j++) {
             const diff = Math.abs(targetSequence[j].time - currentTime);
             if (diff < globalMinDiff) {
                 globalMinDiff = diff;
                 globalBestIndex = j;
             }
         }
         bestFrame = targetSequence[globalBestIndex];
         lastTargetIndexRef.current = globalBestIndex;
    }

    const closestFrame = bestFrame;

    // If the closest frame is too far away (e.g. > 0.5s), ignore it (gap in data)
    if (Math.abs(closestFrame.time - currentTime) > 0.5) {
        setTargetPitch(null);
        setAccuracyStatus("silent");
        return;
    }

    setTargetPitch(closestFrame.freq);

    // 2. Compare User Pitch vs Target Pitch
    if (closestFrame.freq === null) {
      // Target is silent/breath
      setAccuracyStatus("silent");
    } else if (userPitch) {
      const diff = Math.abs(userPitch - closestFrame.freq);

      if (diff <= tolerance) {
        setAccuracyStatus("perfect");
        setScore((prev) => Math.min(prev + 1, 100)); // Simple scoring increment
      } else if (diff <= tolerance * 2) {
        setAccuracyStatus("good");
        setScore((prev) => Math.min(prev + 0.5, 100));
      } else {
        setAccuracyStatus("miss");
        // Optional: Decrease score?
      }
    } else {
      // User is silent but target has pitch
      setAccuracyStatus("miss");
    }

  }, [userPitch, currentTime, isPlaying, targetSequence, tolerance]);

  return {
    userPitch,
    targetPitch,
    accuracyStatus,
    score,
    isModelLoaded,
    error,
  };
};

export default useSingingValidator;
