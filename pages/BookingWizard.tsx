import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const BookingWizard: React.FC = () => {
  const navigate = useNavigate();
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [currentMonth, setCurrentMonth] = useState(new Date());

  // Generate calendar days
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days: (Date | null)[] = [];
    
    // Add empty slots for days before month starts
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    // Add actual days
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day));
    }
    
    return days;
  };

  const days = getDaysInMonth(currentMonth);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 
                      'July', 'August', 'September', 'October', 'November', 'December'];

  const timeSlots = [
    '09:00 AM', '10:00 AM', '11:00 AM',
    '12:00 PM', '01:00 PM', '02:00 PM',
    '03:00 PM', '04:00 PM', '05:00 PM'
  ];

  const isPastDate = (date: Date) => {
    return date < today;
  };

  const isSameDay = (date1: Date | null, date2: Date | null) => {
    if (!date1 || !date2) return false;
    return date1.getDate() === date2.getDate() &&
           date1.getMonth() === date2.getMonth() &&
           date1.getFullYear() === date2.getFullYear();
  };

  const handlePrevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  const handleDateClick = (date: Date | null) => {
    if (!date || isPastDate(date)) return;
    setSelectedDate(date);
  };

  const handleTimeClick = (time: string) => {
    setSelectedTime(time);
  };

  const handleConfirm = () => {
    if (selectedDate && selectedTime) {
      // Handle appointment confirmation
      alert(`Appointment booked for ${selectedDate.toLocaleDateString()} at ${selectedTime}`);
      navigate('/home');
    }
  };

  const isConfirmEnabled = selectedDate !== null && selectedTime !== null;

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="bg-background sticky top-0 z-10 px-6 pt-6 pb-4">
        <div className="flex items-center gap-4 mb-6">
          <button 
            onClick={() => navigate('/home')} 
            className="p-2 -ml-2 text-text-main rounded-full hover:bg-primary/5"
          >
            <span className="material-symbols-outlined text-2xl">arrow_back</span>
          </button>
          <h1 className="text-2xl font-bold text-text-main">Book Appointment</h1>
        </div>
      </div>

      {/* Content */}
      <div className="px-6">
        {/* Title Section */}
        <div className="mb-6">
          <h2 className="text-4xl font-sans font-bold text-text-main mb-2">Select Date & Time</h2>
          <p className="text-text-muted text-lg">Choose a convenient slot for your appointment.</p>
        </div>

        {/* Calendar */}
        <div className="bg-white rounded-3xl p-6 shadow-lg mb-6">
          {/* Month Navigation */}
          <div className="flex items-center justify-between mb-6">
            <button 
              onClick={handlePrevMonth}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <h3 className="text-xl font-bold text-text-main">
              {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
            </h3>
            <button 
              onClick={handleNextMonth}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>

          {/* Weekday Headers */}
          <div className="grid grid-cols-7 gap-2 mb-3">
            {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((day) => (
              <div key={day} className="text-center text-sm font-medium text-text-muted py-2">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-2">
            {days.map((day, index) => {
              if (!day) {
                return <div key={`empty-${index}`} className="aspect-square" />;
              }
              
              const isPast = isPastDate(day);
              const isSelected = isSameDay(day, selectedDate);
              
              return (
                <button
                  key={index}
                  onClick={() => handleDateClick(day)}
                  disabled={isPast}
                  className={`
                    aspect-square rounded-full flex items-center justify-center text-lg font-medium transition-all
                    ${isPast ? 'text-gray-300 cursor-not-allowed' : 'hover:bg-primary/10 cursor-pointer'}
                    ${isSelected ? 'bg-primary text-white hover:bg-primary' : 'text-text-main'}
                  `}
                >
                  {day.getDate()}
                </button>
              );
            })}
          </div>
        </div>

        {/* Time Slots */}
        <div className="mb-6">
          <h3 className="text-xl font-bold text-text-main mb-4">Available Time Slots</h3>
          <div className="grid grid-cols-3 gap-3">
            {timeSlots.map((time) => {
              const isSelected = time === selectedTime;
              
              return (
                <button
                  key={time}
                  onClick={() => handleTimeClick(time)}
                  className={`
                    py-3 px-4 rounded-2xl font-medium text-base transition-all
                    ${isSelected 
                      ? 'bg-secondary text-text-main border-2 border-secondary' 
                      : 'bg-white text-text-main border-2 border-primary/10 hover:border-primary/30'
                    }
                  `}
                >
                  {time}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Sticky Confirm Button */}
      <div className="fixed bottom-0 left-0 right-0 p-6 bg-background/80 backdrop-blur-md">
        <button
          onClick={handleConfirm}
          disabled={!isConfirmEnabled}
          className={`
            w-full py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 transition-all
            ${isConfirmEnabled 
              ? 'bg-primary text-white shadow-lg shadow-primary/20' 
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }
          `}
        >
          Confirm Appointment
          <span className="material-symbols-outlined">arrow_forward</span>
        </button>
      </div>
    </div>
  );
};

export default BookingWizard;