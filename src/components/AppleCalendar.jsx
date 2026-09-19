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
      
      {/* Apple Calendar Card */}
      <div className="p-6 rounded-[28px] bg-white border border-slate-200/90 shadow-xl shadow-slate-900/5 space-y-5">
        
        {/* Calendar Header: Month + Nav */}
        <div className="flex items-center justify-between px-2 pb-2 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-emerald-100 border border-emerald-300 flex items-center justify-center text-emerald-800">
              <CalendarIcon className="w-4 h-4 text-emerald-700" />
            </div>
            <h4 className="text-base sm:text-lg font-black text-black">
              {monthNames[month]} {year}
            </h4>
          </div>

          <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-full border border-slate-200">
            <button
              type="button"
              onClick={prevMonth}
              className="w-8 h-8 rounded-full bg-white hover:bg-slate-200 text-black flex items-center justify-center shadow-sm transition-colors"
              title="Previous Month"
            >
              <ChevronLeft className="w-4 h-4 text-black" />
            </button>
            <button
              type="button"
              onClick={nextMonth}
              className="w-8 h-8 rounded-full bg-white hover:bg-slate-200 text-black flex items-center justify-center shadow-sm transition-colors"
              title="Next Month"
            >
              <ChevronRight className="w-4 h-4 text-black" />
            </button>
          </div>
        </div>

        {/* Days of the Week Header */}
        <div className="grid grid-cols-7 gap-1 text-center">
          {daysOfWeek.map((dayStr, idx) => (
            <div key={idx} className="text-xs font-black text-black uppercase tracking-wider py-1">
              {dayStr}
            </div>
          ))}
        </div>

        {/* Calendar Days Grid */}
        <div className="grid grid-cols-7 gap-1 sm:gap-2">
          {calendarDays.map((dayNum, idx) => {
            if (!dayNum) {
              return <div key={`empty-${idx}`} className="w-9 h-9 sm:w-10 sm:h-10"></div>;
            }

            const isoDate = formatISO(dayNum);
            const isSelected = selectedDate === isoDate;
            const isWeekend = (idx % 7 === 0) || (idx % 7 === 6);

            return (
              <button
                key={`day-${dayNum}`}
                type="button"
                onClick={() => onSelectDate(isoDate)}
                className={`w-9 h-9 sm:w-10 sm:h-10 mx-auto rounded-full flex items-center justify-center font-bold text-xs sm:text-sm transition-all duration-200 ${
                  isSelected
                    ? 'bg-emerald-700 text-white shadow-lg shadow-emerald-700/30 scale-105 font-black'
                    : isWeekend
                    ? 'text-slate-400 hover:bg-slate-100 hover:text-black'
                    : 'text-black hover:bg-emerald-50 hover:text-emerald-800'
                }`}
              >
                {dayNum}
              </button>
            );
          })}
        </div>

      </div>

      {/* Apple Time Slots Section */}
      <div className="p-6 rounded-[28px] bg-white border border-slate-200/90 shadow-xl shadow-slate-900/5 space-y-4">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-emerald-700" />
          <h5 className="text-sm font-black text-black">Available Consultation Times</h5>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {availableTimeSlots.map((time, tIdx) => {
            const isTimeSelected = selectedTime === time;
            return (
              <button
                key={tIdx}
                type="button"
                onClick={() => onSelectTime(time)}
                className={`px-4 py-3 rounded-full text-xs font-black transition-all flex items-center justify-center gap-1.5 ${
                  isTimeSelected
                    ? 'bg-emerald-700 text-white shadow-md shadow-emerald-700/25 border border-emerald-800'
                    : 'bg-slate-100 text-black hover:bg-emerald-50 hover:text-emerald-800 border border-slate-200'
                }`}
              >
                {isTimeSelected && <Check className="w-3.5 h-3.5 text-white" />}
                <span>{time}</span>
              </button>
            );
          })}
        </div>
      </div>

    </div>
  );
}
