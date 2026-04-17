import React, { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { subscribeToNewsletter } from '@/api/newsletter';

const NewsletterSubscriptionForm = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!email.trim()) {
      toast({
        title: "Error",
        description: "El campo de email no puede estar vacío.",
        variant: "destructive"
      });
      return;
    }

    if (!validateEmail(email)) {
      toast({
        title: "Error",
        description: "Por favor, ingresa un email válido.",
        variant: "destructive"
      });
      return;
    }

    setIsLoading(true);

    try {
      const response = await subscribeToNewsletter(email);
      toast({
        title: "Suscripción exitosa",
        description: response.message,
      });
      setEmail('');
    } catch (error) {
      toast({
        title: "Error",
        description: error.message || "Hubo un problema. Intenta de nuevo.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto lg:mx-0">
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="tu@email.com"
          disabled={isLoading}
          className="flex-grow px-4 py-3 sm:py-4 bg-gray-50 border border-gray-200 text-black placeholder:text-gray-400 focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-all rounded-none font-sans text-sm sm:text-base"
        />
        <button
          type="submit"
          disabled={isLoading}
          className="px-6 py-3 sm:py-4 bg-black text-white font-bold uppercase tracking-widest text-xs hover:bg-gray-800 transition-all shadow-md hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center min-w-[140px]"
        >
          {isLoading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            "Suscribirse"
          )}
        </button>
      </div>
      <p className="text-xs text-gray-500 mt-3 font-light text-center lg:text-left">
        Criterio independiente directo a tu bandeja. Sin spam.
      </p>
    </form>
  );
};

export default NewsletterSubscriptionForm;