'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { ReviewForm } from '@/components/public/ReviewForm';
import { ThankYouScreen } from '@/components/public/ThankYouScreen';
import { LoadingSpinner } from '@/components/shared/LoadingSpinner';
import { api } from '@/lib/api';
import type { BusinessPublicInfo, ReviewResponse } from '@/types';
import type { ReviewInput } from '@/lib/validations';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { StarDisplay } from '@/components/public/StarRating';
import { getInitials } from '@/lib/utils';
import { useTranslations } from '@/lib/i18n/context';
import { LanguageSwitcherCompact } from '@/components/LanguageSwitcher';

type PageState = 'loading' | 'form' | 'submitted' | 'error';

export default function ReviewPage() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center"><LoadingSpinner size="lg" /></div>}>
      <ReviewPageContent />
    </Suspense>
  );
}

function ReviewPageContent() {
  const searchParams = useSearchParams();
  const slug = searchParams.get('b');
  const t = useTranslations();

  const [state, setState] = useState<PageState>('loading');
  const [business, setBusiness] = useState<BusinessPublicInfo | null>(null);
  const [reviewResponse, setReviewResponse] = useState<ReviewResponse | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) {
      setError(t.errors.notFound);
      setState('error');
      return;
    }

    async function loadBusiness() {
      const response = await api.getPublicBusiness(slug!);
      if (response.success && response.data) {
        setBusiness(response.data);
        setState('form');
      } else {
        setError(response.error || t.errors.notFound);
        setState('error');
      }
    }

    loadBusiness();
  }, [slug, t.errors.notFound]);

  const handleSubmit = async (data: ReviewInput) => {
    if (!slug) return;

    setIsSubmitting(true);
    setError(null);

    const response = await api.submitReview(slug, {
      customer_name: data.customer_name,
      customer_email: data.customer_email,
      rating: data.rating,
      text: data.text,
      source: 'link',
    });

    if (response.success && response.data) {
      setReviewResponse(response.data);
      setState('submitted');
    } else {
      setError(response.error || t.errors.somethingWrong);
    }

    setIsSubmitting(false);
  };

  if (state === 'loading') {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (state === 'error') {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
        <div className="text-5xl mb-4">😕</div>
        <h1 className="text-xl font-semibold mb-2">{t.errors.notFound}</h1>
        <p className="text-muted-foreground">{error}</p>
      </div>
    );
  }

  if (state === 'submitted' && reviewResponse) {
    return (
      <div className="min-h-screen safe-bottom">
        <ThankYouScreen
          isPositive={reviewResponse.review.is_positive}
          thankYouMessage={reviewResponse.thank_you_message}
          externalLinks={reviewResponse.external_links}
          askForExternal={reviewResponse.ask_external_review}
        />
        <footer className="fixed bottom-4 left-0 right-0 text-center">
          <a
            href="https://pikr.io"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            Powered by Pikr
          </a>
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col safe-bottom">
      {/* Header */}
      <header className="py-6 px-4 text-center border-b">
        <div className="absolute top-4 right-4">
          <LanguageSwitcherCompact />
        </div>
        <div className="flex flex-col items-center gap-3">
          {business?.logo_url ? (
            <Avatar className="h-16 w-16">
              <AvatarImage src={business.logo_url} alt={business.name} />
              <AvatarFallback className="text-xl">
                {getInitials(business.name)}
              </AvatarFallback>
            </Avatar>
          ) : (
            <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center text-2xl">
              {business?.category === 'cafe' && '☕'}
              {business?.category === 'dental' && '🦷'}
              {business?.category === 'beauty' && '💅'}
              {business?.category === 'auto' && '🚗'}
              {business?.category === 'medical' && '🏥'}
              {business?.category === 'fitness' && '💪'}
              {business?.category === 'hotel' && '🏨'}
              {!business?.category || business?.category === 'other' ? '🏢' : ''}
            </div>
          )}
          <h1 className="text-xl font-bold">{business?.name}</h1>
          {business?.stats && business.stats.total_reviews > 0 && (
            <div className="flex items-center gap-2">
              <StarDisplay rating={Math.round(business.stats.average_rating)} />
              <span className="text-sm text-muted-foreground">
                {business.stats.average_rating.toFixed(1)} ({business.stats.total_reviews} {t.businesses.card.reviews})
              </span>
            </div>
          )}
        </div>
      </header>

      {/* Form */}
      <main className="flex-1 px-4 py-6 max-w-lg mx-auto w-full">
        {error && (
          <div className="mb-4 p-3 rounded-lg bg-destructive/10 text-destructive text-sm">
            {error}
          </div>
        )}
        <ReviewForm
          onSubmit={handleSubmit}
          businessName={business?.name || ''}
          isLoading={isSubmitting}
        />
      </main>

      {/* Footer */}
      <footer className="py-4 text-center border-t">
        <a
          href="https://pikr.io"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          Powered by Pikr
        </a>
      </footer>
    </div>
  );
}
