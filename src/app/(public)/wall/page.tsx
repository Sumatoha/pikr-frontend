'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { StarDisplay } from '@/components/public/StarRating';
import { LoadingSpinner } from '@/components/shared/LoadingSpinner';
import { api } from '@/lib/api';
import { formatDate, getInitials } from '@/lib/utils';
import type { BusinessPublicInfo, PublicReview } from '@/types';

export default function WallOfLovePage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><LoadingSpinner size="lg" /></div>}>
      <WallOfLoveContent />
    </Suspense>
  );
}

function WallOfLoveContent() {
  const searchParams = useSearchParams();
  const slug = searchParams.get('b');

  const [business, setBusiness] = useState<BusinessPublicInfo | null>(null);
  const [reviews, setReviews] = useState<PublicReview[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) {
      setError('Business not found');
      setIsLoading(false);
      return;
    }

    async function load() {
      const [businessRes, reviewsRes] = await Promise.all([
        api.getPublicBusiness(slug!),
        api.getPublicReviews(slug!, 50),
      ]);

      if (businessRes.success && businessRes.data) {
        setBusiness(businessRes.data);
      } else {
        setError('Business not found');
      }

      if (reviewsRes.success && reviewsRes.data) {
        setReviews(reviewsRes.data);
      }

      setIsLoading(false);
    }

    load();
  }, [slug]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error || !business) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
        <div className="text-5xl mb-4">😕</div>
        <h1 className="text-xl font-semibold mb-2">Page not found</h1>
        <p className="text-muted-foreground">{error || 'Business not found'}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      {/* Header */}
      <header className="py-8 px-4 text-center">
        <div className="max-w-2xl mx-auto">
          {business.logo_url ? (
            <Avatar className="h-20 w-20 mx-auto mb-4">
              <AvatarFallback className="text-2xl">
                {getInitials(business.name)}
              </AvatarFallback>
            </Avatar>
          ) : (
            <div className="h-20 w-20 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center text-3xl">
              ⭐
            </div>
          )}
          <h1 className="text-2xl md:text-3xl font-bold">{business.name}</h1>
          <div className="flex items-center justify-center gap-2 mt-2">
            <StarDisplay rating={Math.round(business.stats.average_rating)} />
            <span className="text-muted-foreground">
              {business.stats.average_rating.toFixed(1)} out of 5
            </span>
            <span className="text-muted-foreground">•</span>
            <span className="text-muted-foreground">
              {business.stats.total_reviews} reviews
            </span>
          </div>
        </div>
      </header>

      {/* Reviews Grid */}
      <main className="container mx-auto px-4 pb-12">
        {reviews.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No reviews yet</p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="py-6 text-center border-t">
        <a
          href="https://pikr.io"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          Powered by Pikr
        </a>
      </footer>
    </div>
  );
}

function ReviewCard({ review }: { review: PublicReview }) {
  return (
    <Card className="h-full">
      <CardContent className="p-6">
        <div className="flex items-start gap-3 mb-3">
          <Avatar>
            <AvatarFallback>{getInitials(review.customer_name)}</AvatarFallback>
          </Avatar>
          <div>
            <p className="font-medium">{review.customer_name}</p>
            <p className="text-xs text-muted-foreground">
              {formatDate(review.created_at)}
            </p>
          </div>
        </div>
        <StarDisplay rating={review.rating} size="sm" className="mb-3" />
        <p className="text-sm leading-relaxed">{review.text}</p>
        {review.owner_reply && (
          <div className="mt-4 pt-4 border-t">
            <p className="text-xs font-medium text-primary mb-1">Response:</p>
            <p className="text-sm text-muted-foreground">{review.owner_reply}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
