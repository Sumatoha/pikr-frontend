'use client';

import Link from 'next/link';
import {
  QrCode,
  Star,
  Bell,
  BarChart3,
  Code,
  ArrowRight,
  Check,
  Zap,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useTranslations } from '@/lib/i18n/context';

export default function HomePage() {
  const t = useTranslations();

  return (
    <>
      {/* Hero Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              {t.landing.hero.title.split(' ').slice(0, -1).join(' ')}{' '}
              <span className="text-primary">{t.landing.hero.title.split(' ').slice(-1)}</span>
            </h1>
            <p className="mt-6 text-xl text-muted-foreground">
              {t.landing.hero.subtitle}
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/register">
                <Button size="xl" className="w-full sm:w-auto">
                  {t.landing.hero.cta}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/about">
                <Button variant="outline" size="xl" className="w-full sm:w-auto">
                  {t.landing.hero.secondaryCta}
                </Button>
              </Link>
            </div>
            <div className="mt-8 flex items-center justify-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Check className="h-4 w-4 text-green-500" />
                14 дней бесплатно
              </div>
              <div className="flex items-center gap-2">
                <Check className="h-4 w-4 text-green-500" />
                Без карты
              </div>
              <div className="flex items-center gap-2">
                <Check className="h-4 w-4 text-green-500" />
                Отмена в любое время
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Как это работает
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <span className="text-2xl font-bold text-primary">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Создайте QR-код</h3>
              <p className="text-muted-foreground">
                Получите уникальный QR-код за 2 минуты. Распечатайте и разместите.
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <span className="text-2xl font-bold text-primary">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Клиент сканирует</h3>
              <p className="text-muted-foreground">
                Клиент сканирует и оставляет отзыв за 30 секунд. Без приложения.
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <span className="text-2xl font-bold text-primary">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Отзывы растут</h3>
              <p className="text-muted-foreground">
                Довольные клиенты перенаправляются на Google/2GIS. Рейтинг растёт.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4">
            {t.landing.features.title}
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            {t.landing.features.subtitle}
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <FeatureCard
              icon={QrCode}
              title={t.landing.features.qr.title}
              description={t.landing.features.qr.description}
            />
            <FeatureCard
              icon={Star}
              title="Стена отзывов"
              description="Красивая публичная страница с лучшими отзывами. Идеально для вашего сайта."
            />
            <FeatureCard
              icon={Bell}
              title="Мгновенные уведомления"
              description="Получайте уведомления сразу при получении нового отзыва через Telegram или email."
            />
            <FeatureCard
              icon={Zap}
              title="Умная маршрутизация"
              description="Положительные отзывы идут на Google/2GIS. Негативные — приватно к вам."
            />
            <FeatureCard
              icon={BarChart3}
              title={t.landing.features.analytics.title}
              description={t.landing.features.analytics.description}
            />
            <FeatureCard
              icon={Code}
              title={t.landing.features.widget.title}
              description={t.landing.features.widget.description}
            />
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4">
            {t.landing.pricing.title}
          </h2>
          <p className="text-center text-muted-foreground mb-12">
            {t.landing.pricing.subtitle}
          </p>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <PricingCard
              name={t.landing.pricing.free.name}
              price={t.landing.pricing.free.price}
              description="Для начала работы"
              features={t.landing.pricing.free.features}
              cta={t.landing.pricing.free.cta}
            />
            <PricingCard
              name={t.landing.pricing.pro.name}
              price={t.landing.pricing.pro.price}
              period={t.landing.pricing.pro.period}
              description="Для растущего бизнеса"
              features={t.landing.pricing.pro.features}
              cta={t.landing.pricing.pro.cta}
              highlighted
              popular={t.landing.pricing.pro.popular}
            />
            <PricingCard
              name={t.landing.pricing.enterprise.name}
              price={t.landing.pricing.enterprise.price}
              description="Для сетей и агентств"
              features={t.landing.pricing.enterprise.features}
              cta={t.landing.pricing.enterprise.cta}
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">
              {t.landing.cta.title}
            </h2>
            <p className="text-muted-foreground mb-8">
              {t.landing.cta.subtitle}
            </p>
            <Link href="/register">
              <Button size="xl">
                {t.landing.cta.button}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function FeatureCard({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
}) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
          <Icon className="h-6 w-6 text-primary" />
        </div>
        <h3 className="font-semibold mb-2">{title}</h3>
        <p className="text-sm text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}

function PricingCard({
  name,
  price,
  period,
  description,
  features,
  highlighted,
  popular,
  cta,
}: {
  name: string;
  price: string;
  period?: string;
  description: string;
  features: readonly string[];
  highlighted?: boolean;
  popular?: string;
  cta: string;
}) {
  return (
    <Card className={highlighted ? 'border-primary shadow-lg' : ''}>
      <CardContent className="p-6">
        {highlighted && popular && (
          <div className="text-xs font-medium text-primary mb-2">{popular}</div>
        )}
        <h3 className="text-xl font-bold">{name}</h3>
        <div className="mt-2">
          <span className="text-3xl font-bold">{price}</span>
          {period && <span className="text-muted-foreground">{period}</span>}
        </div>
        <p className="text-sm text-muted-foreground mt-1">{description}</p>
        <ul className="mt-6 space-y-3">
          {features.map((feature) => (
            <li key={feature} className="flex items-center gap-2 text-sm">
              <Check className="h-4 w-4 text-green-500 flex-shrink-0" />
              {feature}
            </li>
          ))}
        </ul>
        <Link href="/register" className="block mt-6">
          <Button
            className="w-full"
            variant={highlighted ? 'default' : 'outline'}
          >
            {cta}
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}
