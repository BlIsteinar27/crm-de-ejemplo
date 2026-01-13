import type { Advisor, Conversation, PerformanceMetric } from './types';

export const advisors: Advisor[] = [
  { id: 'adv-1', name: 'Carlos Vega', avatarUrl: 'https://picsum.photos/seed/101/100/100', team: 'Alpha' },
  { id: 'adv-2', name: 'Ana Gómez', avatarUrl: 'https://picsum.photos/seed/102/100/100', team: 'Alpha' },
  { id: 'adv-3', name: 'Pedro Salas', avatarUrl: 'https://picsum.photos/seed/103/100/100', team: 'Bravo' },
  { id: 'adv-4', name: 'Laura Torres', avatarUrl: 'https://picsum.photos/seed/104/100/100', team: 'Bravo' },
];

export const conversations: Conversation[] = [
  {
    id: 'conv-1',
    advisorId: 'adv-1',
    client: { name: 'Luis Torres', avatarUrl: 'https://picsum.photos/seed/201/100/100' },
    status: 'activa',
    lastMessage: 'Perfecto, reviso la cotización y te aviso.',
    lastMessageTime: '10:45 AM',
    messages: [
      { id: 'm1', sender: 'advisor', text: '¡Hola Luis! Te envío la cotización para tu viaje a Europa. ¡Espero que te guste!', timestamp: '10:40 AM' },
      { id: 'm2', sender: 'client', text: 'Perfecto, reviso la cotización y te aviso.', timestamp: '10:45 AM' },
    ],
  },
  {
    id: 'conv-2',
    advisorId: 'adv-1',
    client: { name: 'Sofia Reyes', avatarUrl: 'https://picsum.photos/seed/202/100/100' },
    status: 'ganada',
    lastMessage: '¡Pagado! Muchas gracias por todo.',
    lastMessageTime: 'Ayer',
    messages: [
      { id: 'm3', sender: 'advisor', text: '¡Todo listo para tu aventura en Japón, Sofia!', timestamp: 'Ayer' },
      { id: 'm4', sender: 'client', text: '¡Pagado! Muchas gracias por todo.', timestamp: 'Ayer' },
    ],
  },
  {
    id: 'conv-3',
    advisorId: 'adv-2',
    client: { name: 'Marco Diaz', avatarUrl: 'https://picsum.photos/seed/203/100/100' },
    status: 'perdida',
    lastMessage: 'Lo encontré más barato en otro lado, gracias.',
    lastMessageTime: 'Hace 2 días',
    messages: [
        { id: 'm5', sender: 'advisor', text: 'Hola Marco, ¿pudiste revisar las opciones de crucero?', timestamp: 'Hace 2 días' },
        { id: 'm6', sender: 'client', text: 'Lo encontré más barato en otro lado, gracias.', timestamp: 'Hace 2 días' },
    ],
  },
  {
    id: 'conv-4',
    advisorId: 'adv-2',
    client: { name: 'Elena Peña', avatarUrl: 'https://picsum.photos/seed/204/100/100' },
    status: 'activa',
    lastMessage: '¿Tienes alguna opción con todo incluido?',
    lastMessageTime: '1:15 PM',
    messages: [
        { id: 'm7', sender: 'client', text: 'Hola Ana, me interesa un viaje a la playa.', timestamp: '1:10 PM' },
        { id: 'm8', sender: 'advisor', text: '¡Claro Elena! ¿Qué tal Cancún o Punta Cana?', timestamp: '1:12 PM' },
        { id: 'm9', sender: 'client', text: '¿Tienes alguna opción con todo incluido?', timestamp: '1:15 PM' },
    ],
  },
];

export const performanceMetrics: PerformanceMetric[] = [
    { advisorId: 'adv-1', advisorName: 'Carlos Vega', advisorAvatar: 'https://picsum.photos/seed/101/100/100', leader: 'Juan Pérez', sales: 15, conversionRate: 25, avgResponseTime: '3min', activeConversations: 8 },
    { advisorId: 'adv-2', advisorName: 'Ana Gómez', advisorAvatar: 'https://picsum.photos/seed/102/100/100', leader: 'Juan Pérez', sales: 12, conversionRate: 22, avgResponseTime: '5min', activeConversations: 10 },
    { advisorId: 'adv-3', advisorName: 'Pedro Salas', advisorAvatar: 'https://picsum.photos/seed/103/100/100', leader: 'Maria López', sales: 18, conversionRate: 30, avgResponseTime: '2min', activeConversations: 5 },
    { advisorId: 'adv-4', advisorName: 'Laura Torres', advisorAvatar: 'https://picsum.photos/seed/104/100/100', leader: 'Maria López', sales: 10, conversionRate: 18, avgResponseTime: '7min', activeConversations: 12 },
];
