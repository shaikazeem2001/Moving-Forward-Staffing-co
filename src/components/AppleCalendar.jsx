import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Clock, Calendar as CalendarIcon, Check } from 'lucide-react';

export default function AppleCalendar({ selectedDate, onSelectDate, selectedTime, onSelectTime }) {
  // Current month view state (defaults to September 2026 or current)
  const [currentMonth, setCurrentMonth] = useState(new Date(2026, 8, 1)); // September 2026

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const daysOfWeek = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

  // Helper functions
  const getDaysInMonth = (year, month) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (year, month) => {
    return new Date(year, month, 1).getDay();
  };

  const prevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);

  // Generate calendar grid array
  const calendarDays = [];
  for (let i = 0; i < firstDay; i++) {
    calendarDays.push(null);
  }
  for (let d = 1; d <= daysInMonth; d++) {
    calendarDays.push(d);
  }

  const formatISO = (day) => {
    const mm = String(month + 1).padStart(2, '0');
    const dd = String(day).padStart(2, '0');
    return `${year}-${mm}-${dd}`;
  };

  const availableTimeSlots = [
    '09:00 AM',
    '10:30 AM',
    '01:00 PM',
    '02:30 PM',
    '04:00 PM'
  ];

  return (
    <div className="space-y-6">
      
      {/* Luxury Black & White Calendar Card */}
      <div className="p-4 sm:p-7 rounded-2xl sm:rounded-[28px] bg-[#0a0a0a] border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.8)] space-y-5 sm:space-y-6 text-white">
        
        {/* Calendar Header: Month + Nav */}
        <div className="flex items-center justify-between px-1 pb-3 border-b border-white/10">
          <div className="flex items-center gap-2 sm:gap-2.5">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-white">
              <CalendarIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
            </div>
            <h4 className="text-sm sm:text-lg font-serif-luxury font-light text-white tracking-wide">
              {monthNames[month]} <span className="font-mono text-zinc-400 text-xs sm:text-sm">{year}</span>
            </h4>
          </div>

          <div className="flex items-center gap-1 sm:gap-1.5 bg-white/5 p-1 rounded-full border border-white/10">
            <button
              type="button"
              onClick={prevMonth}
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-transparent hover:bg-white/10 text-white flex items-center justify-center transition-colors cursor-pointer"
              title="Previous Month"
            >
              <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
            </button>
            <button
              type="button"
              onClick={nextMonth}
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-transparent hover:bg-white/10 text-white flex items-center justify-center transition-colors cursor-pointer"
              title="Next Month"
            >
              <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
            </button>
          </div>
        </div>

        {/* Days of the Week Header */}
        <div className="grid grid-cols-7 gap-1 text-center">
          {daysOfWeek.map((dayStr, idx) => (
            <div key={idx} className="text-[10px] sm:text-[11px] font-mono font-medium text-zinc-500 uppercase tracking-widest py-1">
              {dayStr}
            </div>
          ))}
        </div>

        {/* Calendar Days Grid */}
        <div className="grid grid-cols-7 gap-1 sm:gap-2">
          {calendarDays.map((dayNum, idx) => {
            if (!dayNum) {
              return <div key={`empty-${idx}`} className="w-8 h-8 sm:w-10 sm:h-10"></div>;
            }

            const isoDate = formatISO(dayNum);
            const isSelected = selectedDate === isoDate;
            const isWeekend = (idx % 7 === 0) || (idx % 7 === 6);

            return (
              <button
                key={`day-${dayNum}`}
                type="button"
                onClick={() => onSelectDate(isoDate)}
                className={`w-8 h-8 sm:w-10 sm:h-10 mx-auto rounded-full flex items-center justify-center text-[11px] sm:text-sm transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-white text-black font-black shadow-[0_0_20px_rgba(255,255,255,0.4)] scale-105'
                    : isWeekend
                    ? 'text-zinc-500 hover:bg-white/10 hover:text-white'
                    : 'text-zinc-200 hover:bg-white/10 hover:text-white font-medium'
                }`}
              >
                {dayNum}
              </button>
            );
          })}
        </div>

      </div>

      {/* Available Consultation Times Section (Luxury Black & White) */}
      <div className="p-4 sm:p-7 rounded-2xl sm:rounded-[28px] bg-[#0a0a0a] border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.8)] space-y-4 text-white">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-white" />
          <h5 className="text-[11px] sm:text-xs font-mono uppercase tracking-widest text-zinc-400 font-semibold">Available Consultation Times</h5>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-2.5">
          {availableTimeSlots.map((time, tIdx) => {
            const isTimeSelected = selectedTime === time;
            return (
              <button
                key={tIdx}
                type="button"
                onClick={() => onSelectTime(time)}
                className={`px-3 py-2.5 sm:px-4 sm:py-3 rounded-full text-[11px] sm:text-xs font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  isTimeSelected
                    ? 'bg-white text-black font-bold shadow-[0_0_15px_rgba(255,255,255,0.3)] border border-white scale-102'
                    : 'bg-white/5 text-zinc-300 hover:bg-white/10 hover:text-white border border-white/10 hover:border-white/20'
                }`}
              >
                {isTimeSelected && <Check className="w-3.5 h-3.5 text-black" />}
                <span>{time}</span>
              </button>
            );
          })}
        </div>
      </div>

    </div>
  );
}
