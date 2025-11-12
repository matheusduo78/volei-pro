'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { User, Mail, Calendar, Award, TrendingUp, Target, Crown } from 'lucide-react';
import Link from 'next/link';

export default function PerfilPage() {
  // Mock data - em produção viria de um contexto de autenticação
  const user = {
    name: 'Jogador Demo',
    email: 'demo@volei.com',
    level: 'intermediario',
    memberSince: 'Janeiro 2024',
    isPremium: false,
    stats: {
      trainingsCompleted: 12,
      totalMinutes: 360,
      currentStreak: 5
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2 bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
            Meu Perfil
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Gerencie suas informações e acompanhe seu progresso
          </p>
        </div>

        {/* Informações do Usuário */}
        <Card className="mb-6 border-2">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-full flex items-center justify-center">
                  <User className="w-8 h-8 text-white" />
                </div>
                <div>
                  <CardTitle className="text-2xl">{user.name}</CardTitle>
                  <CardDescription className="flex items-center gap-2 mt-1">
                    <Mail className="w-4 h-4" />
                    {user.email}
                  </CardDescription>
                </div>
              </div>
              {user.isPremium ? (
                <Badge className="bg-gradient-to-r from-orange-500 to-red-600 text-white border-0">
                  <Crown className="w-3 h-3 mr-1" />
                  Premium
                </Badge>
              ) : (
                <Badge variant="outline">Gratuito</Badge>
              )}
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>Membro desde {user.memberSince}</span>
              </div>
              <div className="flex items-center gap-2">
                <Target className="w-4 h-4" />
                <span>Nível: {user.level}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Estatísticas */}
        <div className="grid md:grid-cols-3 gap-6 mb-6">
          <Card className="text-center border-2 hover:border-orange-500 transition-all">
            <CardHeader>
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center mx-auto mb-2">
                <Award className="w-6 h-6 text-white" />
              </div>
              <CardTitle className="text-3xl">{user.stats.trainingsCompleted}</CardTitle>
              <CardDescription>Treinos Completos</CardDescription>
            </CardHeader>
          </Card>

          <Card className="text-center border-2 hover:border-orange-500 transition-all">
            <CardHeader>
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center mx-auto mb-2">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <CardTitle className="text-3xl">{user.stats.totalMinutes}</CardTitle>
              <CardDescription>Minutos Treinados</CardDescription>
            </CardHeader>
          </Card>

          <Card className="text-center border-2 hover:border-orange-500 transition-all">
            <CardHeader>
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center mx-auto mb-2">
                <Target className="w-6 h-6 text-white" />
              </div>
              <CardTitle className="text-3xl">{user.stats.currentStreak}</CardTitle>
              <CardDescription>Dias Seguidos</CardDescription>
            </CardHeader>
          </Card>
        </div>

        {/* CTA Premium (se não for premium) */}
        {!user.isPremium && (
          <Card className="border-0 bg-gradient-to-r from-orange-500 to-red-600 text-white mb-6">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div>
                  <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
                    <Crown className="w-6 h-6" />
                    Upgrade para Premium
                  </h3>
                  <p className="text-orange-100">
                    Desbloqueie treinos exclusivos e análises detalhadas do seu progresso
                  </p>
                </div>
                <Button 
                  asChild
                  size="lg"
                  className="bg-white text-orange-600 hover:bg-orange-50 shrink-0"
                >
                  <Link href="/premium">
                    Ver Planos
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Ações */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle>Configurações</CardTitle>
            <CardDescription>Gerencie sua conta e preferências</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="outline" className="w-full justify-start">
              Editar Perfil
            </Button>
            <Button variant="outline" className="w-full justify-start">
              Alterar Senha
            </Button>
            <Button variant="outline" className="w-full justify-start">
              Preferências de Notificação
            </Button>
            {user.isPremium && (
              <Button variant="outline" className="w-full justify-start">
                Gerenciar Assinatura
              </Button>
            )}
            <Button variant="outline" className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950">
              Sair da Conta
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
