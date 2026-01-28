import { useState, useEffect } from 'react';
import type React from 'react';
import confetti from 'canvas-confetti';
import '@/styles/tet-calendar.css';
import Onboarding from '@/components/Onboarding';
import FloatingWish from '@/components/FloatingWish'; // Remove or comment out if deleting file later
import RedEnvelopeModal from '@/components/RedEnvelopeModal';
import FireHorse from '@/components/FireHorse';
import { MONTH_THEMES, DAILY_ADVICE, TET_WISHES, HORSE_MESSAGES } from '@/data/calendarData';

// Dữ liệu ngày lễ Việt Nam 2026
const HOLIDAYS = {
  '1/1': { name: 'Tết Dương Lịch', type: 'national', effect: 'fireworks' },
  '17/2': { name: 'Mùng 1 Tết', type: 'tet', effect: 'fireworks' },
  '18/2': { name: 'Mùng 2 Tết', type: 'tet', effect: 'fireworks' },
  '19/2': { name: 'Mùng 3 Tết', type: 'tet', effect: 'fireworks' },
  '20/2': { name: 'Mùng 4 Tết', type: 'tet', effect: 'fireworks' },
  '21/2': { name: 'Mùng 5 Tết', type: 'tet', effect: 'fireworks' },
  '8/3': { name: 'Quốc tế Phụ nữ', type: 'special', effect: 'flowers' },
  '26/3': { name: 'Thành lập Đoàn', type: 'memorial', effect: 'shooting_star' },
  '30/4': { name: 'Giải phóng miền Nam', type: 'national', effect: 'fireworks' },
  '1/5': { name: 'Quốc tế Lao động', type: 'national', effect: 'fireworks' },
  '19/5': { name: 'Sinh nhật Bác Hồ', type: 'memorial', effect: 'flowers' },
  '1/6': { name: 'Quốc tế Thiếu nhi', type: 'special', effect: 'balloons' },
  '28/6': { name: 'Gia đình Việt Nam', type: 'special', effect: 'hearts' },
  '2/9': { name: 'Quốc Khánh', type: 'national', effect: 'fireworks' },
  '20/10': { name: 'Phụ nữ Việt Nam', type: 'special', effect: 'flowers' },
  '20/11': { name: 'Nhà giáo Việt Nam', type: 'special', effect: 'flowers' },
  '22/12': { name: 'Ngày thành lập Quân đội', type: 'memorial', effect: 'fireworks' },
  '25/12': { name: 'Giáng sinh', type: 'special', effect: 'snow' },
};

// Hàm chuyển đổi Dương lịch sang Âm lịch (cải tiến)
function getLunarDate(solarDay: number, solarMonth: number, solarYear: number): string {
  const lunarNewYear2026 = { day: 17, month: 2 };
  const daysInMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

  let daysSinceJan1 = 0;
  for (let i = 0; i < solarMonth - 1; i++) {
    daysSinceJan1 += daysInMonth[i];
  }
  daysSinceJan1 += solarDay;

  let tetDayOfYear = 0;
  for (let i = 0; i < lunarNewYear2026.month - 1; i++) {
    tetDayOfYear += daysInMonth[i];
  }
  tetDayOfYear += lunarNewYear2026.day;

  let daysDiff = daysSinceJan1 - tetDayOfYear;
  const lunarMonthDays = [29, 30, 29, 30, 29, 30, 29, 30, 29, 30, 29, 30];

  let lunarMonth = 1;
  let lunarDay = 1;

  if (daysDiff >= 0) {
    let remainingDays = daysDiff;
    while (remainingDays >= lunarMonthDays[lunarMonth - 1]) {
      remainingDays -= lunarMonthDays[lunarMonth - 1];
      lunarMonth++;
      if (lunarMonth > 12) lunarMonth = 1;
    }
    lunarDay = remainingDays + 1;
  } else {
    let remainingDays = Math.abs(daysDiff);
    lunarMonth = 12;
    while (remainingDays > lunarMonthDays[lunarMonth - 1]) {
      remainingDays -= lunarMonthDays[lunarMonth - 1];
      lunarMonth--;
      if (lunarMonth < 1) lunarMonth = 12;
    }
    lunarDay = lunarMonthDays[lunarMonth - 1] - remainingDays + 1;
  }

  return `${lunarDay}/${lunarMonth}`;
}

// Component cho một ngày trong lịch
function CalendarDay({
  day,
  month,
  year,
  isWeekend,
  isToday,
  onClick
}: any) {
  const lunarDate = getLunarDate(day, month, year);
  const dateKey = `${day}/${month}`;
  const holiday = HOLIDAYS[dateKey];

  return (
    <div
      className={`calendar-day ${isWeekend ? 'weekend' : ''} ${isToday ? 'today' : ''} ${holiday ? 'holiday' : ''} ${holiday?.type || ''}`}
      style={{ animationDelay: `${Math.random() * 0.5}s` } as React.CSSProperties}
      onClick={() => onClick({ day, month, year, lunarDate, holiday })}
    >
      {holiday && <div className="holiday-badge">🎊</div>}
      <div className="solar-date">{day}</div>
      <div className="lunar-date">{lunarDate}</div>
      {holiday && <div className="holiday-name">{holiday.name}</div>}
    </div>
  );
}

// DayDetailModal removed in favor of RedEnvelopeModal


// Component cho một tháng
function MonthCalendar({ month, year, onDayClick }: any) {
  const monthNames = [
    'Tháng Một', 'Tháng Hai', 'Tháng Ba', 'Tháng Tư',
    'Tháng Năm', 'Tháng Sáu', 'Tháng Bảy', 'Tháng Tám',
    'Tháng Chín', 'Tháng Mười', 'Tháng Mười Một', 'Tháng Mười Hai'
  ];

  const daysInMonth = new Date(year, month, 0).getDate();
  // Sử dụng giờ trưa để tránh lỗi timezone
  const firstDayOfMonth = new Date(year, month - 1, 1, 12, 0, 0).getDay();

  const today = new Date();
  const isCurrentMonth = today.getFullYear() === year && today.getMonth() === month - 1;
  const currentDay = today.getDate();

  const days = [];

  for (let i = 0; i < firstDayOfMonth; i++) {
    days.push(<div key={`empty-${i}`} className="calendar-day empty"></div>);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const dayOfWeek = new Date(year, month - 1, day).getDay();
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
    const isToday = isCurrentMonth && day === currentDay;

    // Calculate isFuture
    const currentDate = new Date(year, month - 1, day);
    const checkToday = new Date();
    checkToday.setHours(0, 0, 0, 0);
    const isFuture = currentDate > checkToday;

    days.push(
      <CalendarDay
        key={day}
        day={day}
        month={month}
        year={year}
        isWeekend={isWeekend}
        isToday={isToday}
        isFuture={isFuture}
        onClick={onDayClick}
      />
    );
  }

  // Pad to 42 cells (6 rows) to ensure equal height for all months
  while (days.length < 42) {
    const i = days.length;
    days.push(<div key={`empty-end-${i}`} className="calendar-day empty"></div>);
  }

  // Lấy theme từ data
  const theme = MONTH_THEMES[month - 1];

  return (
    <div className="month-container">
      {/* Banner chủ đề tháng */}
      <div className="month-theme-banner" style={{ background: theme.gradient }}>
        <div className="theme-icon">{theme.icon}</div>
        <div className="theme-content">
          <h3 className="theme-title">{theme.title}</h3>
          <p className="theme-description">Tháng {month}</p>
        </div>
        <div className="floating-particles">
          <span className="particle">{theme.particle}</span>
          <span className="particle">{theme.particle}</span>
          <span className="particle">✨</span>
        </div>
      </div>

      {/* Tên tháng */}
      <div className="month-header">
        <h2 className="month-name">{monthNames[month - 1]}</h2>
      </div>

      {/* Các ngày trong tuần */}
      <div className="weekdays">
        <div className="weekday weekend">CN</div>
        <div className="weekday">T2</div>
        <div className="weekday">T3</div>
        <div className="weekday">T4</div>
        <div className="weekday">T5</div>
        <div className="weekday">T6</div>
        <div className="weekday weekend">T7</div>
      </div>

      {/* Lưới các ngày */}
      <div className="days-grid">
        {days}
      </div>
    </div>
  );
}

// Component hiệu ứng pháo hoa
// Helper to trigger confetti based on type
const triggerConfetti = (type: string, config?: any) => {
  const duration = 3000;
  const animationEnd = Date.now() + duration;

  if (type === 'fireworks') {
    const interval: any = setInterval(function () {
      const timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) return clearInterval(interval);

      const particleCount = 50 * (timeLeft / duration);
      confetti({
        startVelocity: 30,
        spread: 360,
        ticks: 60,
        zIndex: 20000,
        particleCount,
        origin: { x: Math.random(), y: Math.random() - 0.2 }
      });
    }, 250);
    return () => clearInterval(interval);
  }

  else if (type === 'snow') {
    const end = Date.now() + 5000;
    const interval: any = setInterval(() => {
      if (Date.now() > end) return clearInterval(interval);
      confetti({
        particleCount: 1,
        startVelocity: 0,
        ticks: 200,
        origin: { x: Math.random(), y: 0 },
        colors: ['#ffffff'],
        shapes: ['circle'],
        gravity: 0.3,
        scalar: 0.8,
        drift: Math.random() - 0.5,
        zIndex: 20000
      });
    }, 50);
    return () => clearInterval(interval);
  }

  else if (type === 'hearts') {
    const end = Date.now() + 3000;
    const interval: any = setInterval(() => {
      if (Date.now() > end) return clearInterval(interval);
      confetti({
        particleCount: 5,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#FF0000', '#FF69B4', '#FFC0CB'],
        shapes: ['heart' as any], // Shapes specific
        scalar: 2, // Bigger hearts
        zIndex: 20000
      });
    }, 100);
    return () => clearInterval(interval);
  }

  else if (type === 'flowers' || type === 'emoji') {
    // Confetti doesn't support custom emojis directly easily without shape 'image' which needs setup
    // Fallback to cleaner simple confetti for "flowers" using flower colors
    const colors = type === 'flowers' ? ['#FFC0CB', '#FF69B4', '#FF1493', '#DB7093'] : ['#FFD700', '#FFA500'];

    const end = Date.now() + 3000;
    const interval: any = setInterval(() => {
      if (Date.now() > end) return clearInterval(interval);
      confetti({
        particleCount: 7,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors,
        zIndex: 20000
      });
      confetti({
        particleCount: 7,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors,
        zIndex: 20000
      });
    }, 150);
    return () => clearInterval(interval);
  }
};

// Component mưa emoji (generic effect)
function EmojiRain({ emojis }: { emojis: string[] }) {
  return (
    <div className="falling-flowers-container">
      {[...Array(20)].map((_, i) => (
        <div key={i} className="falling-flower" style={{
          left: `${Math.random() * 100}%`,
          animationDelay: `${Math.random() * 2}s`,
          animationDuration: `${3 + Math.random() * 2}s`,
          fontSize: `${1.5 + Math.random()}rem`
        } as React.CSSProperties}>
          {emojis[Math.floor(Math.random() * emojis.length)]}
        </div>
      ))}
    </div>
  );
}

export default function App() {
  const [mounted, setMounted] = useState(false);
  const [selectedDay, setSelectedDay] = useState<any>(null);
  const [showFireworks, setShowFireworks] = useState(false);
  const [userData, setUserData] = useState<{ name: string, goal: string } | null>(null);
  const [showFireHorse, setShowFireHorse] = useState(false);

  // Effect state
  const [activeEffect, setActiveEffect] = useState<{ type: string, config?: any } | null>(null);

  // Effect trigger using confetti
  useEffect(() => {
    if (activeEffect) {
      const cleanup = triggerConfetti(activeEffect.type, activeEffect.config);
      return () => { if (cleanup) cleanup(); };
    }
  }, [activeEffect]);

  useEffect(() => {
    setMounted(true);
    // Print initial fireworks
    triggerConfetti('fireworks');

    // Trigger Fire Horse after a short delay
    const timer = setTimeout(() => setShowFireHorse(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleOnboardingComplete = (name: string, goal: string) => {
    localStorage.setItem('tetUser_name', name);
    localStorage.setItem('tetUser_goal', goal);
    setUserData({ name, goal });
  };

  const handleDayClick = (dayInfo: any) => {
    setSelectedDay(dayInfo);

    if (dayInfo.holiday && dayInfo.holiday.effect) {
      const effectType = dayInfo.holiday.effect;

      // Map effect types to state
      if (effectType === 'fireworks') {
        setActiveEffect({ type: 'fireworks' });
      } else if (effectType === 'flowers') {
        setActiveEffect({ type: 'flowers' });
      } else if (effectType === 'balloons') {
        setActiveEffect({ type: 'emoji', config: ['🎈', '✨', '🎉'] });
      } else if (effectType === 'hearts') {
        setActiveEffect({ type: 'emoji', config: ['❤️', '💖', '🥰'] });
      } else if (effectType === 'snow') {
        setActiveEffect({ type: 'emoji', config: ['❄️', '☃️', '🌨️'] });
      } else if (effectType === 'shooting_star') {
        setActiveEffect({ type: 'emoji', config: ['🌠', '⭐', '✨'] });
      }

      // Auto clear effect after 5 seconds
      setTimeout(() => setActiveEffect(null), 5000);
    }
  };

  const year = 2026;

  if (!userData) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  return (
    <div className={`tet-calendar-app ${mounted ? 'mounted' : ''}`}>

      {/* Fire Horse Animation */}
      {showFireHorse && <FireHorse onComplete={() => setShowFireHorse(false)} />}

      {/* Header với họa tiết Tết */}
      <header className="tet-header" onClick={() => setShowFireHorse(true)} style={{ cursor: 'pointer' }}>
        <div className="decoration-left">🌸🏮🌸</div>
        <div className="header-content">
          <h1 className="main-title">Lịch Tết 2026</h1>
          <p className="subtitle">Chào {userData.name}, chúc bạn đạt được "{userData.goal}"!</p>
          <div className="tet-wishes">
            <span className="wish-item">Phúc</span>
            <span className="wish-item">Lộc</span>
            <span className="wish-item">Thọ</span>
          </div>
        </div>
        <div className="decoration-right">🌸🏮🌸</div>
      </header>

      {/* Chú thích ngày lễ */}
      <div className="legend-container">
        <h3 className="legend-title">📌 Chú thích</h3>
        <div className="legend-items">
          <div className="legend-item">
            <span className="legend-color national"></span>
            <span>Ngày lễ Quốc gia</span>
          </div>
          <div className="legend-item">
            <span className="legend-color tet"></span>
            <span>Tết Nguyên Đán</span>
          </div>
          <div className="legend-item">
            <span className="legend-color special"></span>
            <span>Ngày lễ đặc biệt</span>
          </div>
          <div className="legend-item">
            <span className="legend-color memorial"></span>
            <span>Ngày kỷ niệm</span>
          </div>
        </div>
      </div>

      {/* Họa tiết mây cách điệu */}
      <div className="clouds">
        <div className="cloud cloud-1">☁️</div>
        <div className="cloud cloud-2">☁️</div>
        <div className="cloud cloud-3">☁️</div>
      </div>

      {/* Lưới 12 tháng */}
      <main className="calendar-grid">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((month) => (
          <MonthCalendar
            key={month}
            month={month}
            year={year}
            onDayClick={handleDayClick}
          />
        ))}
      </main>

      {/* Modal chi tiết ngày */}
      {/* Modal chi tiết ngày (Red Envelope Style for all) */}
      {selectedDay && (
        <RedEnvelopeModal
          dayInfo={selectedDay}
          userName={userData.name}
          onClose={() => setSelectedDay(null)}
        />
      )}


      {/* Footer */}
      <footer className="tet-footer" onClick={() => setShowFireHorse(true)} style={{ cursor: 'pointer' }}>
        <p>🎊 Chúc Mừng Năm Mới 2026 - Mã Đáo Thành Công 🎊</p>
        <div className="footer-decorations">
          <span>🧧</span>
          <span>🌸</span>
          <span>🐴</span>
          <span>🌸</span>
          <span>🧧</span>
        </div>
      </footer>
    </div>
  );
}
