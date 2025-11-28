import { useState } from 'react';
import { ArrowLeft, Sparkles, Send, MessageCircle, Calendar, MapPin, Heart, DollarSign, Users } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';

interface CustomDateFormProps {
  onBack: () => void;
}

export function CustomDateForm({ onBack }: CustomDateFormProps) {
  const [step, setStep] = useState<'form' | 'submitted'>('form');
  const [budget, setBudget] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('submitted');
  };

  if (step === 'submitted') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-purple-50 via-pink-50 to-white">
        <div className="px-4 py-6">
          <Button variant="ghost" onClick={onBack} className="mb-4">
            <ArrowLeft className="w-5 h-5 mr-2" />
            Volver
          </Button>
          
          <div className="text-center space-y-6 max-w-md mx-auto py-12">
            <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto">
              <Sparkles className="w-12 h-12 text-white" />
            </div>
            
            <div>
              <h2 className="mb-2">¡Solicitud Enviada!</h2>
              <p className="text-gray-600">
                Nuestro equipo está trabajando en diseñar tu cita perfecta. Te contactaremos en menos de 24 horas.
              </p>
            </div>

            <Card>
              <CardContent className="p-6 text-left space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                    <MessageCircle className="w-5 h-5 text-purple-600" />
                  </div>
                  <div className="flex-1">
                    <h4>Próximos Pasos</h4>
                    <p className="text-sm text-gray-600">Te escribiremos para entender mejor tus ideas</p>
                  </div>
                </div>
                
                <div className="pl-12 space-y-3 text-sm">
                  <div className="flex items-start gap-2">
                    <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs text-purple-600">1</span>
                    </div>
                    <p className="text-gray-700">Chat personalizado para detallar tu idea</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs text-purple-600">2</span>
                    </div>
                    <p className="text-gray-700">Propuesta de itinerario personalizado</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs text-purple-600">3</span>
                    </div>
                    <p className="text-gray-700">Ajustes hasta que sea perfecto</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs text-purple-600">4</span>
                    </div>
                    <p className="text-gray-700">¡Disfruta de tu cita soñada!</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-3">
              <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700" size="lg">
                <MessageCircle className="w-5 h-5 mr-2" />
                Ir al Chat
              </Button>
              <Button variant="outline" className="w-full" size="lg" onClick={onBack}>
                Explorar Otras Experiencias
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 via-pink-50 to-white">
      <div className="px-4 py-6 pb-24">
        {/* Header */}
        <Button variant="ghost" onClick={onBack} className="mb-6">
          <ArrowLeft className="w-5 h-5 mr-2" />
          Volver
        </Button>

        {/* Hero */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Sparkles className="w-10 h-10 text-white" />
          </div>
          <h1 className="mb-2">Cita 100% Personalizada</h1>
          <p className="text-gray-600">
            Cuéntanos tu idea y crearemos la experiencia romántica perfecta para ti
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl mx-auto">
          {/* Main Idea */}
          <Card>
            <CardContent className="p-4 space-y-4">
              <div className="flex items-center gap-2 text-purple-600">
                <Heart className="w-5 h-5" />
                <h3>Tu Idea de Cita Perfecta</h3>
              </div>
              <div>
                <Label htmlFor="idea" className="mb-2 block">¿Qué tienes en mente?</Label>
                <textarea
                  id="idea"
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                  rows={5}
                  placeholder="Ej: Me gustaría organizar una cita sorpresa para mi pareja. Le encanta el arte y la gastronomía japonesa. Busco algo íntimo y especial..."
                />
                <p className="text-xs text-gray-500 mt-1">Cuanto más detalles, mejor podremos diseñar tu cita</p>
              </div>
            </CardContent>
          </Card>

          {/* Details Grid */}
          <div className="grid md:grid-cols-2 gap-4">
            <Card>
              <CardContent className="p-4 space-y-3">
                <div className="flex items-center gap-2 text-purple-600">
                  <Calendar className="w-5 h-5" />
                  <h4>Fecha y Hora</h4>
                </div>
                <div>
                  <Label htmlFor="date" className="mb-2 block text-sm">Fecha preferida</Label>
                  <Input
                    id="date"
                    type="date"
                    required
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
                <div>
                  <Label htmlFor="time" className="mb-2 block text-sm">Hora aproximada</Label>
                  <Input
                    id="time"
                    type="time"
                    required
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4 space-y-3">
                <div className="flex items-center gap-2 text-purple-600">
                  <MapPin className="w-5 h-5" />
                  <h4>Ubicación</h4>
                </div>
                <div>
                  <Label htmlFor="location" className="mb-2 block text-sm">Ciudad</Label>
                  <Input
                    id="location"
                    placeholder="Madrid"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="zone" className="mb-2 block text-sm">Zona preferida (opcional)</Label>
                  <Input
                    id="zone"
                    placeholder="Centro, Norte, Sur..."
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4 space-y-3">
                <div className="flex items-center gap-2 text-purple-600">
                  <Users className="w-5 h-5" />
                  <h4>Número de Personas</h4>
                </div>
                <div>
                  <Label htmlFor="people" className="mb-2 block text-sm">¿Para cuántas personas?</Label>
                  <Input
                    id="people"
                    type="number"
                    min="2"
                    defaultValue="2"
                    required
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4 space-y-3">
                <div className="flex items-center gap-2 text-purple-600">
                  <DollarSign className="w-5 h-5" />
                  <h4>Presupuesto</h4>
                </div>
                <div>
                  <Label className="mb-2 block text-sm">Rango aproximado</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {['100-200€', '200-400€', '400-600€', '+600€'].map((range) => (
                      <Button
                        key={range}
                        type="button"
                        variant={budget === range ? 'default' : 'outline'}
                        className={budget === range ? 'bg-purple-600 hover:bg-purple-700' : ''}
                        onClick={() => setBudget(range)}
                        size="sm"
                      >
                        {range}
                      </Button>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Preferences */}
          <Card>
            <CardContent className="p-4 space-y-4">
              <h4>Preferencias y Detalles</h4>
              
              <div>
                <Label htmlFor="interests" className="mb-2 block text-sm">Intereses de tu pareja</Label>
                <Input
                  id="interests"
                  placeholder="Arte, música, deportes, gastronomía..."
                />
              </div>

              <div>
                <Label htmlFor="occasion" className="mb-2 block text-sm">¿Es una ocasión especial?</Label>
                <div className="flex flex-wrap gap-2 mb-2">
                  <Badge variant="outline" className="cursor-pointer hover:bg-purple-50">
                    Aniversario
                  </Badge>
                  <Badge variant="outline" className="cursor-pointer hover:bg-purple-50">
                    Cumpleaños
                  </Badge>
                  <Badge variant="outline" className="cursor-pointer hover:bg-purple-50">
                    Propuesta
                  </Badge>
                  <Badge variant="outline" className="cursor-pointer hover:bg-purple-50">
                    Primer aniversario
                  </Badge>
                  <Badge variant="outline" className="cursor-pointer hover:bg-purple-50">
                    Reconciliación
                  </Badge>
                  <Badge variant="outline" className="cursor-pointer hover:bg-purple-50">
                    Porque sí ❤️
                  </Badge>
                </div>
              </div>

              <div>
                <Label htmlFor="restrictions" className="mb-2 block text-sm">Restricciones alimentarias o alergias</Label>
                <Input
                  id="restrictions"
                  placeholder="Vegetariano, vegano, celíaco, alergias..."
                />
              </div>

              <div>
                <Label htmlFor="extras" className="mb-2 block text-sm">Detalles extra que quieras incluir</Label>
                <textarea
                  id="extras"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                  rows={3}
                  placeholder="Flores, música en vivo, fotografía, sorpresas..."
                />
              </div>
            </CardContent>
          </Card>

          {/* Contact */}
          <Card>
            <CardContent className="p-4 space-y-4">
              <h4>Datos de Contacto</h4>
              <div>
                <Label htmlFor="name" className="mb-2 block text-sm">Nombre</Label>
                <Input
                  id="name"
                  required
                  placeholder="Tu nombre"
                />
              </div>
              <div>
                <Label htmlFor="email" className="mb-2 block text-sm">Email</Label>
                <Input
                  id="email"
                  type="email"
                  required
                  placeholder="tu@email.com"
                />
              </div>
              <div>
                <Label htmlFor="phone" className="mb-2 block text-sm">Teléfono</Label>
                <Input
                  id="phone"
                  type="tel"
                  required
                  placeholder="+34 600 000 000"
                />
              </div>
            </CardContent>
          </Card>

          {/* Info Card */}
          <Card className="bg-purple-50 border-purple-100">
            <CardContent className="p-4">
              <h4 className="text-purple-900 mb-2">Cómo funciona</h4>
              <ul className="space-y-2 text-sm text-purple-800">
                <li>✨ Envía tu solicitud con todos los detalles posibles</li>
                <li>💬 Nuestro equipo te contactará en menos de 24h</li>
                <li>🎨 Diseñaremos juntos el itinerario perfecto</li>
                <li>📅 Solo pagas cuando apruebes el plan final</li>
                <li>❤️ ¡Disfruta de tu cita soñada!</li>
              </ul>
            </CardContent>
          </Card>

          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
            size="lg"
          >
            <Send className="w-5 h-5 mr-2" />
            Enviar Solicitud
          </Button>
        </form>
      </div>
    </div>
  );
}
