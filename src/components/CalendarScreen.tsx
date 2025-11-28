import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Plus, Edit2, Trash2, MapPin, Clock } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { InstagramDock } from './InstagramDock';
import type { Screen, DateEvent } from '../App';

interface CalendarScreenProps {
  dates: DateEvent[];
  onNavigate: (screen: Screen) => void;
  onEditDate: (date: DateEvent) => void;
  onDeleteDate: (date: DateEvent) => void;
}

const typeLabels = {
  dinner: 'Cena',
  cinema: 'Cine',
  activity: 'Actividad',
  surprise: 'Sorpresa',
  custom: 'Personalizada'
};

const typeColors = {
  dinner: 'bg-pink-100 text-pink-700',
  cinema: 'bg-purple-100 text-purple-700',
  activity: 'bg-blue-100 text-blue-700',
  surprise: 'bg-amber-100 text-amber-700',
  custom: 'bg-rose-100 text-rose-700'
};

const monthNames = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
];

const dayNames = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];

export function CalendarScreen({ dates, onNavigate, onEditDate, onDeleteDate }: CalendarScreenProps) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDay, setSelectedDay] = useState<Date | null>(null);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);
  const startingDayOfWeek = (firstDayOfMonth.getDay() + 6) % 7; // Adjust so Monday = 0
  const daysInMonth = lastDayOfMonth.getDate();

  const previousMonth = () => {
    setCurrentDate(new Date(year, month - 1));
    setSelectedDay(null);
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1));
    setSelectedDay(null);
  };

  const hasDateOnDay = (day: number) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return dates.some(d => d.date === dateStr);
  };

  const getDatesForDay = (day: number) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return dates.filter(d => d.date === dateStr);
  };

  const handleDayClick = (day: number) => {
    const selected = new Date(year, month, day);
    setSelectedDay(selected);
  };

  const selectedDayDates = selectedDay ? getDatesForDay(selectedDay.getDate()) : [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50">
      <div className="max-w-2xl mx-auto px-6 py-8 pb-24">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-gray-900 mb-2">Calendario</h1>
          <p className="text-gray-600">Gestiona todas tus citas</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          <Card className="border-0 shadow-xl mb-6">
            <CardContent className="p-6">
              {/* Calendar Header */}
              <div className="flex items-center justify-between mb-6">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={previousMonth}
                  className="rounded-full"
                >
                  <ChevronLeft className="w-5 h-5" />
                </Button>
                <h2 className="text-gray-900">
                  {monthNames[month]} {year}
                </h2>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={nextMonth}
                  className="rounded-full"
                >
                  <ChevronRight className="w-5 h-5" />
                </Button>
              </div>

              {/* Day Names */}
              <div className="grid grid-cols-7 gap-2 mb-2">
                {dayNames.map((day) => (
                  <div key={day} className="text-center text-xs text-gray-500 py-2">
                    {day}
                  </div>
                ))}
              </div>

              {/* Calendar Grid */}
              <div className="grid grid-cols-7 gap-2">
                {Array.from({ length: startingDayOfWeek }).map((_, i) => (
                  <div key={`empty-${i}`} className="aspect-square" />
                ))}
                {Array.from({ length: daysInMonth }).map((_, i) => {
                  const day = i + 1;
                  const hasDate = hasDateOnDay(day);
                  const isSelected = selectedDay?.getDate() === day && 
                                    selectedDay?.getMonth() === month &&
                                    selectedDay?.getFullYear() === year;
                  const isToday = new Date().getDate() === day && 
                                 new Date().getMonth() === month &&
                                 new Date().getFullYear() === year;

                  return (
                    <motion.button
                      key={day}
                      onClick={() => handleDayClick(day)}
                      whileTap={{ scale: 0.95 }}
                      className={`
                        aspect-square rounded-xl flex items-center justify-center relative
                        transition-all duration-200
                        ${isSelected 
                          ? 'bg-gradient-to-br from-pink-500 to-rose-500 text-white shadow-lg scale-105' 
                          : isToday
                          ? 'bg-pink-100 text-pink-700'
                          : 'hover:bg-gray-100'
                        }
                      `}
                    >
                      <span className={isSelected ? '' : 'text-gray-700'}>{day}</span>
                      {hasDate && !isSelected && (
                        <div className="absolute bottom-1 w-1 h-1 bg-pink-500 rounded-full" />
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Selected Day Details */}
        <AnimatePresence mode="wait">
          {selectedDayDates.length > 0 && (
            <motion.div
              key={selectedDay?.toISOString()}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <h3 className="text-gray-700 mb-3">
                {selectedDay?.toLocaleDateString('es-ES', { 
                  weekday: 'long', 
                  day: 'numeric', 
                  month: 'long' 
                })}
              </h3>
              <div className="space-y-3">
                {selectedDayDates.map((date) => (
                  <Card key={date.id} className="border-0 shadow-lg">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <h4 className="text-gray-900 mb-2">{date.title}</h4>
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <Clock className="w-4 h-4" />
                              <span>{date.time}</span>
                            </div>
                            {date.location && (
                              <div className="flex items-center gap-2 text-sm text-gray-600">
                                <MapPin className="w-4 h-4" />
                                <span>{date.location}</span>
                              </div>
                            )}
                          </div>
                        </div>
                        <Badge className={typeColors[date.type]}>
                          {typeLabels[date.type]}
                        </Badge>
                      </div>

                      {date.notes && (
                        <p className="text-sm text-gray-600 mb-3 p-2 bg-gray-50 rounded-lg">
                          {date.notes}
                        </p>
                      )}

                      <div className="flex space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => onEditDate(date)}
                          className="w-full"
                        >
                          <Edit2 className="w-4 h-4 mr-2" />
                          Editar Cita
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => onDeleteDate(date)}
                          className="w-full"
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Eliminar Cita
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </motion.div>
          )}

          {selectedDay && selectedDayDates.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="border-0 bg-gray-50">
                <CardContent className="p-6 text-center">
                  <p className="text-gray-500 mb-4">No hay citas para este día</p>
                  <Button
                    size="sm"
                    onClick={() => onNavigate('create-date')}
                    className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Añadir Cita
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Instagram Style Dock */}
      <InstagramDock currentScreen="calendar" onNavigate={onNavigate} />
    </div>
  );
}