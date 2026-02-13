import React from 'react';
import { useAudio } from '../../context/AudioContext';
import { Music, Music2 } from 'lucide-react';
import { motion } from 'framer-motion';

const MusicControl: React.FC = () => {
    const { isPlaying, toggleAudio } = useAudio();

    return (
        <motion.button
            onClick={toggleAudio}
            className={`flex items-center gap-2 px-3 py-1 rounded-full border border-pink-500/30 transition-all ${isPlaying ? 'bg-pink-500/20 text-pink-400' : 'bg-black/40 text-pink-900 border-pink-900/30'
                }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
        >
            <div className="relative">
                {isPlaying ? (
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                    >
                        <Music2 size={16} />
                    </motion.div>
                ) : (
                    <Music size={16} />
                )}
                {isPlaying && (
                    <motion.div
                        className="absolute -top-1 -right-1 w-2 h-2 bg-pink-500 rounded-full"
                        animate={{ scale: [1, 1.5, 1] }}
                        transition={{ duration: 1, repeat: Infinity }}
                    />
                )}
            </div>
            <span className="text-[10px] font-pixel tracking-tighter">
                {isPlaying ? 'BGM ON' : 'BGM OFF'}
            </span>
        </motion.button>
    );
};

export default MusicControl;
