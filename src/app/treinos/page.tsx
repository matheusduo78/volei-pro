'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowRight, Clock, Lock, Play } from 'lucide-react';
import { MOCK_TRAININGS } from '@/lib/data';
import type { UserLevel } from '@/lib/types';

export default function TreinosPage() {
  const [selectedLevel, setSelectedLevel] = useState<UserLevel | 'todos'>('todos');
  const [selectedTraining, setSelectedTraining] = useState<number | null>(null);

  const filteredTrainings = selectedLevel === 'todos' 
    ? MOCK_TRAININGS 
    : MOCK_TRAININGS.filter(t => t.level === selectedLevel);

  const getLevelColor = (level: UserLevel) => {
    switch (level) {
      case 'iniciante':
        return 'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300';
      case 'intermediario':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300';
      case 'avancado':
        return 'bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300';
    }
  };

  const handleStartTraining = (trainingId: number) => {
    setSelectedTraining(trainingId);
    // Aqui você pode adicionar lógica para iniciar o treino
    alert('Treino iniciado! 🏐');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2 bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
            Treinos de Vôlei
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Escolha o treino ideal para o seu nível e objetivos
          </p>
        </div>

        {/* Filtros por nível */}
        <Tabs defaultValue="todos" className="mb-8" onValueChange={(value) => setSelectedLevel(value as UserLevel | 'todos')}>
          <TabsList className="grid w-full grid-cols-4 max-w-2xl">
            <TabsTrigger value="todos">Todos</TabsTrigger>
            <TabsTrigger value="iniciante">Iniciante</TabsTrigger>
            <TabsTrigger value="intermediario">Intermediário</TabsTrigger>
            <TabsTrigger value="avancado">Avançado</TabsTrigger>
          </TabsList>

          <TabsContent value={selectedLevel} className="mt-6">
            <div className="grid md:grid-cols-2 gap-6">
              {filteredTrainings.map((training) => (
                <Card 
                  key={training.id} 
                  className={`hover:shadow-xl transition-all border-2 ${
                    training.isPremium 
                      ? 'border-orange-200 dark:border-orange-900 bg-gradient-to-br from-orange-50/50 to-red-50/50 dark:from-orange-950/20 dark:to-red-950/20' 
                      : 'hover:border-orange-500'
                  }`}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <Badge className={getLevelColor(training.level)}>
                        {training.level}
                      </Badge>
                      {training.isPremium && (
                        <Badge className="bg-gradient-to-r from-orange-500 to-red-600 text-white border-0">
                          <Lock className="w-3 h-3 mr-1" />
                          Premium
                        </Badge>
                      )}
                    </div>
                    <CardTitle className="text-xl">{training.title}</CardTitle>
                    <CardDescription>{training.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-4 mb-4 text-sm text-gray-600 dark:text-gray-400">
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{training.duration} min</span>
                      </div>
                      <div>
                        📋 {training.exercises.length} exercícios
                      </div>
                    </div>
                    
                    {training.isPremium ? (
                      <Button 
                        asChild
                        className="w-full bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700"
                      >
                        <Link href="/premium">
                          Desbloquear com Premium
                          <ArrowRight className="ml-2 w-4 h-4" />
                        </Link>
                      </Button>
                    ) : (
                      <Button 
                        onClick={() => handleStartTraining(training.id)}
                        variant="outline"
                        className="w-full border-2 border-orange-500 text-orange-600 hover:bg-orange-50 dark:hover:bg-orange-950"
                      >
                        <Play className="mr-2 w-4 h-4" />
                        Iniciar treino
                      </Button>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* CTA Premium */}
        {filteredTrainings.some(t => t.isPremium) && (
          <Card className="mt-8 border-0 bg-gradient-to-r from-orange-500 to-red-600 text-white">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div>
                  <h3 className="text-xl font-bold mb-2">Quer acesso a todos os treinos?</h3>
                  <p className="text-orange-100">
                    Assine o Premium e desbloqueie treinos exclusivos para avançar mais rápido
                  </p>
                </div>
                <Button 
                  asChild
                  size="lg"
                  className="bg-white text-orange-600 hover:bg-orange-50 shrink-0"
                >
                  <Link href="/premium">
                    Ver Premium
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
