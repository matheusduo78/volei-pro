'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Lightbulb, Lock } from 'lucide-react';
import { MOCK_TIPS } from '@/lib/data';
import type { TipCategory } from '@/lib/types';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function DicasPage() {
  const [selectedCategory, setSelectedCategory] = useState<TipCategory | 'todas'>('todas');

  const filteredTips = selectedCategory === 'todas' 
    ? MOCK_TIPS 
    : MOCK_TIPS.filter(t => t.category === selectedCategory);

  const getCategoryColor = (category: TipCategory) => {
    switch (category) {
      case 'tecnica':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300';
      case 'tatica':
        return 'bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300';
      case 'condicionamento':
        return 'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            <Lightbulb className="w-8 h-8 text-orange-600" />
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
              Dicas de Vôlei
            </h1>
          </div>
          <p className="text-gray-600 dark:text-gray-400">
            Aprimore suas habilidades com dicas profissionais de técnica, tática e condicionamento
          </p>
        </div>

        {/* Filtros por categoria */}
        <Tabs defaultValue="todas" className="mb-8" onValueChange={(value) => setSelectedCategory(value as TipCategory | 'todas')}>
          <TabsList className="grid w-full grid-cols-4 max-w-2xl">
            <TabsTrigger value="todas">Todas</TabsTrigger>
            <TabsTrigger value="tecnica">Técnica</TabsTrigger>
            <TabsTrigger value="tatica">Tática</TabsTrigger>
            <TabsTrigger value="condicionamento">Condicionamento</TabsTrigger>
          </TabsList>

          <TabsContent value={selectedCategory} className="mt-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTips.map((tip) => (
                <Card 
                  key={tip.id} 
                  className={`hover:shadow-xl transition-all border-2 ${
                    tip.isPremium 
                      ? 'border-orange-200 dark:border-orange-900 bg-gradient-to-br from-orange-50/50 to-red-50/50 dark:from-orange-950/20 dark:to-red-950/20' 
                      : 'hover:border-orange-500'
                  }`}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <Badge className={getCategoryColor(tip.category)}>
                        {tip.category}
                      </Badge>
                      {tip.isPremium && (
                        <Badge className="bg-gradient-to-r from-orange-500 to-red-600 text-white border-0">
                          <Lock className="w-3 h-3 mr-1" />
                          Premium
                        </Badge>
                      )}
                    </div>
                    <CardTitle className="text-lg">{tip.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className={tip.isPremium ? 'line-clamp-2' : ''}>
                      {tip.content}
                    </CardDescription>
                    {tip.isPremium && (
                      <Button 
                        asChild
                        size="sm"
                        className="w-full mt-4 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700"
                      >
                        <Link href="/premium">
                          Desbloquear
                        </Link>
                      </Button>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* CTA Premium */}
        {filteredTips.some(t => t.isPremium) && (
          <Card className="mt-8 border-0 bg-gradient-to-r from-orange-500 to-red-600 text-white">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div>
                  <h3 className="text-xl font-bold mb-2">Quer acesso a todas as dicas?</h3>
                  <p className="text-orange-100">
                    Assine o Premium e tenha acesso ilimitado a dicas exclusivas
                  </p>
                </div>
                <Button 
                  asChild
                  size="lg"
                  className="bg-white text-orange-600 hover:bg-orange-50 shrink-0"
                >
                  <Link href="/premium">
                    Ver Premium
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
