declare module 'ml5' {
    export interface PitchDetector {
        getPitch(callback: (error: any, frequency: number) => void): void;
    }

    export function pitchDetection(
        modelUrl: string,
        audioContext: AudioContext,
        stream: MediaStream,
        modelLoadedCallback: () => void
    ): PitchDetector;

    const ml5: {
        pitchDetection: typeof pitchDetection;
    };

    export default ml5;
}
