import { MapPin, Star, Clock, ChevronRight } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';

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

interface ExperienceCardProps {
  experience: Experience;
  onClick: () => void;
  getLevelIcon: (level: 'classic' | 'premium' | 'ultra-premium') => JSX.Element;
  getLevelColor: (level: 'classic' | 'premium' | 'ultra-premium') => string;
}

export function ExperienceCard({ experience, onClick, getLevelIcon, getLevelColor }: ExperienceCardProps) {
  const levelLabels = {
    'classic': 'Classic',
    'premium': 'Premium',
    'ultra-premium': 'Ultra Premium'
  };

  return (
    <Card className="overflow-hidden cursor-pointer hover:shadow-xl transition-all duration-300" onClick={onClick}>
      <div className="relative h-48">
        <img 
          src={experience.imageUrl} 
          alt={experience.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        <Badge className={`absolute top-3 left-3 ${getLevelColor(experience.level)} border`}>
          <span className="mr-1">{getLevelIcon(experience.level)}</span>
          {levelLabels[experience.level]}
        </Badge>
        <div className="absolute bottom-3 left-3 right-3 text-white">
          <h3 className="text-white mb-1">{experience.title}</h3>
          <div className="flex items-center gap-2 text-sm">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span>{experience.rating}</span>
            </div>
            <span className="opacity-75">·</span>
            <span className="opacity-90">{experience.reviews} reseñas</span>
          </div>
        </div>
      </div>
      
      <CardContent className="p-4">
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">{experience.description}</p>
        
        <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{experience.duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <MapPin className="w-4 h-4" />
            <span>{experience.partner}</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500">Desde</p>
            <p className="text-pink-600">{experience.price}€</p>
          </div>
          <Button size="sm" className="bg-pink-600 hover:bg-pink-700">
            Ver Detalles
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
