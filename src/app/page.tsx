import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Dumbbell, Lightbulb, Crown, TrendingUp } from 'lucide-react';
import { TRAINING_OF_THE_DAY, MOCK_TIPS } from '@/lib/data';

export default function Home() {
  const freeTips = MOCK_TIPS.filter(tip => !tip.isPremium).slice(0, 3);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900">
      {/* Hero Section */}
      <section className="pt-20 md:pt-32 pb-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-orange-100 dark:bg-orange-950 text-orange-700 dark:text-orange-300 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <span>🏐</span>
            <span>Bem-vindo ao Vôlei Pro</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
            Eleve seu jogo ao<br />próximo nível
          </h1>
          
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
            Treinos personalizados, dicas profissionais e acompanhamento de progresso para jogadores de todos os níveis
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white shadow-lg hover:shadow-xl transition-all"
            >
              <Link href="/treinos">
                Começar treino
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-2 border-orange-500 text-orange-600 hover:bg-orange-50 dark:hover:bg-orange-950"
            >
              <Link href="/login">
                Criar conta grátis
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Treino do Dia */}
      <section className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-2 mb-6">
            <Dumbbell className="w-6 h-6 text-orange-600" />
            <h2 className="text-2xl md:text-3xl font-bold">Treino do Dia</h2>
          </div>

          <Card className="overflow-hidden shadow-xl hover:shadow-2xl transition-all border-2 border-orange-100 dark:border-orange-950">
            <CardHeader className="bg-gradient-to-r from-orange-500 to-red-600 text-white">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-2xl mb-2">{TRAINING_OF_THE_DAY.title}</CardTitle>
                  <CardDescription className="text-orange-100">
                    {TRAINING_OF_THE_DAY.description}
                  </CardDescription>
                </div>
                <Badge variant="secondary" className="bg-white/20 text-white border-0">
                  {TRAINING_OF_THE_DAY.level}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  ⏱️ {TRAINING_OF_THE_DAY.duration} minutos
                </span>
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  📋 {TRAINING_OF_THE_DAY.exercises.length} exercícios
                </span>
              </div>
              <Button asChild className="w-full bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700">
                <Link href="/treinos">
                  Iniciar treino
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Seções Rápidas */}
      <section className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">Acesso Rápido</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            <Link href="/treinos">
              <Card className="hover:shadow-xl transition-all cursor-pointer border-2 hover:border-orange-500 h-full">
                <CardHeader>
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center mb-4">
                    <Dumbbell className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle>Treinos</CardTitle>
                  <CardDescription>
                    Programas completos para iniciantes, intermediários e avançados
                  </CardDescription>
                </CardHeader>
              </Card>
            </Link>

            <Link href="/dicas">
              <Card className="hover:shadow-xl transition-all cursor-pointer border-2 hover:border-orange-500 h-full">
                <CardHeader>
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center mb-4">
                    <Lightbulb className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle>Dicas</CardTitle>
                  <CardDescription>
                    Técnicas, táticas e condicionamento físico para melhorar seu jogo
                  </CardDescription>
                </CardHeader>
              </Card>
            </Link>

            <Link href="/premium">
              <Card className="hover:shadow-xl transition-all cursor-pointer border-2 hover:border-orange-500 h-full bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-950/20 dark:to-red-950/20">
                <CardHeader>
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center mb-4">
                    <Crown className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="flex items-center gap-2">
                    Premium
                    <Badge className="bg-gradient-to-r from-orange-500 to-red-600 border-0">
                      Novo
                    </Badge>
                  </CardTitle>
                  <CardDescription>
                    Treinos exclusivos, dicas personalizadas e acompanhamento completo
                  </CardDescription>
                </CardHeader>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      {/* Dicas em Destaque */}
      <section className="py-12 px-4 bg-white/50 dark:bg-gray-950/50">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-2 mb-6">
            <Lightbulb className="w-6 h-6 text-orange-600" />
            <h2 className="text-2xl md:text-3xl font-bold">Dicas em Destaque</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {freeTips.map((tip) => (
              <Card key={tip.id} className="hover:shadow-lg transition-all">
                <CardHeader>
                  <Badge className="w-fit mb-2 bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300">
                    {tip.category}
                  </Badge>
                  <CardTitle className="text-lg">{tip.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-3">
                    {tip.content}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-8">
            <Button asChild variant="outline" size="lg">
              <Link href="/dicas">
                Ver todas as dicas
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Premium */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <Card className="overflow-hidden shadow-2xl border-0 bg-gradient-to-br from-orange-500 to-red-600 text-white">
            <CardContent className="p-8 md:p-12">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-4">
                    <Crown className="w-8 h-8" />
                    <h2 className="text-3xl md:text-4xl font-bold">Vôlei Pro Premium</h2>
                  </div>
                  <p className="text-lg text-orange-100 mb-6">
                    Desbloqueie treinos exclusivos, dicas personalizadas e acompanhamento profissional do seu progresso
                  </p>
                  <ul className="space-y-2 mb-6">
                    <li className="flex items-center gap-2">
                      <TrendingUp className="w-5 h-5" />
                      <span>Treinos avançados exclusivos</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <TrendingUp className="w-5 h-5" />
                      <span>Análise detalhada de progresso</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <TrendingUp className="w-5 h-5" />
                      <span>Dicas personalizadas para seu nível</span>
                    </li>
                  </ul>
                  <Button
                    asChild
                    size="lg"
                    className="bg-white text-orange-600 hover:bg-orange-50"
                  >
                    <Link href="/premium">
                      Assinar Premium
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </Link>
                  </Button>
                </div>
                <div className="text-6xl md:text-8xl">🏐</div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
