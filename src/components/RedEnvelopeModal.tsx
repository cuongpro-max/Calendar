import React, { useState } from 'react';
import ReactDOM from 'react-dom';
import { DAILY_ADVICE, TET_WISHES } from '@/data/calendarData';

interface RedEnvelopeProps {
    onClose: () => void;
    dayInfo: any;
    userName: string;
}

export default function RedEnvelopeModal({ onClose, dayInfo, userName }: RedEnvelopeProps) {
    // Auto-open if holiday
    const isHoliday = !!dayInfo.holiday;
    const [isOpen, setIsOpen] = useState(isHoliday);
    const [showContent, setShowContent] = useState(isHoliday);

    const randomWish = TET_WISHES[Math.floor(Math.random() * TET_WISHES.length)];
    const randomAdvice = DAILY_ADVICE[Math.floor(Math.random() * DAILY_ADVICE.length)];

    const handleOpen = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (isOpen) return;
        setIsOpen(true);
        // Play sound dummy
        // const audio = new Audio('/assets/sounds/open.mp3'); audio.play();

        setTimeout(() => {
            setShowContent(true);
        }, 800);
    };

    return ReactDOM.createPortal(
        <div className={`modal-overlay ${dayInfo.holiday ? 'festive' : 'light'}`} onClick={onClose}>
            <div
                className={`red-envelope-card ${isOpen ? 'open' : ''}`}
                onClick={(e) => { e.stopPropagation(); if (!isOpen) handleOpen(e); }}
            >
                {!isOpen && (
                    <div className="envelope-cover">
                        <div className="envelope-decor">🧧</div>
                        <h3>Mở Lì Xì</h3>
                        <p>Nhấp để nhận lộc đầu năm</p>
                        <div className="click-hint">👇</div>
                    </div>
                )}

                {isOpen && (
                    <div className={`envelope-content ${showContent ? 'show' : ''}`}>
                        <button className="modal-close" onClick={onClose}>✕</button>
                        <div className="content-header">
                            <div className="day-badge">{dayInfo.day}/{dayInfo.month}</div>
                            <h2>Lộc Xuân Cho {userName}</h2>
                        </div>

                        <div className="wish-box">
                            <p className="big-wish">"{randomWish}"</p>
                        </div>

                        <div className="advice-box">
                            <span>💡 Lời khuyên hôm nay:</span>
                            <p>{randomAdvice}</p>
                        </div>

                        {dayInfo.holiday && (
                            <div className="holiday-info">
                                <span className="star">⭐</span>
                                <span>Hôm nay là {dayInfo.holiday.name}</span>
                            </div>
                        )}

                        <div className="coins-falling">
                            <span>💰</span><span>💰</span><span>💰</span>
                        </div>
                    </div>
                )}
            </div>
        </div>,
        document.body
    );
}
