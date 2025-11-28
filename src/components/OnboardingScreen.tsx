import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Calendar, TrendingUp, ChevronRight } from 'lucide-react';
import { Button } from './ui/button';

interface OnboardingScreenProps {
  onComplete: () => void;
}

const slides = [
  {
    icon: Heart,
    title: 'Organiza Momentos Especiales',
    description: 'Planifica citas románticas, recibe recordatorios y descubre nuevas ideas para sorprender.',
    gradient: 'from-pink-400 to-rose-500'
  },
  {
    icon: Calendar,
    title: 'Gestiona Todo en un Lugar',
    description: 'Calendario intuitivo, planificación simple y seguimiento de tus experiencias juntos.',
    gradient: 'from-purple-400 to-pink-500'
  },
  {
    icon: TrendingUp,
    title: 'Privado y Seguro',
    description: 'Tus datos están protegidos. Interfaz limpia, sin distracciones, solo lo que importa.',
    gradient: 'from-rose-400 to-orange-500'
  }
];

export function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      onComplete();
    }
  };

  const handleSkip = () => {
    onComplete();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50 flex flex-col">
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="text-center max-w-md w-full"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.4 }}
              className={`w-32 h-32 mx-auto mb-8 bg-gradient-to-br ${slides[currentSlide].gradient} rounded-[2rem] flex items-center justify-center shadow-2xl`}
            >
              {(() => {
                const Icon = slides[currentSlide].icon;
                return <Icon className="w-16 h-16 text-white" />;
              })()}
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              className="mb-4"
            >
              {slides[currentSlide].title}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.4 }}
              className="text-gray-600 leading-relaxed"
            >
              {slides[currentSlide].description}
            </motion.p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="px-6 pb-12">
        <div className="flex justify-center gap-2 mb-8">
          {slides.map((_, index) => (
            <motion.div
              key={index}
              initial={{ scale: 0.8 }}
              animate={{ 
                scale: index === currentSlide ? 1 : 0.8,
                width: index === currentSlide ? 32 : 8
              }}
              className={`h-2 rounded-full transition-all ${
                index === currentSlide 
                  ? 'bg-gradient-to-r from-pink-500 to-rose-500' 
                  : 'bg-gray-300'
              }`}
            />
          ))}
        </div>

        <div className="flex gap-3 max-w-md mx-auto">
          {currentSlide < slides.length - 1 && (
            <Button
              variant="ghost"
              onClick={handleSkip}
              className="flex-1"
            >
              Saltar
            </Button>
          )}
          <Button
            onClick={handleNext}
            className={`bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white shadow-lg ${
              currentSlide === slides.length - 1 ? 'flex-1' : 'flex-1'
            }`}
          >
            {currentSlide === slides.length - 1 ? 'Empezar' : 'Siguiente'}
            <ChevronRight className="w-5 h-5 ml-1" />
          </Button>
        </div>
      </div>
    </div>
  );
}
