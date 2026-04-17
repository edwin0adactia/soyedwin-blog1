import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

const ContactForm = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    asunto: '',
    mensaje: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const saveMessageToLocalStorage = (messageData) => {
    try {
      const messages = JSON.parse(localStorage.getItem('contact_messages') || '[]');
      const newMessage = {
        id: Date.now(),
        ...messageData,
        created_at: new Date().toISOString()
      };
      messages.push(newMessage);
      localStorage.setItem('contact_messages', JSON.stringify(messages));
      return true;
    } catch (error) {
      console.error('Error saving message:', error);
      return false;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Validate form
    if (!formData.nombre || !formData.email || !formData.asunto || !formData.mensaje) {
      toast({
        title: "Error",
        description: "Por favor completa todos los campos",
        variant: "destructive"
      });
      setIsSubmitting(false);
      return;
    }

    // Save to localStorage (since Supabase is not yet configured)
    const success = saveMessageToLocalStorage(formData);

    if (success) {
      toast({
        title: "✓ Mensaje Recibido",
        description: "Tu consulta ha sido registrada. Te contactaremos pronto de manera confidencial.",
      });
      
      // Reset form
      setFormData({
        nombre: '',
        email: '',
        asunto: '',
        mensaje: ''
      });
    } else {
      toast({
        title: "Error",
        description: "Hubo un problema al enviar tu mensaje. Por favor intenta nuevamente.",
        variant: "destructive"
      });
    }

    setIsSubmitting(false);
  };

  return (
    <section id="contacto" className="py-20 md:py-32 px-4 bg-gray-50">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-semibold text-[#1A1A1A] mb-4">
            Conversaciones Privadas
          </h2>
          <p className="text-xl md:text-2xl font-serif text-[#8B8680] mb-6">
            De Director a Director
          </p>
          <div className="flex items-center justify-center gap-2 text-gray-600">
            <Lock className="w-5 h-5" />
            <p className="font-sans text-sm">Absoluta confidencialidad garantizada</p>
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-xl p-8 md:p-12"
        >
          <div className="space-y-6">
            <div>
              <label htmlFor="nombre" className="block text-sm font-semibold text-[#1A1A1A] mb-2 font-sans">
                Nombre Completo
              </label>
              <input
                type="text"
                id="nombre"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8B8680] focus:border-transparent outline-none transition-all bg-white text-gray-900 placeholder:text-gray-400"
                placeholder="Tu nombre"
                required
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-[#1A1A1A] mb-2 font-sans">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8B8680] focus:border-transparent outline-none transition-all bg-white text-gray-900 placeholder:text-gray-400"
                placeholder="tu@email.com"
                required
              />
            </div>

            <div>
              <label htmlFor="asunto" className="block text-sm font-semibold text-[#1A1A1A] mb-2 font-sans">
                Asunto
              </label>
              <input
                type="text"
                id="asunto"
                name="asunto"
                value={formData.asunto}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8B8680] focus:border-transparent outline-none transition-all bg-white text-gray-900 placeholder:text-gray-400"
                placeholder="Motivo de consulta"
                required
              />
            </div>

            <div>
              <label htmlFor="mensaje" className="block text-sm font-semibold text-[#1A1A1A] mb-2 font-sans">
                Mensaje
              </label>
              <textarea
                id="mensaje"
                name="mensaje"
                value={formData.mensaje}
                onChange={handleChange}
                rows={6}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8B8680] focus:border-transparent outline-none transition-all resize-none bg-white text-gray-900 placeholder:text-gray-400"
                placeholder="Describe tu situación y necesidades específicas..."
                required
              />
            </div>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#1A1A1A] hover:bg-[#2A2A2A] text-white font-sans font-semibold py-6 rounded-lg transition-all duration-300 hover:shadow-lg disabled:opacity-50"
            >
              {isSubmitting ? (
                'Enviando...'
              ) : (
                <>
                  Enviar Consulta
                  <Send className="ml-2 w-5 h-5" />
                </>
              )}
            </Button>
          </div>

          <p className="mt-6 text-center text-sm text-gray-500 font-sans">
            Todas las consultas son tratadas con estricta confidencialidad profesional
          </p>
        </motion.form>
      </div>
    </section>
  );
};

export default ContactForm;