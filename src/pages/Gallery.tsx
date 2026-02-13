import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Gamepad2, Maximize2 } from 'lucide-react';

// Importing local images
import beby1 from '../assets/images/beby1.jpeg';
import beby2 from '../assets/images/beby2.jpeg';
import beby3 from '../assets/images/beby3.jpeg';
import beby4 from '../assets/images/beby4.jpeg';
import beby5 from '../assets/images/beby5.jpeg';
import beby6 from '../assets/images/beby6.jpeg';
import beby7 from '../assets/images/beby7.jpeg';
import beby8 from '../assets/images/beby8.jpeg';
import beby9 from '../assets/images/beby9.jpeg';
import beby10 from '../assets/images/beby10.jpeg';
import beby11 from '../assets/images/beby11.jpeg';
import beby12 from '../assets/images/beby12.jpeg';
import beby13 from '../assets/images/beby13.jpeg';
import beby14 from '../assets/images/beby14.jpeg';

const Gallery: React.FC = () => {
    const navigate = useNavigate();
    const [viewMode, setViewMode] = useState<'album' | 'detail'>('album');

    const imageData = [
        { src: beby1, description: "Foto pertama kitaaaaa ❤️" },
        { src: beby2, description: "Huru hara nyari polo putih ✨" },
        { src: beby3, description: "That smile always makes my day!" },
        { src: beby4, description: "Kamu baru putus! 🌸" },
        { src: beby5, description: "Nemenin beli sendal 💖" },
        { src: beby6, description: "Ciye mau mualaf wkwk ⏳" },
        { src: beby7, description: "Akhirnya kita jalan lagi yangg 🌎" },
        { src: beby14, description: "Nunggu mba2 lama banget ini 🌟" },
        { src: beby8, description: "Abis confest xixixi 🏠" },
        { src: beby9, description: "Kemayoran - Sentul - TMII  🦄" },
        { src: beby10, description: "Pertama kali kamu bilang sayang aku! 🌦️" },
        { src: beby11, description: "I love you more than words can say 💌" },
        { src: beby12, description: "Happy Valentine Beby! 💘" },
        { src: beby13, description: "Stay here with me forever ♾️" },
    ];

    const [currentIndex, setCurrentIndex] = useState(0);

    const nextImage = () => {
        setCurrentIndex((prev) => (prev + 1) % imageData.length);
    };

    const prevImage = () => {
        setCurrentIndex((prev) => (prev - 1 + imageData.length) % imageData.length);
    };

    const openImage = (index: number) => {
        setCurrentIndex(index);
        setViewMode('detail');
    };

    return (
        <div className="flex flex-col min-h-full items-center py-2 md:py-4 w-full">
            <div className="w-full flex justify-between items-center mb-4 px-2 border-b-2 border-pink-500/30 pb-2">
                <h2 className="text-lg md:text-xl text-pink-400 font-pixel">
                    {viewMode === 'album' ? 'LOVE ALBUM' : `PHOTO [0${currentIndex + 1}]`}
                </h2>
                {viewMode === 'detail' && (
                    <button
                        onClick={() => setViewMode('album')}
                        className="p-1 px-3 bg-pink-500/20 text-pink-400 border border-pink-500/50 rounded flex items-center gap-1 hover:bg-pink-500 hover:text-black transition-colors text-xs md:text-sm font-pixel"
                    >
                        <ChevronLeft size={16} /> KEMBALI
                    </button>
                )}
            </div>

            <div className="flex-1 w-full px-2">
                <AnimatePresence mode='wait'>
                    {viewMode === 'album' ? (
                        <motion.div
                            key="album"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 pb-4"
                        >
                            {imageData.map((img, idx) => (
                                <motion.div
                                    key={idx}
                                    whileHover={{ scale: 1.05, rotate: idx % 2 === 0 ? 2 : -2 }}
                                    onClick={() => openImage(idx)}
                                    className="relative aspect-square bg-white p-1.5 md:p-2 shadow-lg cursor-pointer group"
                                >
                                    <img src={img.src} className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all" alt="" />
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
                            className="flex flex-col items-center justify-center min-h-[400px] py-4"
                        >
                            {/* Polaroid Layout */}
                            <div className="relative w-full max-w-[280px] md:max-w-sm bg-white shadow-2xl overflow-hidden transform rotate-1 flex flex-col">
                                <div className="p-3 md:p-4 pb-0">
                                    <div className="relative aspect-square overflow-hidden bg-zinc-100 border border-zinc-200">
                                        <motion.img
                                            key={currentIndex}
                                            src={imageData[currentIndex].src}
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            transition={{ duration: 0.3 }}
                                            className="w-full h-full object-cover filter contrast-[1.05] brightness-[1.02]"
                                            alt={`Memory ${currentIndex + 1}`}
                                        />
                                    </div>
                                </div>

                                {/* Polaroid Caption Area */}
                                <div className="md:p-1 md:pb-3 flex flex-col items-center justify-center min-h-[80px] md:min-h-[100px] text-center px-4">
                                    <motion.p
                                        key={`desc-${currentIndex}`}
                                        initial={{ opacity: 0, y: 5 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="text-zinc-700 text-sm md:text-base font-medium font-sans italic leading-relaxed"
                                        style={{ fontFamily: "'Dancing Script', cursive, sans-serif" }}
                                    >
                                        {imageData[currentIndex].description}
                                    </motion.p>
                                    <span className="mt-2 text-[10px] uppercase tracking-widest text-zinc-400 font-sans">
                                        Photo {currentIndex + 1} of {imageData.length}
                                    </span>
                                </div>

                                {/* Tape effect */}
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-6 bg-pink-100/40 backdrop-blur-sm -rotate-2 shadow-sm border border-white/20 z-10" />
                            </div>

                            {/* Navigation controls moved down for better spacing */}
                            <div className="flex gap-6 md:gap-8 items-center mt-8">
                                <button onClick={prevImage} className="p-2 hover:bg-pink-500/20 text-pink-400 rounded-full transition-all active:scale-95 border border-pink-500/30">
                                    <ChevronLeft size={28} />
                                </button>
                                <button
                                    onClick={() => setViewMode('album')}
                                    className="px-4 py-2 rounded-full text-xs font-pixel bg-pink-500/10 text-pink-500 border border-pink-500/30 hover:bg-pink-500 hover:text-black transition-all uppercase tracking-wider shadow-sm active:scale-95"
                                >
                                    KEMBALI
                                </button>
                                <button onClick={nextImage} className="p-2 hover:bg-pink-500/20 text-pink-400 rounded-full transition-all active:scale-95 border border-pink-500/30">
                                    <ChevronRight size={28} />
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            <div className="w-full mt-auto pt-6 pb-2 flex justify-center">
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
