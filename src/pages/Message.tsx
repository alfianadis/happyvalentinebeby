import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import confetti from 'canvas-confetti';

const Message: React.FC = () => {
    const navigate = useNavigate();
    const message = `
Hello My Valentine! Beby Maurencia ❤️

Selamat Hari Kasih Sayang untuk orang yang selalu aku semogakan.

Terima kasih sudah jadi alasan senyumku setiap hari.
Thank you for being my favorite notification and my favorite person.

Semoga kita selalu saling jaga dan tetap satu sama lain.

Love you always, sayanggg 🤍
    `.trim();

    const [displayedText, setDisplayedText] = useState('');
    const [index, setIndex] = useState(0);
    const typingSound = useRef<HTMLAudioElement | null>(null);

    useEffect(() => {
        // Initialize sound
        typingSound.current = new Audio('https://www.soundjay.com/communication/typewriter-clack-1.mp3');
        typingSound.current.volume = 0.3;
    }, []);

    useEffect(() => {
        if (index < message.length) {
            const timeout = setTimeout(() => {
                setDisplayedText((prev) => prev + message[index]);
                setIndex((prev) => prev + 1);

                // Play typing sound
                if (typingSound.current) {
                    typingSound.current.currentTime = 0;
                    typingSound.current.play().catch(() => {
                        // Ignore play errors
                    });
                }
            }, 70); // Slightly slower for better sound sync
            return () => clearTimeout(timeout);
        } else {
            // Trigger confetti when typing finishes
            confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#ff0000', '#ff69b4', '#ffffff']
            });
        }
    }, [index, message]);

    return (
        <div className="flex flex-col h-full relative">
            <div className="flex-1 bg-pink-900/10 p-4 border-2 border-pink-700/50 rounded-lg overflow-y-auto mb-16 custom-scrollbar shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]">
                <pre className="font-pixel whitespace-pre-wrap text-xs md:text-base leading-relaxed text-pink-300">
                    {displayedText}
                    <span className="animate-blink">_</span>
                </pre>
            </div>

            <div className="absolute bottom-0 right-0 p-4 w-full flex justify-end bg-gradient-to-t from-[#100510] via-[#100510] to-transparent">
                {index >= message.length && (
                    <motion.button
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        onClick={() => navigate('/gallery')}
                        className="flex items-center gap-2 px-4 py-2 bg-pink-600 text-black font-bold hover:bg-pink-500 transition-colors border-b-4 border-pink-800 active:border-b-0 active:translate-y-1 text-sm md:text-base"
                    >
                        SWEET MEMORIES <ChevronRight size={16} />
                    </motion.button>
                )}
            </div>
        </div>
    );
};

export default Message;
