import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { subscribeToHostingerReach } from '@/api/hostingerReach';

const HostingerReachNewsletter = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle, loading, success, error
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!email.trim()) {
      setStatus('error');
      setErrorMessage('El correo electrónico es requerido.');
      return;
    }

    setStatus('loading');
    setErrorMessage('');

    try {
      const response = await subscribeToHostingerReach(email);
      if (response.success) {
        setStatus('success');
        setEmail('');
      } else {
        setStatus('error');
        setErrorMessage(response.message || 'Hubo un error al procesar tu solicitud.');
      }
    } catch (error) {
      setStatus('error');
      setErrorMessage(error.message || 'Ocurrió un error inesperado.');
    }
  };

  return (
    <section className="py-24 bg-gray-50 flex items-center justify-center font-sans">
      <div className="max-w-2xl w-full px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-white p-10 md:p-14 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] text-center border border-gray-100 relative overflow-hidden"
        >
          {/* Decorative subtle gradient */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gray-200 via-gray-400 to-gray-200"></div>

          <h2 className="text-3xl font-black text-black mb-4 uppercase tracking-tight">
            Únete a la Conversación
          </h2>
          <p className="text-gray-500 mb-10 font-light max-w-md mx-auto">
            Recibe análisis de alto valor sobre gestión de riesgos y estrategia empresarial directamente en tu bandeja de entrada.
          </p>

          <AnimatePresence mode="wait">
            {status === 'success' ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="flex flex-col items-center justify-center py-6"
              >
                <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-8 h-8 text-green-500" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">¡Gracias por suscribirse!</h3>
                <p className="text-gray-500 text-sm">Pronto recibirás nuestras actualizaciones.</p>
                <button
                  onClick={() => setStatus('idle')}
                  className="mt-6 text-sm font-bold text-black uppercase tracking-widest hover:underline underline-offset-4 transition-all"
                >
                  Suscribir otro correo
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="w-full max-w-md mx-auto space-y-4"
              >
                <div className="relative">
                  <label htmlFor="newsletter-email" className="sr-only">Correo electrónico</label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status === 'error') setStatus('idle');
                    }}
                    placeholder="tu@email.com"
                    disabled={status === 'loading'}
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-lg text-black placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all font-sans"
                    aria-invalid={status === 'error'}
                    aria-describedby={status === 'error' ? "email-error" : undefined}
                  />
                </div>

                {status === 'error' && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="flex items-center gap-2 text-red-500 text-sm text-left px-1"
                  >
                    <AlertCircle className="w-4 h-4" />
                    <span id="email-error">{errorMessage}</span>
                  </motion.div>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full px-8 py-4 bg-black text-white font-bold uppercase tracking-widest text-sm rounded-lg hover:bg-gray-800 hover:shadow-lg transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  {status === 'loading' ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    "Suscribirse"
                  )}
                </button>
                <p className="text-xs text-gray-400 font-light mt-4 text-center">
                  Al suscribirte, aceptas nuestra política de privacidad. Cero spam.
                </p>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default HostingerReachNewsletter;