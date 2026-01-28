
import React, { useEffect, useState } from 'react';

export default function ScrollHorse() {
    const [scrollProgress, setScrollProgress] = useState(0);
    const [isGalloping, setIsGalloping] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
            const currentScroll = window.scrollY;
            const progress = (currentScroll / totalScroll) * 100;
            setScrollProgress(progress);

            // Swing effect when scrolling
            if (!isGalloping) setIsGalloping(true);

            // Debounce stop galloping
            clearTimeout((window as any).scrollTimeout);
            (window as any).scrollTimeout = setTimeout(() => {
                setIsGalloping(false);
            }, 200);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [isGalloping]);

    return (
        <div
            className="scroll-horse-container"
            style={{
                left: `calc(${scrollProgress}% - 50px)`, // -50px to center roughly or offset
                transform: isGalloping ? 'scaleX(1) translateY(-5px)' : 'scaleX(1) translateY(0)'
            }}
        >
            <div className="horse-speech-bubble" style={{ opacity: isGalloping ? 1 : 0 }}>
                Nhanh lên nào! 🐎
            </div>
            <img
                src="https://cdn.pixabay.com/animation/2022/10/17/00/48/00-48-56-670_512.gif"
                alt="Galloping Horse"
                className="horse-img"
            />
        </div>
    );
}
