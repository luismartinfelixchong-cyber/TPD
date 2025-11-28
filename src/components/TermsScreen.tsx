import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { ScrollArea } from './ui/scroll-area';

interface TermsScreenProps {
  onAccept: () => void;
  onBack: () => void;
}

export function TermsScreen({ onAccept, onBack }: TermsScreenProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50">
      <div className="max-w-3xl mx-auto px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Button
            variant="ghost"
            onClick={onBack}
            className="mb-6"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Volver
          </Button>

          <h1 className="mb-2">Términos y Condiciones</h1>
          <p className="text-gray-600 mb-8">Última actualización: 21 de noviembre de 2025</p>

          <Card className="border-0 shadow-xl mb-6">
            <CardContent className="p-6">
              <ScrollArea className="h-96 pr-4">
                <div className="space-y-6 text-gray-700">
                  <section>
                    <h3 className="text-gray-900 mb-3">1. Aceptación de los Términos</h3>
                    <p>
                      Al utilizar The Perfect Date, aceptas estos términos y condiciones en su totalidad.
                      Si no estás de acuerdo con alguna parte de estos términos, no debes usar nuestra aplicación.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-gray-900 mb-3">2. Privacidad y Protección de Datos</h3>
                    <p className="mb-2">
                      Tu privacidad es nuestra prioridad. Nos comprometemos a:
                    </p>
                    <ul className="list-disc list-inside space-y-1 ml-4">
                      <li>Guardar tus datos de forma segura y encriptada</li>
                      <li>No compartir tu información personal con terceros</li>
                      <li>Permitirte eliminar tu cuenta y datos en cualquier momento</li>
                      <li>Procesar tus datos únicamente en tu dispositivo cuando sea posible</li>
                    </ul>
                  </section>

                  <section>
                    <h3 className="text-gray-900 mb-3">3. Uso de la Aplicación</h3>
                    <p>
                      The Perfect Date es una herramienta para organizar y gestionar citas románticas.
                      Te comprometes a usar la aplicación de manera responsable y no para actividades
                      ilegales o que violen los derechos de terceros.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-gray-900 mb-3">4. Contenido del Usuario</h3>
                    <p>
                      Eres responsable del contenido que ingresas en la aplicación (notas, eventos, etc.).
                      Mantienes todos los derechos sobre tu contenido personal.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-gray-900 mb-3">5. Modo Invitado</h3>
                    <p>
                      Si usas la aplicación en modo invitado, tus datos se almacenan localmente en tu
                      dispositivo y pueden perderse si desinstalas la app o borras los datos del navegador.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-gray-900 mb-3">6. Modificaciones</h3>
                    <p>
                      Nos reservamos el derecho de modificar estos términos en cualquier momento.
                      Te notificaremos de cambios significativos a través de la aplicación.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-gray-900 mb-3">7. Limitación de Responsabilidad</h3>
                    <p>
                      The Perfect Date se proporciona "tal cual". No garantizamos que la aplicación
                      esté libre de errores o interrupciones. No somos responsables de problemas
                      derivados del uso de la aplicación.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-gray-900 mb-3">8. Contacto</h3>
                    <p>
                      Para preguntas sobre estos términos, puedes contactarnos en:
                      <br />
                      <span className="text-pink-600">legal@theperfectdate.com</span>
                    </p>
                  </section>
                </div>
              </ScrollArea>
            </CardContent>
          </Card>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <Button
              onClick={onAccept}
              className="w-full bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white shadow-lg"
              size="lg"
            >
              <CheckCircle className="w-5 h-5 mr-2" />
              Aceptar y Continuar
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
