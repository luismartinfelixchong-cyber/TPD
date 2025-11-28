import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Save, Trash2, Calendar, Clock, MapPin, DollarSign, FileText, Bell, Check } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import { toast } from 'sonner';
import type { DateEvent } from '../App';

interface CreateEditDateScreenProps {
  mode: 'create' | 'edit';
  initialDate?: DateEvent;
  onSave: (date: Omit<DateEvent, 'id'>) => void;
  onDelete?: () => void;
  onCancel: () => void;
}

const dateTypes = [
  { value: 'dinner', label: 'Cena', icon: '🍽️' },
  { value: 'cinema', label: 'Cine', icon: '🎬' },
  { value: 'activity', label: 'Actividad', icon: '🎯' },
  { value: 'surprise', label: 'Sorpresa', icon: '🎁' },
  { value: 'custom', label: 'Personalizada', icon: '✨' }
];

export function CreateEditDateScreen({ mode, initialDate, onSave, onDelete, onCancel }: CreateEditDateScreenProps) {
  const [title, setTitle] = useState(initialDate?.title || '');
  const [date, setDate] = useState(initialDate?.date || '');
  const [time, setTime] = useState(initialDate?.time || '');
  const [type, setType] = useState<DateEvent['type']>(initialDate?.type || 'custom');
  const [budget, setBudget] = useState(initialDate?.budget?.toString() || '');
  const [location, setLocation] = useState(initialDate?.location || '');
  const [notes, setNotes] = useState(initialDate?.notes || '');
  const [reminder, setReminder] = useState(initialDate?.reminder ?? true);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    if (!title || !date || !time) {
      toast.error('Por favor completa los campos obligatorios');
      return;
    }

    setIsSaving(true);
    
    // Simulate saving animation
    await new Promise(resolve => setTimeout(resolve, 500));

    const dateEvent: Omit<DateEvent, 'id'> = {
      title,
      date,
      time,
      type,
      budget: budget ? parseFloat(budget) : undefined,
      location: location || undefined,
      notes: notes || undefined,
      reminder
    };

    onSave(dateEvent);
    toast.success(
      mode === 'create' ? '¡Cita creada exitosamente!' : '¡Cita actualizada!',
      {
        icon: <Check className="w-5 h-5" />
      }
    );
  };

  const handleDelete = () => {
    if (window.confirm('¿Estás seguro de que quieres eliminar esta cita?')) {
      onDelete?.();
      toast.success('Cita eliminada');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50">
      <div className="max-w-2xl mx-auto px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <Button
            variant="ghost"
            onClick={onCancel}
            className="mb-4"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Volver
          </Button>

          <h1 className="text-gray-900 mb-2">
            {mode === 'create' ? 'Crear Nueva Cita' : 'Editar Cita'}
          </h1>
          <p className="text-gray-600">
            {mode === 'create' 
              ? 'Planifica un momento especial' 
              : 'Actualiza los detalles de tu cita'}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="space-y-6"
        >
          {/* Title */}
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <Label htmlFor="title" className="mb-2 block">
                Título de la cita *
              </Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ej: Cena romántica en La Luna"
                className="text-lg"
              />
            </CardContent>
          </Card>

          {/* Date & Time */}
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6 space-y-4">
              <div>
                <Label htmlFor="date" className="mb-2 block">
                  <Calendar className="w-4 h-4 inline mr-2" />
                  Fecha *
                </Label>
                <Input
                  id="date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>

              <div>
                <Label htmlFor="time" className="mb-2 block">
                  <Clock className="w-4 h-4 inline mr-2" />
                  Hora *
                </Label>
                <Input
                  id="time"
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                />
              </div>
            </CardContent>
          </Card>

          {/* Type */}
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <Label className="mb-3 block">Tipo de cita</Label>
              <div className="grid grid-cols-3 gap-3">
                {dateTypes.map((t) => (
                  <button
                    key={t.value}
                    onClick={() => setType(t.value as DateEvent['type'])}
                    className={`
                      p-4 rounded-xl border-2 transition-all
                      ${type === t.value 
                        ? 'border-pink-500 bg-pink-50 shadow-md' 
                        : 'border-gray-200 hover:border-gray-300'
                      }
                    `}
                  >
                    <div className="text-2xl mb-1">{t.icon}</div>
                    <div className="text-sm text-gray-900">{t.label}</div>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Location & Budget */}
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6 space-y-4">
              <div>
                <Label htmlFor="location" className="mb-2 block">
                  <MapPin className="w-4 h-4 inline mr-2" />
                  Ubicación
                </Label>
                <Input
                  id="location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Ej: Restaurante La Luna, Madrid"
                />
              </div>

              <div>
                <Label htmlFor="budget" className="mb-2 block">
                  <DollarSign className="w-4 h-4 inline mr-2" />
                  Presupuesto (€)
                </Label>
                <Input
                  id="budget"
                  type="number"
                  min="0"
                  step="0.01"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  placeholder="Ej: 120"
                />
              </div>
            </CardContent>
          </Card>

          {/* Notes */}
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <Label htmlFor="notes" className="mb-2 block">
                <FileText className="w-4 h-4 inline mr-2" />
                Notas
              </Label>
              <textarea
                id="notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Cualquier detalle especial que quieras recordar..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                rows={4}
              />
            </CardContent>
          </Card>

          {/* Reminder */}
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-pink-100 rounded-xl flex items-center justify-center">
                    <Bell className="w-5 h-5 text-pink-600" />
                  </div>
                  <div>
                    <Label htmlFor="reminder" className="mb-1">Recordatorio</Label>
                    <p className="text-sm text-gray-600">
                      Te avisaremos antes de la cita
                    </p>
                  </div>
                </div>
                <Switch
                  id="reminder"
                  checked={reminder}
                  onCheckedChange={setReminder}
                />
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex gap-3">
            {mode === 'edit' && (
              <Button
                variant="outline"
                onClick={handleDelete}
                className="flex-1 border-red-200 text-red-600 hover:bg-red-50"
              >
                <Trash2 className="w-5 h-5 mr-2" />
                Eliminar
              </Button>
            )}
            <Button
              onClick={handleSave}
              disabled={isSaving}
              className="flex-1 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white shadow-lg"
            >
              <Save className="w-5 h-5 mr-2" />
              {isSaving ? 'Guardando...' : mode === 'create' ? 'Crear Cita' : 'Guardar Cambios'}
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
