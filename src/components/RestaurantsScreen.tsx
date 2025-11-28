import { motion } from 'framer-motion';
import { ArrowLeft, Star, MapPin, UtensilsCrossed } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import type { Screen, Restaurant } from '../App';

interface RestaurantsScreenProps {
  onNavigate: (screen: Screen) => void;
}

const restaurants: Restaurant[] = [
  {
    id: '1',
    name: 'Botanique Restaurant',
    cuisine: 'Mediterránea',
    priceLevel: 3,
    rating: 4.8,
    reviewCount: 324,
    imageUrl: 'https://images.unsplash.com/photo-1680079033073-860e3b9c2094?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb21hbnRpYyUyMHJlc3RhdXJhbnQlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NjM3NDIyMTB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    atmosphere: ['Romántico', 'Elegante', 'Íntimo'],
    distance: 1.2,
    availability: true
  }
];

export function RestaurantsScreen({ onNavigate }: RestaurantsScreenProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50">
      <div className="max-w-2xl mx-auto px-6 py-8 pb-24">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Button variant="ghost" onClick={() => onNavigate('home')} className="mb-4">
            <ArrowLeft className="w-5 h-5 mr-2" />
            Volver
          </Button>
          <h1 className="text-gray-900 mb-2">Restaurantes</h1>
          <p className="text-gray-600">Reserva mesas románticas</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mt-8 space-y-4"
        >
          {restaurants.map((restaurant) => (
            <Card key={restaurant.id} className="border-0 shadow-xl overflow-hidden cursor-pointer hover:shadow-2xl transition-shadow">
              <div className="relative h-48">
                <ImageWithFallback
                  src={restaurant.imageUrl}
                  alt={restaurant.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                {restaurant.availability && (
                  <Badge className="absolute top-4 right-4 bg-green-600 text-white border-0">
                    Disponible hoy
                  </Badge>
                )}
              </div>
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="text-gray-900 mb-2">{restaurant.name}</h3>
                    <div className="flex items-center gap-3 text-sm text-gray-600 mb-2">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span>{restaurant.rating}</span>
                      </div>
                      <span>•</span>
                      <span>{restaurant.reviewCount} reseñas</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
                      <MapPin className="w-4 h-4" />
                      <span>{restaurant.distance} km</span>
                      <span>•</span>
                      <span>{restaurant.cuisine}</span>
                      <span>•</span>
                      <span>{'€'.repeat(restaurant.priceLevel)}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {restaurant.atmosphere.map((attr) => (
                    <Badge key={attr} variant="outline" className="text-xs">
                      {attr}
                    </Badge>
                  ))}
                </div>

                <Button className="w-full bg-orange-600 hover:bg-orange-700">
                  <UtensilsCrossed className="w-4 h-4 mr-2" />
                  Reservar mesa para 2
                </Button>
              </CardContent>
            </Card>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
