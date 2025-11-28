import { useState } from 'react';
import { ArrowLeft, Calendar, Users, CreditCard, Check, ChevronRight } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Separator } from './ui/separator';

interface Experience {
  id: string;
  title: string;
  price: number;
  duration: string;
}

interface BookingModalProps {
  experience: Experience;
  onBack: () => void;
}

export function BookingModal({ experience, onBack }: BookingModalProps) {
  const [step, setStep] = useState<'date' | 'details' | 'payment' | 'confirmed'>('date');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [guests, setGuests] = useState(2);

  const handleConfirm = () => {
    setStep('confirmed');
  };

  if (step === 'confirmed') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-pink-50 to-white flex items-center justify-center p-4">
        <div className="text-center space-y-6 max-w-md">
          <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto">
            <Check className="w-12 h-12 text-white" />
          </div>
          <div>
            <h2 className="mb-2">¡Reserva Confirmada!</h2>
            <p className="text-gray-600">
              Tu cita perfecta está lista. Recibirás un email con todos los detalles y el itinerario completo.
            </p>
          </div>
          <Card>
            <CardContent className="p-4 space-y-2 text-left">
              <div className="flex justify-between">
                <span className="text-gray-600">Experiencia:</span>
                <span>{experience.title}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Fecha:</span>
                <span>{selectedDate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Hora:</span>
                <span>{selectedTime}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Personas:</span>
                <span>{guests}</span>
              </div>
              <Separator className="my-2" />
              <div className="flex justify-between">
                <span>Total:</span>
                <span className="text-pink-600">{experience.price}€</span>
              </div>
            </CardContent>
          </Card>
          <div className="space-y-3">
            <Button className="w-full bg-pink-600 hover:bg-pink-700" size="lg">
              Ver Mi Reserva
            </Button>
            <Button variant="outline" className="w-full" size="lg" onClick={onBack}>
              Volver al Inicio
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="sticky top-0 bg-white border-b border-gray-200 px-4 py-3 flex items-center gap-3 z-50">
        <Button size="icon" variant="ghost" onClick={onBack}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h2>Reservar Experiencia</h2>
          <p className="text-sm text-gray-600">{experience.title}</p>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="px-4 py-4 bg-pink-50">
        <div className="flex items-center justify-between max-w-md mx-auto">
          <div className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
              step === 'date' ? 'bg-pink-600 text-white' : 'bg-white text-pink-600 border-2 border-pink-600'
            }`}>
              1
            </div>
            <span className="text-sm">Fecha</span>
          </div>
          <div className="flex-1 h-0.5 bg-pink-200 mx-2" />
          <div className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
              step === 'details' ? 'bg-pink-600 text-white' : step === 'payment' ? 'bg-white text-pink-600 border-2 border-pink-600' : 'bg-pink-100 text-pink-400'
            }`}>
              2
            </div>
            <span className="text-sm">Detalles</span>
          </div>
          <div className="flex-1 h-0.5 bg-pink-200 mx-2" />
          <div className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
              step === 'payment' ? 'bg-pink-600 text-white' : 'bg-pink-100 text-pink-400'
            }`}>
              3
            </div>
            <span className="text-sm">Pago</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 py-6 space-y-6 pb-32">
        {step === 'date' && (
          <>
            <Card>
              <CardContent className="p-4">
                <Label className="mb-2 block">Selecciona la fecha</Label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="pl-10"
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <Label className="mb-2 block">Hora de inicio</Label>
                <div className="grid grid-cols-3 gap-2">
                  {['18:00', '19:00', '20:00', '21:00', '22:00'].map((time) => (
                    <Button
                      key={time}
                      variant={selectedTime === time ? 'default' : 'outline'}
                      className={selectedTime === time ? 'bg-pink-600 hover:bg-pink-700' : ''}
                      onClick={() => setSelectedTime(time)}
                    >
                      {time}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <Label className="mb-2 block">Número de personas</Label>
                <div className="flex items-center justify-between">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setGuests(Math.max(2, guests - 1))}
                    disabled={guests <= 2}
                  >
                    -
                  </Button>
                  <div className="text-center">
                    <Users className="w-6 h-6 mx-auto mb-1 text-pink-600" />
                    <span className="text-pink-600">{guests} personas</span>
                  </div>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setGuests(Math.min(4, guests + 1))}
                    disabled={guests >= 4}
                  >
                    +
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-blue-50 border-blue-100">
              <CardContent className="p-4">
                <p className="text-sm text-blue-800">
                  📅 Reserva con al menos 48h de antelación<br />
                  ✨ Recibirás el itinerario completo por email<br />
                  🔄 Cancelación gratuita hasta 24h antes
                </p>
              </CardContent>
            </Card>
          </>
        )}

        {step === 'details' && (
          <>
            <Card>
              <CardContent className="p-4 space-y-4">
                <div>
                  <Label htmlFor="name" className="mb-2 block">Nombre completo</Label>
                  <Input id="name" placeholder="Tu nombre" />
                </div>
                <div>
                  <Label htmlFor="email" className="mb-2 block">Email</Label>
                  <Input id="email" type="email" placeholder="tu@email.com" />
                </div>
                <div>
                  <Label htmlFor="phone" className="mb-2 block">Teléfono</Label>
                  <Input id="phone" type="tel" placeholder="+34 600 000 000" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4 space-y-4">
                <div>
                  <Label htmlFor="special" className="mb-2 block">Peticiones especiales (opcional)</Label>
                  <textarea
                    id="special"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
                    rows={4}
                    placeholder="¿Alguna alergia alimentaria? ¿Ocasión especial? Cuéntanos..."
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-pink-50 border-pink-100">
              <CardContent className="p-4">
                <h4 className="text-pink-900 mb-2">💝 ¿Es una ocasión especial?</h4>
                <p className="text-sm text-pink-800 mb-3">
                  Aniversario, cumpleaños, propuesta... déjanos añadir ese toque especial a tu cita.
                </p>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="border-pink-200">
                    Aniversario
                  </Button>
                  <Button variant="outline" size="sm" className="border-pink-200">
                    Cumpleaños
                  </Button>
                  <Button variant="outline" size="sm" className="border-pink-200">
                    Propuesta
                  </Button>
                </div>
              </CardContent>
            </Card>
          </>
        )}

        {step === 'payment' && (
          <>
            <Card>
              <CardContent className="p-4 space-y-4">
                <div>
                  <Label htmlFor="cardNumber" className="mb-2 block">Número de tarjeta</Label>
                  <div className="relative">
                    <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input id="cardNumber" placeholder="1234 5678 9012 3456" className="pl-10" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="expiry" className="mb-2 block">Fecha expiración</Label>
                    <Input id="expiry" placeholder="MM/AA" />
                  </div>
                  <div>
                    <Label htmlFor="cvv" className="mb-2 block">CVV</Label>
                    <Input id="cvv" placeholder="123" type="password" maxLength={3} />
                  </div>
                </div>
                <div>
                  <Label htmlFor="cardName" className="mb-2 block">Nombre en la tarjeta</Label>
                  <Input id="cardName" placeholder="Nombre como aparece en la tarjeta" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4 space-y-3">
                <h4>Resumen de la reserva</h4>
                <Separator />
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Experiencia:</span>
                  <span>{experience.title}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Fecha:</span>
                  <span>{selectedDate}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Hora:</span>
                  <span>{selectedTime}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Personas:</span>
                  <span>{guests}</span>
                </div>
                <Separator />
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>{experience.price}€</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Gastos de gestión:</span>
                  <span>0€</span>
                </div>
                <Separator />
                <div className="flex justify-between">
                  <span>Total:</span>
                  <span className="text-pink-600">{experience.price}€</span>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-green-50 border-green-100">
              <CardContent className="p-4">
                <p className="text-sm text-green-800">
                  🔒 Pago seguro · Tus datos están protegidos<br />
                  📧 Confirmación inmediata por email<br />
                  ✅ Satisfacción garantizada
                </p>
              </CardContent>
            </Card>
          </>
        )}
      </div>

      {/* Fixed Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-gray-200 p-4 shadow-lg">
        <div className="flex items-center gap-3">
          {step !== 'date' && (
            <Button
              variant="outline"
              onClick={() => {
                if (step === 'details') setStep('date');
                if (step === 'payment') setStep('details');
              }}
            >
              Atrás
            </Button>
          )}
          <Button
            className="flex-1 bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-700 hover:to-rose-700"
            size="lg"
            onClick={() => {
              if (step === 'date') setStep('details');
              else if (step === 'details') setStep('payment');
              else if (step === 'payment') handleConfirm();
            }}
            disabled={
              (step === 'date' && (!selectedDate || !selectedTime)) ||
              (step === 'details' && false) ||
              (step === 'payment' && false)
            }
          >
            {step === 'payment' ? 'Confirmar y Pagar' : 'Continuar'}
            <ChevronRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}
