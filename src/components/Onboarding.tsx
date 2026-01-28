
import React, { useState } from 'react';
import '@/styles/tet-calendar.css'; // Re-use main styles or add specific ones

interface OnboardingProps {
    onComplete: (name: string, goal: string) => void;
}

export default function Onboarding({ onComplete }: OnboardingProps) {
    const [name, setName] = useState('');
    const [goal, setGoal] = useState('');
    const [step, setStep] = useState(1);

    const handleNext = () => {
        if (step === 1 && name.trim()) {
            setStep(2);
        } else if (step === 2 && goal.trim()) {
            onComplete(name, goal);
        }
    };

    return (
        <div className="onboarding-overlay">
            <div className="onboarding-card">
                {step === 1 ? (
                    <div className="step-content">
                        <h2>Chào bạn mới! 👋</h2>
                        <p>Năm 2026 này, chúng ta sẽ gọi bạn là gì?</p>
                        <input
                            type="text"
                            placeholder="Tên của bạn..."
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleNext()}
                            autoFocus
                        />
                    </div>
                ) : (
                    <div className="step-content">
                        <h2>Chào {name}, 🌟</h2>
                        <p>Điều bạn mong muốn nhất trong năm Bính Ngọ 2026 là gì?</p>
                        <input
                            type="text"
                            placeholder="Ví dụ: Sức khỏe, Thăng tiến..."
                            value={goal}
                            onChange={(e) => setGoal(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleNext()}
                            autoFocus
                        />
                    </div>
                )}

                <button
                    className="next-btn"
                    onClick={handleNext}
                    disabled={step === 1 ? !name.trim() : !goal.trim()}
                >
                    {step === 1 ? 'Tiếp tục 👉' : 'Bắt đầu hành trình 🚀'}
                </button>
            </div>
        </div>
    );
}
