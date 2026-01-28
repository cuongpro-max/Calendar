import React from 'react';

interface FloatingWishProps {
    isVisible: boolean;
    data: {
        emoji: string;
        title: string;
        content: string;
        dateKey?: string;
    } | null;
    onClose: () => void;
    onClick: () => void;
}

export default function FloatingWish({ isVisible, data, onClose, onClick }: FloatingWishProps) {
    const wishRef = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
        if (!isVisible || !wishRef.current) return;

        let target = 0;
        let current = 0;
        let lastY = window.scrollY;
        let animationFrameId: number;

        const animate = () => {
            if (wishRef.current) {
                current += (target - current) * 0.08; // Softer spring (0.08 -> 0.05)
                // Apply transform to the bubble, independent of the wrapper's centering
                wishRef.current.style.transform = `translateY(${current}px)`;
            }
            animationFrameId = requestAnimationFrame(animate);
        };

        const handleScroll = () => {
            const delta = window.scrollY - lastY;
            target += delta * 0.3; // Stronger reaction (0.3 -> 1.5)
            // Clamp the movement range (100 -> 500 for wider range)
            target = Math.max(-500, Math.min(150, target));
            lastY = window.scrollY;
        };

        window.addEventListener("scroll", handleScroll);
        animate();

        return () => {
            window.removeEventListener("scroll", handleScroll);
            cancelAnimationFrame(animationFrameId);
        };
    }, [isVisible]);

    if (!isVisible || !data) return null;

    return (
        <div className="floating-wish-wrapper">
            <div className="floating-wish" onClick={onClick} ref={wishRef}>
                <div className="wish-header">
                    <div className="wish-title-group">
                        <span id="wishEmoji">{data.emoji}</span>
                        <span id="wishTitle">{data.title}</span>
                    </div>
                    <button
                        className="wish-close"
                        onClick={(e) => {
                            e.stopPropagation();
                            onClose();
                        }}
                    >
                        ✖
                    </button>
                </div>
                <div className="wish-content">
                    {data.content}
                </div>
                <div className="wish-hint">(Nhấp để mở lì xì)</div>
            </div>
        </div>
    );
}
