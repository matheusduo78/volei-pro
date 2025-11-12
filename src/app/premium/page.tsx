import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Crown, Check, Zap, TrendingUp, Target, Award } from 'lucide-react';

export default function PremiumPage() {
  const benefits = [
    {
      icon: Target,
      title: 'Treinos Exclusivos',
      description: 'Acesso a treinos avançados desenvolvidos por profissionais'
    },
    {
      icon: TrendingUp,
      title: 'Análise de Progresso',
      description: 'Acompanhamento detalhado da sua evolução com gráficos e estatísticas'
    },
    {
      icon: Zap,
      title: 'Dicas Personalizadas',
      description: 'Conteúdo adaptado ao seu nível e objetivos específicos'
    },
    {
      icon: Award,
      title: 'Certificados',
      description: 'Conquiste certificados ao completar programas de treinamento'
    }
  ];

  const plans = [
    {
      name: 'Mensal',
      price: 'R$ 29,90',
      period: '/mês',
      description: 'Perfeito para começar',
      features: [
        'Todos os treinos premium',
        'Todas as dicas exclusivas',
        'Análise de progresso',
        'Suporte prioritário',
        'Cancele quando quiser'
      ]
    },
    {
      name: 'Anual',
      price: 'R$ 19,90',
      period: '/mês',
      originalPrice: 'R$ 29,90',
      description: 'Melhor custo-benefício',
      badge: 'Economize 33%',
      features: [
        'Todos os treinos premium',
        'Todas as dicas exclusivas',
        'Análise de progresso',
        'Suporte prioritário',
        '2 meses grátis',
        'Certificados exclusivos'
      ],
      highlighted: true
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900">
      {/* Hero Section */}
      <section className="pt-20 pb-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-red-600 text-white px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Crown className="w-4 h-4" />
            <span>Vôlei Pro Premium</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
            Leve seu jogo ao<br />próximo nível
          </h1>
          
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
            Desbloqueie todo o potencial da plataforma com treinos exclusivos, análises detalhadas e conteúdo personalizado
          </p>
        </div>
      </section>

      {/* Benefícios */}
      <section className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">
            O que você ganha com o Premium
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <Card key={index} className="text-center hover:shadow-xl transition-all border-2 hover:border-orange-500">
                  <CardHeader>
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <CardTitle className="text-lg">{benefit.title}</CardTitle>
                    <CardDescription>{benefit.description}</CardDescription>
                  </CardHeader>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Planos */}
      <section className="py-12 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">
            Escolha seu plano
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {plans.map((plan, index) => (
              <Card 
                key={index} 
                className={`relative overflow-hidden ${
                  plan.highlighted 
                    ? 'border-4 border-orange-500 shadow-2xl scale-105' 
                    : 'border-2 hover:border-orange-500'
                }`}
              >
                {plan.badge && (
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-gradient-to-r from-orange-500 to-red-600 text-white border-0">
                      {plan.badge}
                    </Badge>
                  </div>
                )}
                
                <CardHeader className={plan.highlighted ? 'bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-950/20 dark:to-red-950/20' : ''}>
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  <CardDescription>{plan.description}</CardDescription>
                  <div className="mt-4">
                    {plan.originalPrice && (
                      <span className="text-sm text-gray-500 line-through mr-2">
                        {plan.originalPrice}
                      </span>
                    )}
                    <span className="text-4xl font-bold text-orange-600">
                      {plan.price}
                    </span>
                    <span className="text-gray-600 dark:text-gray-400">
                      {plan.period}
                    </span>
                  </div>
                </CardHeader>
                
                <CardContent className="pt-6">
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <Check className="w-5 h-5 text-green-600 shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Button 
                    asChild
                    className={`w-full ${
                      plan.highlighted 
                        ? 'bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700' 
                        : 'bg-gray-900 hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-100 dark:text-gray-900'
                    }`}
                    size="lg"
                  >
                    <Link href="/login">
                      Assinar agora
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 px-4 bg-white/50 dark:bg-gray-950/50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">
            Perguntas Frequentes
          </h2>
          
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Posso cancelar a qualquer momento?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 dark:text-gray-400">
                  Sim! Você pode cancelar sua assinatura a qualquer momento sem custos adicionais. Seu acesso continuará até o fim do período pago.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Qual a diferença entre os planos?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 dark:text-gray-400">
                  Ambos os planos oferecem acesso completo. O plano anual oferece economia de 33% e inclui certificados exclusivos.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Posso mudar de plano depois?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 dark:text-gray-400">
                  Sim! Você pode fazer upgrade ou downgrade do seu plano a qualquer momento através das configurações da sua conta.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
