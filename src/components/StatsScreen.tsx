import { motion } from 'framer-motion';
import { Calendar, TrendingUp, User, Heart, Plus, DollarSign, BarChart3 } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import type { Screen, DateEvent } from '../App';

interface StatsScreenProps {
  dates: DateEvent[];
  onNavigate: (screen: Screen) => void;
}

const typeLabels = {
  dinner: 'Cena',
  cinema: 'Cine',
  activity: 'Actividad',
  surprise: 'Sorpresa',
  custom: 'Personalizada'
};

const COLORS = ['#ec4899', '#a855f7', '#3b82f6', '#f59e0b', '#f43f5e'];

export function StatsScreen({ dates, onNavigate }: StatsScreenProps) {
  // Calculate stats
  const totalDates = dates.length;
  const averageBudget = dates.reduce((sum, d) => sum + (d.budget || 0), 0) / (dates.filter(d => d.budget).length || 1);
  
  // Dates by month
  const monthCounts: { [key: string]: number } = {};
  dates.forEach(date => {
    const month = new Date(date.date).toLocaleDateString('es-ES', { month: 'short' });
    monthCounts[month] = (monthCounts[month] || 0) + 1;
  });
  const monthData = Object.entries(monthCounts).map(([name, count]) => ({ name, count }));

  // Dates by type
  const typeCounts: { [key: string]: number } = {};
  dates.forEach(date => {
    typeCounts[date.type] = (typeCounts[date.type] || 0) + 1;
  });
  const typeData = Object.entries(typeCounts).map(([type, value]) => ({ 
    name: typeLabels[type as keyof typeof typeLabels], 
    value 
  }));

  // Upcoming vs past
  const now = new Date();
  const upcomingCount = dates.filter(d => new Date(d.date) >= now).length;
  const pastCount = dates.filter(d => new Date(d.date) < now).length;

  // Weekly frequency
  const weeksWithDates = new Set(dates.map(d => {
    const date = new Date(d.date);
    const week = Math.floor(date.getTime() / (7 * 24 * 60 * 60 * 1000));
    return week;
  })).size;
  const frequency = weeksWithDates > 0 ? (totalDates / weeksWithDates).toFixed(1) : '0';

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50">
      <div className="max-w-2xl mx-auto px-6 py-8 pb-24">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-gray-900 mb-2">Estadísticas</h1>
          <p className="text-gray-600">Tu actividad y tendencias</p>
        </motion.div>

        {/* KPI Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="grid grid-cols-2 gap-4 mb-8"
        >
          <Card className="border-0 shadow-lg">
            <CardContent className="p-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-pink-100 rounded-xl flex items-center justify-center">
                  <Heart className="w-5 h-5 text-pink-600" />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-gray-600">Total de Citas</p>
                  <p className="text-pink-600">{totalDates}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardContent className="p-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                  <DollarSign className="w-5 h-5 text-purple-600" />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-gray-600">Gasto Medio</p>
                  <p className="text-purple-600">{averageBudget.toFixed(0)}€</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardContent className="p-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-blue-600" />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-gray-600">Próximas</p>
                  <p className="text-blue-600">{upcomingCount}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardContent className="p-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-rose-100 rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-rose-600" />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-gray-600">Frecuencia</p>
                  <p className="text-rose-600">{frequency}/semana</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Charts */}
        {monthData.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mb-6"
          >
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <h3 className="text-gray-900 mb-4">Citas por Mes</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={monthData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis dataKey="name" stroke="#9ca3af" />
                      <YAxis stroke="#9ca3af" />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'white', 
                          border: 'none', 
                          borderRadius: '0.75rem',
                          boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                        }}
                      />
                      <Bar dataKey="count" fill="url(#colorGradient)" radius={[8, 8, 0, 0]} />
                      <defs>
                        <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#ec4899" />
                          <stop offset="100%" stopColor="#f43f5e" />
                        </linearGradient>
                      </defs>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {typeData.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="mb-6"
          >
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <h3 className="text-gray-900 mb-4">Tipos de Citas</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={typeData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {typeData.map((_, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'white', 
                          border: 'none', 
                          borderRadius: '0.75rem',
                          boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <Card className="border-0 bg-gradient-to-br from-pink-50 to-rose-50">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-pink-600" />
                </div>
                <h3 className="text-gray-900">Resumen</h3>
              </div>
              <div className="space-y-2 text-sm text-gray-700">
                <p>• Has planificado <span className="text-pink-600">{totalDates} citas</span></p>
                <p>• <span className="text-pink-600">{upcomingCount} próximas</span> y <span className="text-gray-500">{pastCount} pasadas</span></p>
                <p>• Frecuencia promedio: <span className="text-pink-600">{frequency} citas/semana</span></p>
                {averageBudget > 0 && (
                  <p>• Inversión media por cita: <span className="text-pink-600">{averageBudget.toFixed(0)}€</span></p>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-lg border-t border-gray-200">
        <div className="max-w-2xl mx-auto px-6 py-4">
          <div className="flex items-center justify-around">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onNavigate('home')}
            >
              <Heart className="w-5 h-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onNavigate('calendar')}
            >
              <Calendar className="w-5 h-5" />
            </Button>
            <Button
              size="icon"
              className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white rounded-full w-14 h-14 shadow-xl -mt-6"
              onClick={() => onNavigate('create-date')}
            >
              <Plus className="w-6 h-6" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="text-pink-600"
              onClick={() => onNavigate('stats')}
            >
              <TrendingUp className="w-5 h-5 fill-pink-600" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onNavigate('profile')}
            >
              <User className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </nav>
    </div>
  );
}
