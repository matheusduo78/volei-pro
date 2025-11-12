// Tipos do Vôlei Pro

export type UserLevel = 'iniciante' | 'intermediario' | 'avancado';

export interface User {
  id: string;
  name: string;
  email: string;
  level: UserLevel;
  isPremium: boolean;
  createdAt: Date;
}

export interface Training {
  id: string;
  title: string;
  description: string;
  level: UserLevel;
  duration: number; // em minutos
  exercises: Exercise[];
  isPremium: boolean;
  imageUrl?: string;
}

export interface Exercise {
  id: string;
  name: string;
  description: string;
  sets?: number;
  reps?: number;
  duration?: number; // em segundos
  videoUrl?: string;
}

export interface Tip {
  id: string;
  title: string;
  content: string;
  category: 'tecnica' | 'tatica' | 'condicionamento';
  isPremium: boolean;
  imageUrl?: string;
}

export interface Progress {
  userId: string;
  trainingId: string;
  completedAt: Date;
  rating?: number;
}
