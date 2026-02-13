import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Trophy, RefreshCcw } from 'lucide-react';

const Game: React.FC = () => {
    const [score, setScore] = useState(0);
    const [timeLeft, setTimeLeft] = useState(30);
    const [isPlaying, setIsPlaying] = useState(false);
    const [gameOver, setGameOver] = useState(false);
    const [items, setItems] = useState<{ id: number; x: number; y: number }[]>([]);

    useEffect(() => {
        if (isPlaying && timeLeft > 0) {
            const timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
            return () => clearInterval(timer);
        } else if (timeLeft === 0) {
            setGameOver(true);
            setIsPlaying(false);
        }
    }, [isPlaying, timeLeft]);

    useEffect(() => {
        if (isPlaying) {
            const spawner = setInterval(() => {
                setItems((prev) => [
                    ...prev,
                    { id: Date.now(), x: Math.random() * 80 + 10, y: Math.random() * 80 + 10 },
                ]);
            }, 800);
            return () => clearInterval(spawner);
        }
    }, [isPlaying]);

    const handleStart = () => {
        setIsPlaying(true);
        setScore(0);
        setTimeLeft(30);
        setGameOver(false);
        setItems([]);
    };

    const handleClick = (id: number) => {
        setScore((prev) => prev + 1);
        setItems((prev) => prev.filter((item) => item.id !== id));
    };

    return (
        <div className="flex flex-col h-full min-h-[400px] bg-pink-900/5 items-center justify-center relative overflow-hidden touch-none" style={{ touchAction: 'none' }}>
            {!isPlaying && !gameOver && (
                <div className="text-center space-y-4 z-10 px-4">
                    <h2 className="text-2xl font-bold text-pink-400">HEART CATCHER</h2>
                    <p className="text-sm text-pink-600">Catch as many hearts as you can!</p>
                    <button
                        onClick={handleStart}
                        className="px-6 py-2 bg-pink-600 text-black font-bold hover:bg-pink-500 rounded animate-bounce shadow-[0_4px_0_rgb(157,23,77)] active:shadow-none active:translate-y-1"
                    >
                        START GAME
                    </button>
                </div>
            )}

            {(isPlaying || gameOver) && (
                <div className="absolute top-2 w-full flex justify-between px-4 text-pink-400 font-bold z-10 text-xs md:text-sm">
                    <span>SCORE: {score}</span>
                    <span>TIME: {timeLeft}s</span>
                </div>
            )}

            {isPlaying && (
                <div className="absolute inset-0 select-none">
                    <AnimatePresence>
                        {items.map((item) => (
                            <motion.button
                                key={item.id}
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                exit={{ scale: 0 }}
                                style={{ left: `${item.x}%`, top: `${item.y}%` }}
                                className="absolute p-2 hover:scale-110 transition-transform cursor-pointer touch-manipulation"
                                onClick={() => handleClick(item.id)}
                            >
                                <Heart size={Math.min(32, window.innerWidth / 10)} className="text-red-500 drop-shadow-lg fill-red-500" />
                            </motion.button>
                        ))}
                    </AnimatePresence>
                </div>
            )}

            {gameOver && (
                <div className="text-center z-20 bg-black/90 p-6 md:p-8 rounded-lg border-2 border-pink-500 max-w-[90%] md:max-w-md mx-auto shadow-[0_0_20px_rgba(236,72,153,0.3)]">
                    <Trophy className="mx-auto text-yellow-500 mb-4" size={48} />
                    <h2 className="text-2xl md:text-3xl font-bold text-pink-400 mb-2">GAME OVER</h2>
                    <p className="text-lg md:text-xl text-white mb-4">Final Score: {score}</p>
                    <p className="text-sm text-pink-600 mb-6">
                        {score > 10 ? "WOW! SO MUCH LOVE!" : "Nice Try!"}
                    </p>
                    <button
                        onClick={handleStart}
                        className="flex items-center gap-2 mx-auto px-4 py-2 bg-pink-700 hover:bg-pink-600 text-white rounded transition-colors shadow-[0_3px_0_rgb(157,23,77)] active:shadow-none active:translate-y-1"
                    >
                        <RefreshCcw size={16} /> RESTART
                    </button>
                </div>
            )}
        </div>
    );
};

export default Game;
