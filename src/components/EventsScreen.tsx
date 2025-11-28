import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, MapPin, Star, Ticket } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ImageWithFallback } from './figma/ImageWithFallback';
import type { Screen, Event } from '../App';

interface EventsScreenProps {
  onNavigate: (screen: Screen) => void;
}

const events: Event[] = [
  {
    id: '1',
    title: 'Concierto Jazz Íntimo',
    category: 'concert',
    date: '2025-12-01',
    price: 45,
    imageUrl: 'https://images.unsplash.com/photo-1601825316598-53f8b1f4bfc0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VwbGUlMjBjb25jZXJ0JTIwZXZlbnR8ZW58MXx8fHwxNzYzNzQyMjExfDA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.8,
    location: 'Café Central',
    description: 'Disfruta de una noche de jazz en vivo en ambiente romántico',
    highlights: ['Música en vivo', 'Copa de bienvenida', 'Ambiente íntimo']
  },
  {
    id: '2',
    title: 'Escape Room para Parejas',
    category: 'escape-room',
    date: '2025-11-25',
    price: 35,
    imageUrl: 'https://images.unsplash.com/photo-1761207850889-75d5765d33c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlc2NhcGUlMjByb29tJTIwYWN0aXZpdHl8ZW58MXx8fHwxNzYzNzMxMDA0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.9,
    location: 'The Mystery Box',
    description: 'Resuelve enigmas juntos en esta aventura inmersiva',
    highlights: ['60 minutos', 'Máximo 2 personas', 'Fotos incluidas']
  }
];

const categoryLabels = {
  concert: 'Concierto',
  theater: 'Teatro',
  'escape-room': 'Escape Room',
  gastro: 'Gastronómico',
  surprise: 'Sorpresa'
};

export function EventsScreen({ onNavigate }: EventsScreenProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-purple-50">
      <div className="max-w-2xl mx-auto px-6 py-8 pb-24">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Button
            variant="ghost"
            onClick={() => onNavigate('home')}
            className="mb-4"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Volver
          </Button>
          <h1 className="text-gray-900 mb-2">Eventos</h1>
          <p className="text-gray-600">Experiencias únicas para compartir</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mt-8"
        >
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="w-full grid grid-cols-4 bg-white/80 backdrop-blur-lg shadow-lg mb-6">
              <TabsTrigger value="all">Todos</TabsTrigger>
              <TabsTrigger value="concert">Música</TabsTrigger>
              <TabsTrigger value="escape-room">Aventura</TabsTrigger>
              <TabsTrigger value="gastro">Gastro</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-4">
              {events.map((event) => (
                <Card key={event.id} className="border-0 shadow-xl overflow-hidden cursor-pointer hover:shadow-2xl transition-shadow">
                  <div className="relative h-56">
                    <ImageWithFallback
                      src={event.imageUrl}
                      alt={event.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute top-4 left-4 right-4 flex justify-between">
                      <Badge className="bg-white/20 backdrop-blur-sm text-white border-0">
                        {categoryLabels[event.category]}
                      </Badge>
                      <Badge className="bg-pink-600 text-white border-0">
                        {event.price}€
                      </Badge>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <h3 className="text-white mb-2">{event.title}</h3>
                      <div className="flex items-center gap-3 text-sm">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span>{event.rating}</span>
                        </div>
                        <span className="opacity-75">•</span>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          <span className="opacity-90">{event.location}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <p className="text-gray-600 text-sm mb-4">{event.description}</p>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Calendar className="w-4 h-4" />
                        <span>{new Date(event.date).toLocaleDateString('es-ES')}</span>
                      </div>
                    </div>
                    <div className="flex gap-2 mb-4">
                      {event.highlights.map((h) => (
                        <Badge key={h} variant="outline" className="text-xs">
                          {h}
                        </Badge>
                      ))}
                    </div>
                    <Button className="w-full bg-pink-600 hover:bg-pink-700">
                      <Ticket className="w-4 h-4 mr-2" />
                      Reservar ahora
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </div>
  );
}
