'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { registerSchema, type RegisterInput } from '@/lib/validations';
import { useAuthStore } from '@/store/auth';
import { useTranslations } from '@/lib/i18n/context';

export default function RegisterPage() {
  const router = useRouter();
  const { register: registerUser, isLoading } = useAuthStore();
  const [error, setError] = useState<string | null>(null);
  const t = useTranslations();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterInput) => {
    setError(null);
    const result = await registerUser(data.name, data.email, data.password, data.phone);

    if (result.success) {
      router.push('/dashboard');
    } else {
      setError(result.error || t.errors.somethingWrong);
    }
  };

  return (
    <Card>
      <CardHeader className="text-center">
        <CardTitle className="text-2xl">{t.auth.register.title}</CardTitle>
        <CardDescription>
          {t.auth.register.subtitle}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {error && (
            <div className="p-3 rounded-lg bg-destructive/10 text-destructive text-sm">
              {error}
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="name">{t.auth.register.name}</Label>
            <Input
              id="name"
              placeholder={t.auth.register.namePlaceholder}
              {...register('name')}
            />
            {errors.name && (
              <p className="text-sm text-destructive">{errors.name.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">{t.auth.register.email}</Label>
            <Input
              id="email"
              type="email"
              placeholder={t.auth.register.emailPlaceholder}
              {...register('email')}
            />
            {errors.email && (
              <p className="text-sm text-destructive">{errors.email.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">{t.auth.register.phone}</Label>
            <Input
              id="phone"
              type="tel"
              placeholder={t.auth.register.phonePlaceholder}
              {...register('phone')}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">{t.auth.register.password}</Label>
            <Input
              id="password"
              type="password"
              placeholder={t.auth.register.passwordPlaceholder}
              {...register('password')}
            />
            {errors.password && (
              <p className="text-sm text-destructive">{errors.password.message}</p>
            )}
          </div>

          <Button type="submit" className="w-full" size="lg" loading={isLoading}>
            {t.auth.register.submit}
          </Button>
        </form>

        <p className="mt-4 text-center text-xs text-muted-foreground">
          {t.auth.register.terms}{' '}
          <Link href="/terms" className="underline hover:text-foreground">
            {t.auth.register.termsLink}
          </Link>{' '}
          {t.auth.register.and}{' '}
          <Link href="/privacy" className="underline hover:text-foreground">
            {t.auth.register.privacyLink}
          </Link>
        </p>

        <div className="mt-6 text-center text-sm">
          {t.auth.register.hasAccount}{' '}
          <Link href="/login" className="text-primary hover:underline font-medium">
            {t.auth.register.login}
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
