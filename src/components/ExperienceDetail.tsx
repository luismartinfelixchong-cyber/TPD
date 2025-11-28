import { useState } from 'react';
import { ArrowLeft, Star, Clock, MapPin, Check, Calendar, Users, Heart, Share2, ChevronRight } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { BookingModal } from './BookingModal';

interface Experience {
  id: string;
  title: string;
  description: string;
  price: number;
  level: 'classic' | 'premium' | 'ultra-premium';
  duration: string;
  imageUrl: string;
  includes: string[];
  partner: string;
  rating: number;
  reviews: number;
}

interface ExperienceDetailProps {
  experience: Experience;
  onBack: () => void;
  getLevelIcon: (level: 'classic' | 'premium' | 'ultra-premium') => JSX.Element;
  getLevelColor: (level: 'classic' | 'premium' | 'ultra-premium') => string;
}

export function ExperienceDetail({ experience, onBack, getLevelIcon, getLevelColor }: ExperienceDetailProps) {
  const [showBooking, setShowBooking] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  const levelLabels = {
    'classic': 'Classic',
    'premium': 'Premium',
    'ultra-premium': 'Ultra Premium'
  };

  if (showBooking) {
    return <BookingModal experience={experience} onBack={() => setShowBooking(false)} />;
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header Image */}
      <div className="relative h-80">
        <img 
          src={experience.imageUrl}
          alt={experience.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
        
        {/* Navigation */}
        <div className="absolute top-0 left-0 right-0 p-4 flex items-center justify-between">
          <Button 
            size="icon"
            variant="ghost"
            className="bg-white/90 hover:bg-white backdrop-blur-sm"
            onClick={onBack}
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex gap-2">
            <Button 
              size="icon"
              variant="ghost"
              className="bg-white/90 hover:bg-white backdrop-blur-sm"
              onClick={() => setIsFavorite(!isFavorite)}
            >
              <Heart className={`w-5 h-5 ${isFavorite ? 'fill-pink-600 text-pink-600' : ''}`} />
            </Button>
            <Button 
              size="icon"
              variant="ghost"
              className="bg-white/90 hover:bg-white backdrop-blur-sm"
            >
              <Share2 className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Title & Badge */}
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <Badge className={`${getLevelColor(experience.level)} border mb-3`}>
            <span className="mr-1">{getLevelIcon(experience.level)}</span>
            {levelLabels[experience.level]}
          </Badge>
          <h1 className="text-white mb-2">{experience.title}</h1>
          <div className="flex items-center gap-3 text-sm">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span>{experience.rating}</span>
            </div>
            <span className="opacity-75">·</span>
            <span className="opacity-90">{experience.reviews} reseñas</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 py-6 space-y-6 pb-32">
        {/* Quick Info */}
        <div className="grid grid-cols-3 gap-3">
          <Card className="bg-pink-50 border-pink-100">
            <CardContent className="p-3 text-center">
              <Clock className="w-5 h-5 text-pink-600 mx-auto mb-1" />
              <p className="text-xs text-gray-600">Duración</p>
              <p className="text-sm text-pink-600">{experience.duration}</p>
            </CardContent>
          </Card>
          <Card className="bg-pink-50 border-pink-100">
            <CardContent className="p-3 text-center">
              <Users className="w-5 h-5 text-pink-600 mx-auto mb-1" />
              <p className="text-xs text-gray-600">Personas</p>
              <p className="text-sm text-pink-600">2 personas</p>
            </CardContent>
          </Card>
          <Card className="bg-pink-50 border-pink-100">
            <CardContent className="p-3 text-center">
              <MapPin className="w-5 h-5 text-pink-600 mx-auto mb-1" />
              <p className="text-xs text-gray-600">Ubicación</p>
              <p className="text-sm text-pink-600">Madrid</p>
            </CardContent>
          </Card>
        </div>

        {/* Partner */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-rose-600 rounded-lg flex items-center justify-center">
              <Star className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-xs text-gray-500">Partner Exclusivo</p>
              <p className="text-pink-600">{experience.partner}</p>
            </div>
          </div>
        </div>

        <Separator />

        {/* Description */}
        <div>
          <h3 className="mb-3">Descripción</h3>
          <p className="text-gray-700 leading-relaxed">{experience.description}</p>
        </div>

        <Separator />

        {/* What's Included */}
        <div>
          <h3 className="mb-4">Qué incluye</h3>
          <div className="space-y-3">
            {experience.includes.map((item, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="w-6 h-6 bg-pink-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="w-4 h-4 text-pink-600" />
                </div>
                <p className="text-gray-700">{item}</p>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        {/* Important Info */}
        <Card className="bg-blue-50 border-blue-100">
          <CardContent className="p-4">
            <h4 className="text-blue-900 mb-2">Información Importante</h4>
            <ul className="space-y-2 text-sm text-blue-800">
              <li>• Reserva con al menos 48h de antelación</li>
              <li>• Cancelación gratuita hasta 24h antes</li>
              <li>• Confirmación inmediata por email</li>
              <li>• Itinerario detallado incluido</li>
            </ul>
          </CardContent>
        </Card>

        {/* Reviews Preview */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3>Reseñas</h3>
            <Button variant="ghost" size="sm">
              Ver todas <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
          
          <Card>
            <CardContent className="p-4 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white">
                  A
                </div>
                <div className="flex-1">
                  <p>Ana M.</p>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-sm text-gray-700">
                "Una experiencia increíble. Todo perfectamente organizado, cada detalle cuidado. ¡Totalmente recomendable!"
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Fixed Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-gray-200 p-4 shadow-lg">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs text-gray-500">Precio por pareja</p>
            <p className="text-pink-600">{experience.price}€</p>
          </div>
          <Button 
            className="flex-1 bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-700 hover:to-rose-700"
            size="lg"
            onClick={() => setShowBooking(true)}
          >
            <Calendar className="w-5 h-5 mr-2" />
            Reservar Ahora
          </Button>
        </div>
      </div>
    </div>
  );
}
