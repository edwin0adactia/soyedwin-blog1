export const subscribeToHostingerReach = async (email) => {
  // Simulate network delay for Hostinger Reach API
  await new Promise(resolve => setTimeout(resolve, 1500));

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email)) {
    throw new Error('Formato de email inválido.');
  }

  // Simulating a successful response from a native Hostinger Reach endpoint
  return {
    success: true,
    message: '¡Gracias por suscribirse!'
  };
};