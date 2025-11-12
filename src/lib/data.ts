// Dados mockados para demonstração

import { Training, Tip } from './types';

export const MOCK_TRAININGS: Training[] = [
  {
    id: '1',
    title: 'Fundamentos do Saque',
    description: 'Aprenda a técnica correta do saque por baixo e por cima',
    level: 'iniciante',
    duration: 30,
    isPremium: false,
    exercises: [
      {
        id: '1-1',
        name: 'Posicionamento',
        description: 'Posição correta dos pés e corpo',
        duration: 300,
      },
      {
        id: '1-2',
        name: 'Movimento do braço',
        description: 'Técnica do movimento do braço no saque',
        sets: 3,
        reps: 10,
      },
    ],
  },
  {
    id: '2',
    title: 'Manchete e Toque',
    description: 'Domine os fundamentos de recepção e levantamento',
    level: 'iniciante',
    duration: 45,
    isPremium: false,
    exercises: [
      {
        id: '2-1',
        name: 'Manchete contra a parede',
        description: 'Pratique a manchete com controle',
        sets: 5,
        reps: 20,
      },
      {
        id: '2-2',
        name: 'Toque em dupla',
        description: 'Exercício de toque com parceiro',
        duration: 600,
      },
    ],
  },
  {
    id: '3',
    title: 'Ataque e Bloqueio',
    description: 'Técnicas intermediárias de ataque e defesa na rede',
    level: 'intermediario',
    duration: 60,
    isPremium: false,
    exercises: [
      {
        id: '3-1',
        name: 'Cortada com passada',
        description: 'Aprenda a sequência de passadas para cortada',
        sets: 4,
        reps: 15,
      },
      {
        id: '3-2',
        name: 'Bloqueio duplo',
        description: 'Coordenação de bloqueio em dupla',
        sets: 3,
        reps: 12,
      },
    ],
  },
  {
    id: '4',
    title: 'Sistemas Táticos 5-1',
    description: 'Entenda e pratique o sistema tático 5-1',
    level: 'avancado',
    duration: 90,
    isPremium: true,
    exercises: [
      {
        id: '4-1',
        name: 'Rotação e posicionamento',
        description: 'Prática de rotações no sistema 5-1',
        duration: 1200,
      },
      {
        id: '4-2',
        name: 'Jogadas ensaiadas',
        description: 'Execução de jogadas táticas',
        sets: 5,
        reps: 8,
      },
    ],
  },
];

export const MOCK_TIPS: Tip[] = [
  {
    id: '1',
    title: 'Postura correta na manchete',
    content: 'Mantenha os joelhos flexionados, braços estendidos e paralelos. O contato com a bola deve ser feito na parte interna dos antebraços.',
    category: 'Técnica',
    isPremium: false,
  },
  {
    id: '2',
    title: 'Leitura do levantador adversário',
    content: 'Observe a posição do corpo e mãos do levantador para antecipar a direção do ataque.',
    category: 'Tática',
    isPremium: false,
  },
  {
    id: '3',
    title: 'Treino de explosão para salto',
    content: 'Exercícios pliométricos como box jumps e agachamentos com salto melhoram significativamente a altura do seu ataque.',
    category: 'Condicionamento',
    isPremium: false,
  },
  {
    id: '4',
    title: 'Variação de saque',
    content: 'Alterne entre saques potentes e saques colocados para dificultar a leitura do adversário.',
    category: 'Tática',
    isPremium: true,
  },
  {
    id: '5',
    title: 'Técnica do toque de costas',
    content: 'Para executar o toque de costas, posicione-se de frente para onde a bola veio e arqueie levemente as costas no momento do contato.',
    category: 'Técnica',
    isPremium: false,
  },
  {
    id: '6',
    title: 'Defesa em mergulho',
    content: 'O mergulho deve ser usado apenas quando não é possível alcançar a bola de outra forma. Proteja o rosto e role lateralmente após o contato.',
    category: 'Técnica',
    isPremium: true,
  },
  {
    id: '7',
    title: 'Comunicação em quadra',
    content: 'Sempre comunique suas intenções aos companheiros. Use comandos claros como "minha", "sua" e "fora" para evitar confusões.',
    category: 'Tática',
    isPremium: false,
  },
  {
    id: '8',
    title: 'Aquecimento pré-jogo',
    content: 'Dedique pelo menos 15 minutos ao aquecimento, incluindo corrida leve, alongamento dinâmico e movimentos específicos do vôlei.',
    category: 'Condicionamento',
    isPremium: false,
  },
  {
    id: '9',
    title: 'Fortalecimento de ombros',
    content: 'Exercícios com elásticos e rotação externa são essenciais para prevenir lesões e melhorar a potência do saque e ataque.',
    category: 'Condicionamento',
    isPremium: true,
  },
];

export const TRAINING_OF_THE_DAY = MOCK_TRAININGS[0];
