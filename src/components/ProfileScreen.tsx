import { motion } from 'framer-motion';
import { Calendar, TrendingUp, User, Plus, LogOut, Settings, Bell, Lock, HelpCircle, Mail, ChevronRight, Gift, Star, Award, Heart } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Separator } from './ui/separator';
import { Badge } from './ui/badge';
import { toast } from 'sonner';
import type { Screen, User as UserType } from '../App';

interface ProfileScreenProps {
  user: UserType | null;
  onNavigate: (screen: Screen) => void;
  onLogout: () => void;
}

export function ProfileScreen({ user, onNavigate, onLogout }: ProfileScreenProps) {
  const handleLogout = () => {
    toast.success('Sesión cerrada correctamente');
    onLogout();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50">
      <div className="max-w-2xl mx-auto px-6 py-8 pb-24">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-gray-900 mb-2">Perfil</h1>
          <p className="text-gray-600">Gestiona tu cuenta y preferencias</p>
        </motion.div>

        {/* User Info */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="mb-8"
        >
          <Card className="border-0 shadow-xl bg-gradient-to-br from-white to-pink-50">
            <CardContent className="p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-20 h-20 bg-gradient-to-br from-pink-400 to-rose-500 rounded-2xl flex items-center justify-center">
                  <User className="w-10 h-10 text-white" />
                </div>
                <div className="flex-1">
                  <h2 className="text-gray-900 mb-1">{user?.name || 'Usuario'}</h2>
                  <p className="text-gray-600 text-sm">{user?.email || 'Modo invitado'}</p>
                  {user?.isGuest && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => onNavigate('auth')}
                      className="mt-2"
                    >
                      Crear Cuenta
                    </Button>
                  )}
                </div>
              </div>
              
              {/* TPD Points System */}
              {!user?.isGuest && (
                <div className="border-t border-pink-100 pt-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-orange-500 rounded-lg flex items-center justify-center">
                        <Star className="w-5 h-5 text-white fill-white" />
                      </div>
                      <div>
                        <h4 className="text-gray-900 text-sm">Puntos TPD</h4>
                        <p className="text-xs text-gray-600">Acumula y canjea</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl text-pink-600">{user?.points || 350}</p>
                      <p className="text-xs text-gray-600">puntos</p>
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-r from-pink-50 to-rose-50 rounded-lg p-3">
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-gray-700">Nivel actual:</span>
                      <Badge className="bg-gradient-to-r from-pink-500 to-rose-500 text-white border-0">
                        <Award className="w-3 h-3 mr-1" />
                        Romántico
                      </Badge>
                    </div>
                    <div className="w-full bg-white/50 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-pink-500 to-rose-500 h-2 rounded-full transition-all"
                        style={{ width: '70%' }}
                      />
                    </div>
                    <p className="text-xs text-gray-600 mt-2">150 puntos para siguiente nivel</p>
                  </div>

                  <Button
                    size="sm"
                    variant="outline"
                    className="w-full mt-3"
                  >
                    <Gift className="w-4 h-4 mr-2" />
                    Canjear puntos
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Quick Access */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mb-8"
        >
          <h3 className="text-gray-700 mb-3">Accesos rápidos</h3>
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
                <p className="text-xs text-gray-600">Mis citas</p>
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
                <p className="text-xs text-gray-600">Mi actividad</p>
              </CardContent>
            </Card>
          </div>
        </motion.div>

        {/* Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="mb-8"
        >
          <h3 className="text-gray-700 mb-3">Configuración</h3>
          <Card className="border-0 shadow-lg">
            <CardContent className="p-4">
              <button className="w-full flex items-center justify-between py-3 hover:bg-gray-50 rounded-lg px-3 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                    <Bell className="w-4 h-4 text-gray-600" />
                  </div>
                  <span className="text-gray-900">Notificaciones</span>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </button>

              <Separator className="my-2" />

              <button className="w-full flex items-center justify-between py-3 hover:bg-gray-50 rounded-lg px-3 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                    <Lock className="w-4 h-4 text-gray-600" />
                  </div>
                  <span className="text-gray-900">Privacidad</span>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </button>

              <Separator className="my-2" />

              <button className="w-full flex items-center justify-between py-3 hover:bg-gray-50 rounded-lg px-3 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                    <Settings className="w-4 h-4 text-gray-600" />
                  </div>
                  <span className="text-gray-900">Preferencias</span>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </button>
            </CardContent>
          </Card>
        </motion.div>

        {/* Support */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="mb-8"
        >
          <h3 className="text-gray-700 mb-3">Soporte</h3>
          <Card className="border-0 shadow-lg">
            <CardContent className="p-4">
              <button className="w-full flex items-center justify-between py-3 hover:bg-gray-50 rounded-lg px-3 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                    <HelpCircle className="w-4 h-4 text-gray-600" />
                  </div>
                  <span className="text-gray-900">Centro de Ayuda</span>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </button>

              <Separator className="my-2" />

              <button className="w-full flex items-center justify-between py-3 hover:bg-gray-50 rounded-lg px-3 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                    <Mail className="w-4 h-4 text-gray-600" />
                  </div>
                  <span className="text-gray-900">Contacto</span>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </button>
            </CardContent>
          </Card>
        </motion.div>

        {/* Logout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <Button
            variant="outline"
            onClick={handleLogout}
            className="w-full border-red-200 text-red-600 hover:bg-red-50"
          >
            <LogOut className="w-5 h-5 mr-2" />
            Cerrar Sesión
          </Button>
        </motion.div>

        <div className="mt-6 text-center text-xs text-gray-500">
          <p>The Perfect Date v1.0.0</p>
          <p className="mt-1">
            <button className="hover:text-pink-600 transition-colors">Términos</button>
            {' • '}
            <button className="hover:text-pink-600 transition-colors">Privacidad</button>
          </p>
        </div>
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
              onClick={() => onNavigate('stats')}
            >
              <TrendingUp className="w-5 h-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="text-pink-600"
              onClick={() => onNavigate('profile')}
            >
              <User className="w-5 h-5 fill-pink-600" />
            </Button>
          </div>
        </div>
      </nav>
    </div>
  );
}