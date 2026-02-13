import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Gamepad2, LayoutGrid, Maximize2 } from 'lucide-react';

const Gallery: React.FC = () => {
    const navigate = useNavigate();
    const [viewMode, setViewMode] = useState<'album' | 'detail'>('album');
    const images = [
        "https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=1000&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=1000&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1530103862676-de3c9da59af7?q=80&w=1000&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?q=80&w=1000&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1516589174184-c6858b16ecb0?q=80&w=1000&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1464349153735-7db50ed83c84?q=80&w=1000&auto=format&fit=crop"
    ];

    const [currentIndex, setCurrentIndex] = useState(0);

    const nextImage = () => {
        setCurrentIndex((prev) => (prev + 1) % images.length);
    };

    const prevImage = () => {
        setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    };

    const openImage = (index: number) => {
        setCurrentIndex(index);
        setViewMode('detail');
    };

    return (
        <div className="flex flex-col h-full items-center py-2 md:py-4">
            <div className="w-full flex justify-between items-center mb-4 px-2 border-b-2 border-pink-500/30 pb-2">
                <h2 className="text-lg md:text-xl text-pink-400 font-pixel">
                    {viewMode === 'album' ? 'LOVE ALBUM' : `PHOTO [0${currentIndex + 1}]`}
                </h2>
                {viewMode === 'detail' && (
                    <button
                        onClick={() => setViewMode('album')}
                        className="p-1 px-3 bg-pink-500/20 text-pink-400 border border-pink-500/50 rounded flex items-center gap-1 hover:bg-pink-500 hover:text-black transition-colors text-xs"
                    >
                        <LayoutGrid size={14} /> ALBUM
                    </button>
                )}
            </div>

            <div className="flex-1 w-full overflow-y-auto custom-scrollbar px-2">
                <AnimatePresence mode='wait'>
                    {viewMode === 'album' ? (
                        <motion.div
                            key="album"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="grid grid-cols-2 md:grid-cols-3 gap-4"
                        >
                            {images.map((img, idx) => (
                                <motion.div
                                    key={idx}
                                    whileHover={{ scale: 1.05, rotate: idx % 2 === 0 ? 2 : -2 }}
                                    onClick={() => openImage(idx)}
                                    className="relative aspect-square bg-white p-2 shadow-lg cursor-pointer group"
                                >
                                    <img src={img} className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all" alt="" />
                                    {/* Corner decorations */}
                                    <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-pink-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-pink-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                        <div className="bg-pink-500/80 p-2 rounded-full text-black">
                                            <Maximize2 size={16} />
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    ) : (
                        <motion.div
                            key="detail"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 1.1 }}
                            className="flex flex-col items-center justify-center h-full min-h-[350px]"
                        >
                            <div className="relative w-full max-w-[280px] md:max-w-sm aspect-square bg-white p-3 md:p-4 shadow-2xl relative">
                                <motion.img
                                    key={currentIndex}
                                    src={images[currentIndex]}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ duration: 0.3 }}
                                    className="w-full h-full object-cover filter contrast-110"
                                    alt={`Memory ${currentIndex + 1}`}
                                />
                                {/* Polaroid caption area */}
                                <div className="h-8 md:h-12 flex items-center justify-center">
                                    <span className="text-zinc-400 text-[10px] md:text-xs italic font-sans">
                                        Forever & Always ❤️
                                    </span>
                                </div>
                                {/* Tape effect */}
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-6 bg-pink-100/30 backdrop-blur-sm rotate-1 shadow-sm border border-white/20" />
                            </div>

                            <div className="flex gap-8 items-center mt-6">
                                <button onClick={prevImage} className="p-2 hover:bg-pink-500/20 text-pink-400 rounded-full transition-all active:scale-95 border border-pink-500/30">
                                    <ChevronLeft size={32} />
                                </button>
                                <span className="text-sm font-pixel text-pink-500 bg-pink-500/10 px-4 py-1 rounded-full border border-pink-500/20">
                                    {currentIndex + 1} / {images.length}
                                </span>
                                <button onClick={nextImage} className="p-2 hover:bg-pink-500/20 text-pink-400 rounded-full transition-all active:scale-95 border border-pink-500/30">
                                    <ChevronRight size={32} />
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            <div className="w-full mt-auto pt-4 flex justify-center">
                <button
                    onClick={() => navigate('/game')}
                    className="flex items-center gap-2 px-6 py-2 bg-pink-700 text-white font-bold hover:bg-pink-600 transition-all rounded shadow-[0_4px_0_rgb(190,24,93)] active:shadow-none active:translate-y-[4px] text-sm md:text-base group"
                >
                    BONUS STAGE <Gamepad2 size={20} className="group-hover:rotate-12 transition-transform" />
                </button>
            </div>
        </div>
    );
};

export default Gallery;
