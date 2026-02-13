import React, { createContext, useContext, useRef, useState } from 'react';

interface AudioContextType {
    isPlaying: boolean;
    toggleAudio: () => void;
    playAudio: () => void;
    volume: number;
    setVolume: (vol: number) => void;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export const AudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    // Using a sample 8-bit track (need to replace with actual asset or user upload later)
    // For now using a placeholder URL or we can use a local file if provided.
    // I'll assume a file 'bgm.mp3' exists in public or use a reliable CDN link for 8-bit birthday song.
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [volume, setVolumeState] = useState(0.5);

    const toggleAudio = () => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause();
            } else {
                audioRef.current.play().catch(e => console.error("Playback failed", e));
            }
            setIsPlaying(!isPlaying);
        }
    };

    const playAudio = () => {
        if (audioRef.current && !isPlaying) {
            audioRef.current.play().then(() => setIsPlaying(true)).catch(e => console.error(e));
        }
    };

    const setVolume = (vol: number) => {
        if (audioRef.current) {
            audioRef.current.volume = vol;
            setVolumeState(vol);
        }
    }

    return (
        <AudioContext.Provider value={{ isPlaying, toggleAudio, playAudio, volume, setVolume }}>
            {/* Using a royalty-free 8-bit style track from a CDN or placeholder */}
            <audio
                ref={audioRef}
                src="https://www.chosic.com/wp-content/uploads/2020/06/Warm-Memories-Emotional-Inspiring-Piano.mp3"
                loop
                onEnded={() => setIsPlaying(false)}
            />
            {children}
        </AudioContext.Provider>
    );
};

export const useAudio = () => {
    const context = useContext(AudioContext);
    if (context === undefined) {
        throw new Error('useAudio must be used within an AudioProvider');
    }
    return context;
};
