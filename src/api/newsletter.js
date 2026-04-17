/**
 * Mock API for Newsletter Subscription
 * 
 * NOTE: Currently uses localStorage to simulate backend behavior.
 */

// Simple in-memory rate limiting simulation for the frontend
const rateLimitStore = new Map();

export const subscribeToNewsletter = async (email) => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1500));

  // Basic email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email)) {
    throw new Error('Formato de email inválido.');
  }

  // Rate limiting check (simulated based on a dummy IP or general frontend limit)
  const now = Date.now();
  const limitKey = 'frontend_user';
  const userLimits = rateLimitStore.get(limitKey) || { count: 0, firstAttempt: now };
  
  if (now - userLimits.firstAttempt > 3600000) {
    // Reset after 1 hour
    userLimits.count = 0;
    userLimits.firstAttempt = now;
  }

  if (userLimits.count >= 5) {
    throw new Error('Demasiados intentos. Por favor, intenta de nuevo más tarde.');
  }

  userLimits.count += 1;
  rateLimitStore.set(limitKey, userLimits);

  // LocalStorage mock implementation
  const subscribersStr = localStorage.getItem('subscribers');
  const subscribers = subscribersStr ? JSON.parse(subscribersStr) : [];

  const existingSubscriber = subscribers.find(sub => sub.email === email);
  if (existingSubscriber) {
    throw new Error('Este email ya está suscrito.');
  }

  // Simulate successful insertion and "Hostinger Reach API" sync
  const newSubscriber = {
    id: crypto.randomUUID(),
    email,
    created_at: new Date().toISOString(),
    status: 'subscribed', // Simulating successful sync
    hostinger_reach_id: 'mock_reach_id_' + Math.floor(Math.random() * 10000)
  };

  subscribers.push(newSubscriber);
  localStorage.setItem('subscribers', JSON.stringify(subscribers));

  return { success: true, message: '¡Gracias! Revisa tu email para confirmar la suscripción.' };
};