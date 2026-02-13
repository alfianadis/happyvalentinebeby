import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAudio } from '../context/AudioContext';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const Home: React.FC = () => {
    const navigate = useNavigate();
    const { playAudio } = useAudio();

    const handleStart = () => {
        playAudio();
        navigate('/message');
    };

    return (
        <div className="flex flex-col items-center justify-center h-full text-center space-y-8">
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8 }}
            >
                <h1 className="text-3xl md:text-6xl text-pink-400 font-bold mb-4 animate-pulse shadow-pink-500 drop-shadow-[0_0_10px_rgba(236,72,153,0.5)]">
                    HAPPY<br />VALENTINE'S
                </h1>
                <p className="text-sm md:text-xl text-pink-600">PLAYER 2 READY?</p>
            </motion.div>

            <motion.button
                onClick={handleStart}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="group relative px-6 md:px-8 py-2 md:py-3 bg-pink-900/20 border-2 border-pink-500 text-pink-400 font-pixel text-base md:text-lg hover:bg-pink-500 hover:text-black transition-colors"
            >
                <span className="flex items-center gap-2">
                    <Heart size={20} className="animate-blink" /> PRESS START
                </span>
                {/* Button Glow */}
                <div className="absolute inset-0 bg-pink-500/20 blur-lg rounded-lg opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.button>

            <div className="absolute bottom-4 text-[8px] md:text-[10px] text-pink-800">
                © 2026 RETRO LOVE CO.
            </div>
        </div>
    );
};

export default Home;
