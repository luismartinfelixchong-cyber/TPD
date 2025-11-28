import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Send, MapPin, Image, Sparkles, ThumbsUp, Check } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import type { Screen, ChatMessage } from '../App';

interface ChatScreenProps {
  onNavigate: (screen: Screen) => void;
}

const initialMessages: ChatMessage[] = [
  {
    id: '1',
    sender: 'partner',
    message: '¡Hola! ¿Qué te parece si planificamos algo especial para este fin de semana? 💕',
    timestamp: new Date('2025-11-21T10:30:00'),
    type: 'text'
  },
  {
    id: '2',
    sender: 'me',
    message: '¡Me encantaría! ¿Qué tienes en mente?',
    timestamp: new Date('2025-11-21T10:32:00'),
    type: 'text'
  },
  {
    id: '3',
    sender: 'partner',
    message: 'He encontrado este sitio que podría gustarte',
    timestamp: new Date('2025-11-21T10:35:00'),
    type: 'suggestion',
    suggestionData: {
      title: 'Restaurante La Luna',
      type: 'restaurant',
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1680079033073-860e3b9c2094?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb21hbnRpYyUyMHJlc3RhdXJhbnQlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NjM3NDIyMTB8MA&ixlib=rb-4.1.0&q=80&w=1080'
    }
  },
  {
    id: '4',
    sender: 'me',
    message: '¡Se ve increíble! 😍',
    timestamp: new Date('2025-11-21T10:37:00'),
    type: 'text'
  }
];

const quickSuggestions = [
  { icon: '🍽️', text: 'Sugerir restaurante' },
  { icon: '🎬', text: 'Proponer cine' },
  { icon: '📍', text: 'Compartir ubicación' },
  { icon: '📅', text: 'Elegir fecha' }
];

export function ChatScreen({ onNavigate }: ChatScreenProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = () => {
    if (!inputMessage.trim()) return;

    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      sender: 'me',
      message: inputMessage,
      timestamp: new Date(),
      type: 'text'
    };

    setMessages([...messages, newMessage]);
    setInputMessage('');

    // Simulate partner typing
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      const partnerReply: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'partner',
        message: '¡Perfecto! Lo reservo entonces 💕',
        timestamp: new Date(),
        type: 'text'
      };
      setMessages(prev => [...prev, partnerReply]);
    }, 2000);
  };

  const handleVoteSuggestion = (messageId: string, vote: boolean) => {
    // Simulate voting on suggestion
    const updatedMessages = messages.map(msg => {
      if (msg.id === messageId && msg.suggestionData) {
        return {
          ...msg,
          suggestionData: {
            ...msg.suggestionData,
            voted: vote
          }
        };
      }
      return msg;
    });
    setMessages(updatedMessages);
  };

  return (
    <div className="h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50 flex flex-col">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-lg border-b border-gray-200 px-6 py-4 flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onNavigate('home')}
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex items-center gap-3 flex-1">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-400 to-rose-500 flex items-center justify-center text-white">
            ❤️
          </div>
          <div>
            <h3 className="text-gray-900">Mi Pareja</h3>
            <p className="text-xs text-gray-600">En línea</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-4">
        <AnimatePresence>
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className={`flex ${message.sender === 'me' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[80%] ${message.sender === 'me' ? 'items-end' : 'items-start'} flex flex-col gap-1`}>
                {message.type === 'text' ? (
                  <div
                    className={`px-4 py-3 rounded-2xl ${
                      message.sender === 'me'
                        ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white'
                        : 'bg-white shadow-md text-gray-900'
                    }`}
                  >
                    <p className="text-sm">{message.message}</p>
                  </div>
                ) : message.type === 'suggestion' && message.suggestionData ? (
                  <div className="space-y-2">
                    <div className="px-4 py-3 rounded-2xl bg-white shadow-md text-gray-900">
                      <p className="text-sm">{message.message}</p>
                    </div>
                    <Card className="border-0 shadow-lg overflow-hidden">
                      <div className="relative h-32">
                        <img
                          src={message.suggestionData.image}
                          alt={message.suggestionData.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <div className="absolute bottom-3 left-3 right-3 text-white">
                          <h4 className="text-white text-sm mb-1">{message.suggestionData.title}</h4>
                          <div className="flex items-center gap-2 text-xs">
                            <Badge className="bg-white/20 backdrop-blur-sm border-0 text-white">
                              {message.suggestionData.type}
                            </Badge>
                            <span>⭐ {message.suggestionData.rating}</span>
                          </div>
                        </div>
                      </div>
                      {message.sender === 'partner' && !message.suggestionData.voted && (
                        <CardContent className="p-3 flex gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            className="flex-1"
                            onClick={() => handleVoteSuggestion(message.id, false)}
                          >
                            No me convence
                          </Button>
                          <Button
                            size="sm"
                            className="flex-1 bg-pink-600 hover:bg-pink-700"
                            onClick={() => handleVoteSuggestion(message.id, true)}
                          >
                            <ThumbsUp className="w-4 h-4 mr-2" />
                            Me gusta
                          </Button>
                        </CardContent>
                      )}
                      {message.suggestionData.voted && (
                        <CardContent className="p-3 bg-green-50 flex items-center gap-2 text-green-700">
                          <Check className="w-4 h-4" />
                          <span className="text-sm">¡Aprobado!</span>
                        </CardContent>
                      )}
                    </Card>
                  </div>
                ) : null}
                <span className="text-xs text-gray-500 px-2">
                  {message.timestamp.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {isTyping && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-start"
          >
            <div className="bg-white shadow-md rounded-2xl px-4 py-3 flex gap-1">
              <motion.div
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 1, repeat: Infinity, delay: 0 }}
                className="w-2 h-2 bg-gray-400 rounded-full"
              />
              <motion.div
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
                className="w-2 h-2 bg-gray-400 rounded-full"
              />
              <motion.div
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
                className="w-2 h-2 bg-gray-400 rounded-full"
              />
            </div>
          </motion.div>
        )}
      </div>

      {/* Quick Suggestions */}
      <div className="px-6 py-3 border-t border-gray-200 bg-white/50 backdrop-blur-sm">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {quickSuggestions.map((suggestion, index) => (
            <Button
              key={index}
              variant="outline"
              size="sm"
              className="flex-shrink-0 bg-white"
            >
              <span className="mr-2">{suggestion.icon}</span>
              {suggestion.text}
            </Button>
          ))}
        </div>
      </div>

      {/* Input */}
      <div className="bg-white border-t border-gray-200 px-6 py-4">
        <div className="flex gap-3">
          <Button variant="ghost" size="icon" className="flex-shrink-0">
            <Image className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon" className="flex-shrink-0">
            <MapPin className="w-5 h-5" />
          </Button>
          <div className="relative flex-1">
            <Input
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Escribe un mensaje..."
              className="pr-12"
            />
            <Button
              size="icon"
              variant="ghost"
              className="absolute right-1 top-1/2 -translate-y-1/2 text-pink-600"
            >
              <Sparkles className="w-5 h-5" />
            </Button>
          </div>
          <Button
            onClick={handleSend}
            disabled={!inputMessage.trim()}
            className="flex-shrink-0 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600"
            size="icon"
          >
            <Send className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
