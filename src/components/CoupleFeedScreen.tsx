import { motion } from 'framer-motion';
import { ArrowLeft, Heart, MessageCircle, Camera, Plus } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';
import type { Screen } from '../App';

interface CoupleFeedScreenProps {
  onNavigate: (screen: Screen) => void;
}

const memories = [
  {
    id: '1',
    imageUrl: 'https://images.unsplash.com/photo-1563696629810-8f510c46ecf9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VwbGUlMjBwb2xhcm9pZCUyMG1lbW9yaWVzfGVufDF8fHx8MTc2Mzc0MjIxMnww&ixlib=rb-4.1.0&q=80&w=1080',
    caption: 'Nuestra primera cita ❤️',
    date: '15 de octubre',
    likes: 12,
    comments: 3
  }
];

const highlights = [
  { id: '1', title: 'Primer Aniversario', cover: 'https://images.unsplash.com/photo-1615500025837-cf3a8716c83d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb21hbnRpYyUyMGRpbm5lciUyMGRhdGV8ZW58MXx8fHwxNzYzNzE4NzAwfDA&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: '2', title: 'Viajes', cover: 'https://images.unsplash.com/photo-1693852512019-cb0eccc97e8f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VwbGUlMjBzdW5zZXQlMjB3YWxrfGVufDF8fHx8MTc2Mzc0MDk0NXww&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: '3', title: 'Citas Especiales', cover: 'https://images.unsplash.com/photo-1680079033073-860e3b9c2094?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb21hbnRpYyUyMHJlc3RhdXJhbnQlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NjM3NDIyMTB8MA&ixlib=rb-4.1.0&q=80&w=1080' }
];

export function CoupleFeedScreen({ onNavigate }: CoupleFeedScreenProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <Button variant="ghost" size="icon" onClick={() => onNavigate('home')}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <h2 className="text-gray-900">Nuestro Feed</h2>
            <Button variant="ghost" size="icon">
              <Camera className="w-5 h-5" />
            </Button>
          </div>
        </div>

        <div className="px-6 py-8">
          {/* Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex gap-4 overflow-x-auto pb-4">
              <button className="flex flex-col items-center gap-2 flex-shrink-0">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-pink-400 to-rose-500 flex items-center justify-center text-white shadow-lg">
                  <Plus className="w-8 h-8" />
                </div>
                <span className="text-xs text-gray-600">Nuevo</span>
              </button>
              {highlights.map((highlight) => (
                <button key={highlight.id} className="flex flex-col items-center gap-2 flex-shrink-0">
                  <div className="w-20 h-20 rounded-full p-0.5 bg-gradient-to-br from-pink-500 to-rose-500 shadow-lg">
                    <div className="w-full h-full rounded-full overflow-hidden border-4 border-white">
                      <ImageWithFallback
                        src={highlight.cover}
                        alt={highlight.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <span className="text-xs text-gray-600">{highlight.title}</span>
                </button>
              ))}
            </div>
          </motion.div>

          {/* Feed */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-6"
          >
            {memories.map((memory) => (
              <Card key={memory.id} className="border-0 shadow-xl overflow-hidden">
                <div className="p-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-400 to-rose-500 flex items-center justify-center text-white">
                    <Heart className="w-5 h-5 fill-white" />
                  </div>
                  <div>
                    <p>Nosotros</p>
                    <p className="text-xs text-gray-600">{memory.date}</p>
                  </div>
                </div>

                <div className="relative aspect-square">
                  <ImageWithFallback
                    src={memory.imageUrl}
                    alt={memory.caption}
                    className="w-full h-full object-cover"
                  />
                </div>

                <CardContent className="p-4">
                  <div className="flex items-center gap-4 mb-3">
                    <button className="flex items-center gap-2">
                      <Heart className="w-6 h-6 text-pink-600 fill-pink-600" />
                      <span className="text-sm">{memory.likes}</span>
                    </button>
                    <button className="flex items-center gap-2">
                      <MessageCircle className="w-6 h-6" />
                      <span className="text-sm">{memory.comments}</span>
                    </button>
                  </div>
                  <p className="text-gray-900">{memory.caption}</p>
                </CardContent>
              </Card>
            ))}
          </motion.div>

          {/* Add Memory Button */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-8"
          >
            <Button className="w-full bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white shadow-xl h-14">
              <Camera className="w-5 h-5 mr-2" />
              Añadir Recuerdo
            </Button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
