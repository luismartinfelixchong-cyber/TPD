import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, MapPin, Star, Filter, Navigation, Heart, Bookmark, Locate } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { toast } from 'sonner';
import type { Screen, Place } from '../App';

interface MapScreenProps {
  onNavigate: (screen: Screen) => void;
}

const places: Place[] = [
  {
    id: '1',
    name: 'La Luna Rooftop',
    type: 'rooftop',
    rating: 4.8,
    priceLevel: 3,
    distance: 1.2,
    imageUrl: 'https://images.unsplash.com/photo-1736230991313-ebf59110ea8c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb29mdG9wJTIwYmFyJTIwc3Vuc2V0fGVufDF8fHx8MTc2MzY3NjUwOHww&ixlib=rb-4.1.0&q=80&w=1080',
    lat: 40.4168,
    lng: -3.7038,
    description: 'Rooftop bar con vistas panorámicas de la ciudad',
    atmosphere: ['Romántico', 'Vista', 'Música']
  },
  {
    id: '2',
    name: 'Mirador del Retiro',
    type: 'viewpoint',
    rating: 4.9,
    priceLevel: 0,
    distance: 0.8,
    imageUrl: 'https://images.unsplash.com/photo-1761474910729-8d09ab5cfbe2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2VuaWMlMjB2aWV3cG9pbnQlMjBjaXR5fGVufDF8fHx8MTc2Mzc0MjIxMXww&ixlib=rb-4.1.0&q=80&w=1080',
    lat: 40.4152,
    lng: -3.6844,
    description: 'Punto escénico perfecto para paseos románticos',
    atmosphere: ['Natural', 'Tranquilo', 'Paseo']
  },
  {
    id: '3',
    name: 'Restaurante Botanique',
    type: 'restaurant',
    rating: 4.7,
    priceLevel: 3,
    distance: 2.1,
    imageUrl: 'https://images.unsplash.com/photo-1680079033073-860e3b9c2094?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb21hbnRpYyUyMHJlc3RhdXJhbnQlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NjM3NDIyMTB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    lat: 40.4200,
    lng: -3.7100,
    description: 'Alta cocina en ambiente íntimo',
    atmosphere: ['Elegante', 'Íntimo', 'Gourmet']
  }
];

const typeLabels = {
  restaurant: 'Restaurante',
  rooftop: 'Rooftop',
  viewpoint: 'Mirador',
  bar: 'Bar',
  activity: 'Actividad'
};

const typeColors = {
  restaurant: 'bg-orange-100 text-orange-700',
  rooftop: 'bg-purple-100 text-purple-700',
  viewpoint: 'bg-green-100 text-green-700',
  bar: 'bg-blue-100 text-blue-700',
  activity: 'bg-pink-100 text-pink-700'
};

export function MapScreen({ onNavigate }: MapScreenProps) {
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);
  const [savedPlaces, setSavedPlaces] = useState<string[]>([]);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);

  const toggleSave = (placeId: string) => {
    setSavedPlaces(prev => 
      prev.includes(placeId) 
        ? prev.filter(id => id !== placeId)
        : [...prev, placeId]
    );
  };

  const getUserLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
          toast.success('Ubicación detectada correctamente');
        },
        () => {
          // Fallback to Madrid coordinates
          setUserLocation({ lat: 40.4168, lng: -3.7038 });
          toast.info('Usando ubicación de ejemplo (Madrid)');
        }
      );
    } else {
      setUserLocation({ lat: 40.4168, lng: -3.7038 });
      toast.info('Usando ubicación de ejemplo (Madrid)');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onNavigate('home')}
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <h2 className="text-gray-900">Mapa</h2>
            <Button variant="ghost" size="icon">
              <Filter className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Interactive Map with Streets Simulation */}
        <div className="relative h-[500px] bg-white overflow-hidden">
          {/* Map Background - Street Grid Pattern */}
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 800 600">
            <defs>
              <pattern id="grid" width="80" height="80" patternUnits="userSpaceOnUse">
                <path d="M 80 0 L 0 0 0 80" fill="none" stroke="#e5e7eb" strokeWidth="1"/>
              </pattern>
              <linearGradient id="mapGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#dbeafe" />
                <stop offset="50%" stopColor="#f0f9ff" />
                <stop offset="100%" stopColor="#e0f2fe" />
              </linearGradient>
            </defs>
            
            {/* Base layer */}
            <rect width="800" height="600" fill="url(#mapGradient)" />
            <rect width="800" height="600" fill="url(#grid)" opacity="0.5" />
            
            {/* Park area (green zone) */}
            <ellipse cx="250" cy="200" rx="120" ry="90" fill="#dcfce7" opacity="0.7" />
            <ellipse cx="250" cy="200" rx="100" ry="70" fill="#bbf7d0" opacity="0.5" />
            
            {/* River */}
            <path 
              d="M 0 350 Q 200 330, 400 350 T 800 350" 
              fill="none" 
              stroke="#7dd3fc" 
              strokeWidth="40" 
              opacity="0.6"
            />
            
            {/* Main streets */}
            <line x1="0" y1="250" x2="800" y2="250" stroke="#cbd5e1" strokeWidth="6" />
            <line x1="400" y1="0" x2="400" y2="600" stroke="#cbd5e1" strokeWidth="6" />
            <line x1="0" y1="450" x2="800" y2="450" stroke="#cbd5e1" strokeWidth="4" />
            <line x1="600" y1="0" x2="600" y2="600" stroke="#cbd5e1" strokeWidth="4" />
            
            {/* Building blocks */}
            <rect x="100" y="80" width="60" height="80" fill="#94a3b8" opacity="0.3" rx="4" />
            <rect x="500" y="100" width="70" height="60" fill="#94a3b8" opacity="0.3" rx="4" />
            <rect x="150" y="420" width="80" height="70" fill="#94a3b8" opacity="0.3" rx="4" />
            <rect x="650" y="380" width="60" height="90" fill="#94a3b8" opacity="0.3" rx="4" />
          </svg>

          {/* Place Markers with Animation */}
          <div className="absolute inset-0">
            {places.map((place, index) => {
              const positions = [
                { x: '32%', y: '25%' },  // La Luna Rooftop
                { x: '30%', y: '33%' },  // Mirador (in park)
                { x: '62%', y: '42%' }   // Restaurante
              ];
              
              return (
                <motion.button
                  key={place.id}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  whileHover={{ scale: 1.2 }}
                  transition={{ delay: index * 0.15, type: 'spring', stiffness: 300 }}
                  onClick={() => setSelectedPlace(place)}
                  className="absolute transform -translate-x-1/2 -translate-y-full"
                  style={{
                    left: positions[index].x,
                    top: positions[index].y
                  }}
                >
                  <div className="relative">
                    {/* Marker shadow */}
                    <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-8 h-2 bg-black/20 rounded-full blur-sm" />
                    
                    {/* Marker */}
                    <div className={`
                      w-12 h-12 rounded-full shadow-2xl flex items-center justify-center transition-all
                      ${selectedPlace?.id === place.id 
                        ? 'bg-gradient-to-br from-pink-600 to-rose-600 ring-4 ring-pink-200' 
                        : 'bg-gradient-to-br from-pink-500 to-rose-500'
                      }
                    `}>
                      <MapPin className="w-7 h-7 text-white" />
                    </div>
                    
                    {/* Pulse animation */}
                    {selectedPlace?.id !== place.id && (
                      <motion.div
                        className="absolute inset-0 rounded-full bg-pink-400"
                        initial={{ scale: 1, opacity: 0.6 }}
                        animate={{ scale: 1.5, opacity: 0 }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                    )}
                    
                    {/* Label */}
                    <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 whitespace-nowrap">
                      <div className="bg-white px-3 py-1 rounded-full shadow-lg text-xs text-gray-900">
                        {place.name.split(' ')[0]}
                      </div>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* User Location Marker */}
          {userLocation && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2"
            >
              <div className="relative">
                <div className="w-4 h-4 bg-blue-600 rounded-full border-4 border-white shadow-lg" />
                <motion.div
                  className="absolute inset-0 bg-blue-400 rounded-full"
                  animate={{ scale: [1, 2, 1], opacity: [0.6, 0, 0.6] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>
            </motion.div>
          )}

          {/* Control Buttons */}
          <div className="absolute bottom-4 right-4 flex flex-col gap-2">
            <Button
              size="icon"
              onClick={getUserLocation}
              className="bg-white hover:bg-gray-50 text-gray-900 shadow-xl rounded-full"
            >
              <Locate className="w-5 h-5 text-blue-600" />
            </Button>
            <Button
              size="icon"
              className="bg-white hover:bg-gray-50 text-gray-900 shadow-xl rounded-full"
            >
              <Navigation className="w-5 h-5" />
            </Button>
          </div>

          {/* Distance info */}
          {userLocation && (
            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
              <p className="text-sm text-gray-900">
                📍 Madrid, España
              </p>
            </div>
          )}
        </div>

        {/* Selected Place Card */}
        {selectedPlace && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="px-6 py-4"
          >
            <Card className="border-0 shadow-2xl overflow-hidden">
              <div className="relative h-48">
                <ImageWithFallback
                  src={selectedPlace.imageUrl}
                  alt={selectedPlace.name}
                  className="w-full h-full object-cover"
                />
                <Button
                  size="icon"
                  variant="ghost"
                  className="absolute top-3 right-3 bg-white/90 hover:bg-white"
                  onClick={() => toggleSave(selectedPlace.id)}
                >
                  <Heart className={`w-5 h-5 ${savedPlaces.includes(selectedPlace.id) ? 'fill-pink-600 text-pink-600' : ''}`} />
                </Button>
              </div>
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="text-gray-900 mb-2">{selectedPlace.name}</h3>
                    <div className="flex items-center gap-3 text-sm">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span>{selectedPlace.rating}</span>
                      </div>
                      <span>•</span>
                      <span>{'€'.repeat(selectedPlace.priceLevel || 1)}</span>
                      <span>•</span>
                      <span>{selectedPlace.distance} km</span>
                    </div>
                  </div>
                  <Badge className={typeColors[selectedPlace.type]}>
                    {typeLabels[selectedPlace.type]}
                  </Badge>
                </div>

                <p className="text-gray-600 text-sm mb-3">{selectedPlace.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {selectedPlace.atmosphere.map((attr) => (
                    <Badge key={attr} variant="outline" className="text-xs">
                      {attr}
                    </Badge>
                  ))}
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1">
                    <MapPin className="w-4 h-4 mr-2" />
                    Cómo llegar
                  </Button>
                  <Button className="flex-1 bg-pink-600 hover:bg-pink-700">
                    Ver detalles
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Places List */}
        <div className="px-6 py-6 space-y-4">
          <h3 className="text-gray-700">Lugares románticos cerca</h3>
          {places.map((place) => (
            <Card
              key={place.id}
              className="border-0 shadow-lg cursor-pointer hover:shadow-xl transition-shadow"
              onClick={() => setSelectedPlace(place)}
            >
              <CardContent className="p-4 flex gap-4">
                <div className="w-24 h-24 flex-shrink-0 rounded-xl overflow-hidden">
                  <ImageWithFallback
                    src={place.imageUrl}
                    alt={place.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="text-gray-900">{place.name}</h4>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-8 w-8"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleSave(place.id);
                      }}
                    >
                      <Bookmark className={`w-4 h-4 ${savedPlaces.includes(place.id) ? 'fill-pink-600 text-pink-600' : ''}`} />
                    </Button>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span>{place.rating}</span>
                    <span>•</span>
                    <span>{place.distance} km</span>
                  </div>
                  <Badge className={typeColors[place.type]}>
                    {typeLabels[place.type]}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}