// Frontend/src/components/Chatbot/quickActions.js
// Acciones especiales del chatbot
export const handleQuickAction = (action, navigate, user) => {
  const actions = {
    'Ir a mis citas': () => {
      if (user) {
        navigate(user.role === 'doctor' ? '/doctors/profile/me' : '/users/profile/me');
      }
      return true;
    },
    'Ver mis citas': () => {
      if (user) {
        navigate(user.role === 'doctor' ? '/doctors/profile/me' : '/users/profile/me');
      }
      return true;
    },
    'Ver servicios': () => {
      navigate('/servicios');
      return true;
    },
    'Información de servicios': () => {
      navigate('/servicios');
      return true;
    },
    'Hacer evaluación': () => {
      if (user && user.role === 'paciente') {
        navigate('/psychology/assessments');
      }
      return true;
    },
    'Contacto': () => {
      navigate('/contact');
      return true;
    },
    'Ir a Contacto': () => {
      navigate('/contact');
      return true;
    },
    'Agendar cita': () => {
      navigate('/contact');
      return true;
    },
    'Agendar Cita': () => {
        navigate('/contact');
        return true;
    },
    'Nuestros Servicios': () => {
      navigate('/servicios');
      return true;
    },
    'Ir a Servicios': () => {
        navigate('/servicios');
        return true;
    },
    'Sobre Basileia': () => {
       navigate('/'); 
       return true;
    },
    'Ir a Sobre Nosotros': () => {
        navigate('/'); 
        return true;
     },
    'Dudas Frecuentes': () => {
        navigate('/'); 
        return true;
    },
    'Ver Preguntas Frecuentes': () => {
        navigate('/'); 
        return true;
    },
    'Registrarme': () => {
      navigate('/register');
      return true;
    },
    'Iniciar Sesión': () => {
      navigate('/login');
      return true;
    },
  };

  return actions[action] ? actions[action]() : false;
};
