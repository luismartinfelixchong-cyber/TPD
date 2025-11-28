import { motion } from 'framer-motion';
import { Calendar, TrendingUp, User, Plus, Clock, MapPin, Heart, Map, Compass, Ticket, UtensilsCrossed, Camera, Sparkles, MessageCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import type { Screen, User as UserType, DateEvent } from '../App';

interface HomeScreenProps {
  user: UserType | null;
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

const typeColors = {
  dinner: 'bg-pink-100 text-pink-700',
  cinema: 'bg-purple-100 text-purple-700',
  activity: 'bg-blue-100 text-blue-700',
  surprise: 'bg-amber-100 text-amber-700',
  custom: 'bg-rose-100 text-rose-700'
};

export function HomeScreen({ user, dates, onNavigate }: HomeScreenProps) {
  const upcomingDates = dates
    .filter(d => new Date(d.date) >= new Date())
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const nextDate = upcomingDates[0];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50">
      <div className="max-w-2xl mx-auto px-6 py-8 pb-24">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-2">
            <div>
              <h1 className="text-gray-900">
                Hola, {user?.name || 'Invitado'} 👋
              </h1>
              <p className="text-gray-600">
                {upcomingDates.length > 0 
                  ? `Tienes ${upcomingDates.length} cita${upcomingDates.length > 1 ? 's' : ''} próxima${upcomingDates.length > 1 ? 's' : ''}`
                  : 'Aún no tienes citas planificadas'}
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onNavigate('profile')}
              className="rounded-full"
            >
              <User className="w-5 h-5" />
            </Button>
          </div>
        </motion.div>

        {nextDate && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="mb-8"
          >
            <h3 className="text-gray-700 mb-3">Tu próxima cita</h3>
            <Card className="border-0 shadow-xl bg-gradient-to-br from-white to-pink-50 overflow-hidden">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h2 className="text-gray-900 mb-2">{nextDate.title}</h2>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-gray-600">
                        <Clock className="w-4 h-4" />
                        <span>{new Date(nextDate.date).toLocaleDateString('es-ES', { 
                          weekday: 'long', 
                          day: 'numeric', 
                          month: 'long' 
                        })} • {nextDate.time}</span>
                      </div>
                      {nextDate.location && (
                        <div className="flex items-center gap-2 text-gray-600">
                          <MapPin className="w-4 h-4" />
                          <span>{nextDate.location}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <Badge className={typeColors[nextDate.type]}>
                    {typeLabels[nextDate.type]}
                  </Badge>
                </div>
                
                {nextDate.notes && (
                  <p className="text-gray-600 text-sm mb-4 p-3 bg-white/50 rounded-lg">
                    {nextDate.notes}
                  </p>
                )}

                <Button
                  onClick={() => onNavigate('calendar')}
                  variant="outline"
                  className="w-full"
                >
                  Ver en Calendario
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mb-8"
        >
          <Button
            onClick={() => onNavigate('create-date')}
            className="w-full bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white shadow-xl h-16"
            size="lg"
          >
            <Plus className="w-6 h-6 mr-2" />
            Planear Nueva Cita
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <h3 className="text-gray-700 mb-3">Explora</h3>
          <div className="grid grid-cols-2 gap-4 mb-6">
            <Card 
              className="border-0 shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
              onClick={() => onNavigate('map')}
            >
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 mx-auto mb-3 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-2xl flex items-center justify-center">
                  <Map className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-gray-900 mb-1">Mapa</h4>
                <p className="text-xs text-gray-600">Lugares románticos</p>
              </CardContent>
            </Card>

            <Card 
              className="border-0 shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
              onClick={() => onNavigate('explore')}
            >
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 mx-auto mb-3 bg-gradient-to-br from-green-400 to-emerald-400 rounded-2xl flex items-center justify-center">
                  <Compass className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-gray-900 mb-1">Explorar</h4>
                <p className="text-xs text-gray-600">Descubre lugares</p>
              </CardContent>
            </Card>

            <Card 
              className="border-0 shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
              onClick={() => onNavigate('events')}
            >
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 mx-auto mb-3 bg-gradient-to-br from-violet-400 to-purple-400 rounded-2xl flex items-center justify-center">
                  <Ticket className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-gray-900 mb-1">Eventos</h4>
                <p className="text-xs text-gray-600">Actividades</p>
              </CardContent>
            </Card>

            <Card 
              className="border-0 shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
              onClick={() => onNavigate('restaurants')}
            >
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 mx-auto mb-3 bg-gradient-to-br from-orange-400 to-red-400 rounded-2xl flex items-center justify-center">
                  <UtensilsCrossed className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-gray-900 mb-1">Restaurantes</h4>
                <p className="text-xs text-gray-600">Reserva mesa</p>
              </CardContent>
            </Card>

            <Card 
              className="border-0 shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
              onClick={() => onNavigate('couple-feed')}
            >
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 mx-auto mb-3 bg-gradient-to-br from-pink-400 to-rose-400 rounded-2xl flex items-center justify-center">
                  <Camera className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-gray-900 mb-1">Feed</h4>
                <p className="text-xs text-gray-600">Vuestros momentos</p>
              </CardContent>
            </Card>

            <Card 
              className="border-0 shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
              onClick={() => onNavigate('ai-generator')}
            >
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 mx-auto mb-3 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-2xl flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-gray-900 mb-1">Generador IA</h4>
                <p className="text-xs text-gray-600">Cita perfecta</p>
              </CardContent>
            </Card>
          </div>

          <h3 className="text-gray-700 mb-3">Gestión</h3>
          <div className="grid grid-cols-2 gap-4">
            <Card 
              className="border-0 shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
              onClick={() => onNavigate('calendar')}
            >
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 mx-auto mb-3 bg-gradient-to-br from-purple-400 to-pink-400 rounded-2xl flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-gray-900 mb-1">Calendario</h4>
                <p className="text-xs text-gray-600">Ver todas tus citas</p>
              </CardContent>
            </Card>

            <Card 
              className="border-0 shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
              onClick={() => onNavigate('stats')}
            >
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 mx-auto mb-3 bg-gradient-to-br from-rose-400 to-orange-400 rounded-2xl flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-gray-900 mb-1">Estadísticas</h4>
                <p className="text-xs text-gray-600">Tu actividad</p>
              </CardContent>
            </Card>
          </div>
        </motion.div>

        {user?.isGuest && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="mt-8"
          >
            <Card className="border-0 bg-gradient-to-br from-amber-50 to-orange-50">
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Heart className="w-5 h-5 text-amber-600" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-amber-900 mb-1">Estás en modo invitado</h4>
                    <p className="text-sm text-amber-800 mb-3">
                      Crea una cuenta para guardar tus datos de forma segura y acceder desde cualquier dispositivo.
                    </p>
                    <Button
                      size="sm"
                      className="bg-amber-600 hover:bg-amber-700 text-white"
                      onClick={() => onNavigate('auth')}
                    >
                      Crear Cuenta
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>

      {/* Bottom Navigation - Instagram Style */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-40">
        <div className="max-w-2xl mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            <Button
              variant="ghost"
              size="icon"
              className="text-gray-900 hover:bg-transparent"
              onClick={() => onNavigate('home')}
            >
              <Heart className="w-7 h-7 fill-pink-600 text-pink-600" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="text-gray-700 hover:bg-transparent hover:text-gray-900"
              onClick={() => onNavigate('explore')}
            >
              <Compass className="w-7 h-7" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="text-gray-700 hover:bg-transparent hover:text-gray-900"
              onClick={() => onNavigate('create-date')}
            >
              <div className="w-7 h-7 border-2 border-gray-900 rounded-md flex items-center justify-center">
                <Plus className="w-5 h-5 text-gray-900" />
              </div>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="text-gray-700 hover:bg-transparent hover:text-gray-900"
              onClick={() => onNavigate('couple-feed')}
            >
              <Camera className="w-7 h-7" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="text-gray-700 hover:bg-transparent hover:text-gray-900"
              onClick={() => onNavigate('profile')}
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-400 to-rose-500 flex items-center justify-center ring-2 ring-gray-900">
                <User className="w-5 h-5 text-white" />
              </div>
            </Button>
          </div>
        </div>
      </nav>

      {/* Floating Chat Button */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.5, type: 'spring' }}
        className="fixed bottom-20 right-6 z-50"
      >
        <Button
          size="icon"
          onClick={() => onNavigate('chat')}
          className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-full w-14 h-14 shadow-2xl relative"
        >
          <MessageCircle className="w-6 h-6" />
          <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-600 rounded-full flex items-center justify-center text-xs">
            3
          </div>
        </Button>
      </motion.div>
    </div>
  );
}