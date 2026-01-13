export type Advisor = {
  id: string;
  name: string;
  avatarUrl: string;
  team: string;
};

export type Message = {
  id: string;
  sender: 'advisor' | 'client';
  text: string;
  timestamp: string;
};

export type Conversation = {
  id: string;
  advisorId: string;
  client: {
    name: string;
    avatarUrl: string;
  };
  status: 'activa' | 'ganada' | 'perdida';
  messages: Message[];
  lastMessage: string;
  lastMessageTime: string;
};

export type PerformanceMetric = {
  advisorId: string;
  advisorName: string;
  advisorAvatar: string;
  leader: string;
  sales: number;
  conversionRate: number;
  avgResponseTime: string; // e.g., "5min"
  activeConversations: number;
};
