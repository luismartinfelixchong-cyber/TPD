import { motion } from 'framer-motion';
import { ArrowLeft, Search, TrendingUp, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Input } from './ui/input';
import { ImageWithFallback } from './figma/ImageWithFallback';
import type { Screen } from '../App';

interface ExploreScreenProps {
  onNavigate: (screen: Screen) => void;
}

const categories = [
  { id: 'nearby', label: 'Cerca de ti', icon: '📍', color: 'from-blue-400 to-cyan-400' },
  { id: 'romantic', label: 'Romántico', icon: '💕', color: 'from-pink-400 to-rose-400' },
  { id: 'adventure', label: 'Aventura', icon: '🎯', color: 'from-green-400 to-emerald-400' },
  { id: 'relax', label: 'Relax', icon: '🧘', color: 'from-purple-400 to-indigo-400' },
  { id: 'gourmet', label: 'Gourmet', icon: '🍽️', color: 'from-orange-400 to-red-400' },
  { id: 'culture', label: 'Cultural', icon: '🎭', color: 'from-violet-400 to-purple-400' }
];

const trending = [
  {
    id: '1',
    title: 'Cena con espectáculo',
    image: 'https://images.unsplash.com/photo-1680079033073-860e3b9c2094?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb21hbnRpYyUyMHJlc3RhdXJhbnQlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NjM3NDIyMTB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    views: '2.3k',
    category: 'Gourmet'
  },
  {
    id: '2',
    title: 'Rooftop al atardecer',
    image: 'https://images.unsplash.com/photo-1736230991313-ebf59110ea8c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb29mdG9wJTIwYmFyJTIwc3Vuc2V0fGVufDF8fHx8MTc2MzY3NjUwOHww&ixlib=rb-4.1.0&q=80&w=1080',
    views: '1.8k',
    category: 'Romántico'
  }
];

export function ExploreScreen({ onNavigate }: ExploreScreenProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50">
      <div className="max-w-2xl mx-auto px-6 py-8 pb-24">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Button
            variant="ghost"
            onClick={() => onNavigate('home')}
            className="mb-4"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Volver
          </Button>
          <h1 className="text-gray-900 mb-2">Explorar</h1>
          <p className="text-gray-600">Descubre lugares y experiencias únicas</p>
        </motion.div>

        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              placeholder="Buscar lugares, experiencias..."
              className="pl-12 h-14 rounded-2xl border-0 shadow-lg"
            />
          </div>
        </motion.div>

        {/* Categories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <h3 className="text-gray-700 mb-4">Categorías</h3>
          <div className="grid grid-cols-3 gap-3">
            {categories.map((cat) => (
              <Card key={cat.id} className="border-0 shadow-lg cursor-pointer hover:shadow-xl transition-shadow">
                <CardContent className="p-4 text-center">
                  <div className={`w-14 h-14 mx-auto mb-2 bg-gradient-to-br ${cat.color} rounded-2xl flex items-center justify-center text-2xl`}>
                    {cat.icon}
                  </div>
                  <p className="text-sm text-gray-900">{cat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>

        {/* Trending */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-pink-600" />
            <h3 className="text-gray-700">Tendencias</h3>
          </div>
          <div className="space-y-4">
            {trending.map((item) => (
              <Card key={item.id} className="border-0 shadow-lg cursor-pointer hover:shadow-xl transition-shadow overflow-hidden">
                <div className="relative h-48">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h4 className="text-white mb-2">{item.title}</h4>
                    <div className="flex items-center gap-3">
                      <span className="text-sm opacity-90">{item.category}</span>
                      <span className="text-sm opacity-75">• {item.views} vistas</span>
                    </div>
                  </div>
                  <div className="absolute top-4 right-4">
                    <div className="bg-white/20 backdrop-blur-sm rounded-full p-2">
                      <Sparkles className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
