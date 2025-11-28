import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Sparkles, MapPin, Calendar, Send } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Slider } from './ui/slider';
import { toast } from 'sonner';
import type { Screen } from '../App';

interface AIGeneratorScreenProps {
  onNavigate: (screen: Screen) => void;
}

export function AIGeneratorScreen({ onNavigate }: AIGeneratorScreenProps) {
  const [budget, setBudget] = useState([150]);
  const [duration, setDuration] = useState([4]);
  const [generating, setGenerating] = useState(false);
  const [generatedPlan, setGeneratedPlan] = useState<any>(null);

  const handleGenerate = async () => {
    setGenerating(true);
    
    // Simulate AI generation
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setGeneratedPlan({
      title: 'Tarde Romántica Perfecta',
      activities: [
        { time: '18:00', activity: 'Paseo por el Retiro', location: 'Parque del Retiro' },
        { time: '19:30', activity: 'Café con vistas', location: 'La Luna Rooftop' },
        { time: '21:00', activity: 'Cena romántica', location: 'Restaurante Botanique' }
      ],
      totalCost: budget[0],
      tips: [
        'Lleva una manta para sentarse en el parque',
        'Reserva la mesa con antelación',
        'El atardecer desde el rooftop es espectacular'
      ]
    });
    
    setGenerating(false);
    toast.success('¡Cita perfecta generada!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      <div className="max-w-2xl mx-auto px-6 py-8 pb-24">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Button variant="ghost" onClick={() => onNavigate('home')} className="mb-4">
            <ArrowLeft className="w-5 h-5 mr-2" />
            Volver
          </Button>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-gray-900">Generador IA</h1>
              <p className="text-gray-600">Tu cita perfecta en segundos</p>
            </div>
          </div>
        </motion.div>

        {!generatedPlan ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-8 space-y-6"
          >
            <Card className="border-0 shadow-xl">
              <CardContent className="p-6 space-y-6">
                <div>
                  <Label className="mb-3 block">¿Dónde estás?</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input placeholder="Madrid, España" className="pl-10" />
                  </div>
                </div>

                <div>
                  <Label className="mb-3 block">Presupuesto: {budget[0]}€</Label>
                  <Slider
                    value={budget}
                    onValueChange={setBudget}
                    max={500}
                    min={50}
                    step={10}
                    className="mb-2"
                  />
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>50€</span>
                    <span>500€</span>
                  </div>
                </div>

                <div>
                  <Label className="mb-3 block">Duración: {duration[0]} horas</Label>
                  <Slider
                    value={duration}
                    onValueChange={setDuration}
                    max={12}
                    min={1}
                    step={1}
                    className="mb-2"
                  />
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>1h</span>
                    <span>12h</span>
                  </div>
                </div>

                <div>
                  <Label className="mb-3 block">Fecha preferida</Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input type="date" className="pl-10" />
                  </div>
                </div>

                <div>
                  <Label htmlFor="preferences" className="mb-3 block">Preferencias especiales</Label>
                  <textarea
                    id="preferences"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    rows={3}
                    placeholder="Ej: Le gusta el arte, prefiere comida italiana, ambiente tranquilo..."
                  />
                </div>
              </CardContent>
            </Card>

            <Button
              onClick={handleGenerate}
              disabled={generating}
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-xl h-14"
            >
              {generating ? (
                <>
                  <Sparkles className="w-5 h-5 mr-2 animate-spin" />
                  Generando tu cita perfecta...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5 mr-2" />
                  Generar Cita Perfecta
                </>
              )}
            </Button>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-8 space-y-6"
          >
            <Card className="border-0 shadow-xl bg-gradient-to-br from-white to-purple-50">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-6">
                  <Sparkles className="w-8 h-8 text-purple-600" />
                  <h2 className="text-gray-900">{generatedPlan.title}</h2>
                </div>

                <div className="space-y-4 mb-6">
                  {generatedPlan.activities.map((act: any, i: number) => (
                    <div key={i} className="flex gap-4">
                      <div className="w-20 text-sm text-purple-600">{act.time}</div>
                      <div className="flex-1">
                        <p>{act.activity}</p>
                        <p className="text-sm text-gray-600">{act.location}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-purple-50 rounded-lg p-4 mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-700">Coste estimado:</span>
                    <span className="text-purple-600">{generatedPlan.totalCost}€</span>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="text-gray-900 mb-3">Consejos</h4>
                  <ul className="space-y-2">
                    {generatedPlan.tips.map((tip: string, i: number) => (
                      <li key={i} className="text-sm text-gray-700 flex gap-2">
                        <span className="text-purple-600">•</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => setGeneratedPlan(null)}
                  >
                    Generar otra
                  </Button>
                  <Button className="flex-1 bg-purple-600 hover:bg-purple-700">
                    <Send className="w-4 h-4 mr-2" />
                    Añadir al calendario
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
}
