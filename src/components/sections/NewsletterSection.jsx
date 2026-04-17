import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
const NewsletterSection = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle, loading, success, error
  const {
    toast
  } = useToast();
  const validateEmail = email => {
    return String(email).toLowerCase().match(/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/);
  };
  const handleSubmit = async e => {
    e.preventDefault();
    if (!validateEmail(email)) {
      toast({
        title: "Error",
        description: "Por favor ingresa un correo electrónico válido.",
        variant: "destructive"
      });
      return;
    }
    setStatus('loading');

    // Simulating Hostinger Reach API call
    try {
      // In a real implementation, this would be:
      // await fetch('https://api.hostinger.com/reach/subscribe', { method: 'POST', body: JSON.stringify({ email }) });

      await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate network delay

      // Store locally for now since we don't have the real endpoint credentials
      const subscribers = JSON.parse(localStorage.getItem('newsletter_subscribers') || '[]');
      if (!subscribers.includes(email)) {
        subscribers.push(email);
        localStorage.setItem('newsletter_subscribers', JSON.stringify(subscribers));
      }
      setStatus('success');
      toast({
        title: "Suscripción exitosa",
        description: "Bienvenido a la conversación en Blanco y Negro."
      });
      setEmail('');

      // Reset success status after a few seconds so user can see the "Join" button again if needed
      setTimeout(() => setStatus('idle'), 5000);
    } catch (error) {
      setStatus('error');
      toast({
        title: "Error",
        description: "Hubo un problema al suscribirte. Inténtalo de nuevo.",
        variant: "destructive"
      });
    }
  };
  return <section className="py-20 md:py-24 bg-white border-t border-gray-100 px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-12">
          
          <div className="max-w-2xl">
            <motion.h2 initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} className="text-3xl md:text-4xl font-black tracking-tight text-black mb-4">
              Criterio directo en tu bandeja de entrada.
            </motion.h2>
            <motion.p initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            delay: 0.1
          }} className="text-lg text-gray-500 font-light leading-relaxed">Únete a la conversación en Blanco y Negro. Sin spam, solo reflexiones sobre empresa, historia y una perspectiva objetiva para entender mejor el mundo.</motion.p>
          </div>

          <motion.div initial={{
          opacity: 0,
          x: 20
        }} whileInView={{
          opacity: 1,
          x: 0
        }} viewport={{
          once: true
        }} transition={{
          delay: 0.2
        }} className="w-full lg:w-auto min-w-[300px] lg:min-w-[400px]">
            {status === 'success' ? <div className="bg-green-50 border border-green-100 p-6 rounded-lg flex items-center gap-4 text-green-800">
                <div className="bg-green-100 p-2 rounded-full">
                  <Check className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-sm uppercase tracking-wide">Bienvenido</p>
                  <p className="text-sm">Te has suscrito correctamente.</p>
                </div>
              </div> : <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="relative group">
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Tu correo electrónico principal..." className="w-full bg-gray-50 border border-gray-200 text-black px-6 py-4 outline-none focus:border-black focus:ring-1 focus:ring-black transition-all placeholder:text-gray-400" disabled={status === 'loading'} />
                </div>
                <button type="submit" disabled={status === 'loading'} className="bg-black text-white px-8 py-4 font-bold uppercase tracking-widest text-xs hover:bg-gray-800 transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed group">
                  {status === 'loading' ? 'Registrando...' : 'Registrarme'}
                  {!status.includes('loading') && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
                </button>
              </form>}
            <p className="text-xs text-gray-400 mt-4 text-center lg:text-left">
              Respetamos tu privacidad. Cero spam garantizado.
            </p>
          </motion.div>

        </div>
      </div>
    </section>;
};
export default NewsletterSection;