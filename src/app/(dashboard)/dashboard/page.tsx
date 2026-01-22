'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Star, MessageSquare, TrendingUp, Eye, Plus, ArrowRight } from 'lucide-react';
import { Header } from '@/components/dashboard/Header';
import { StatsCard } from '@/components/dashboard/StatsCard';
import { ReviewCard } from '@/components/dashboard/ReviewCard';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { EmptyState } from '@/components/shared/EmptyState';
import { Skeleton } from '@/components/ui/skeleton';
import { useAuthStore } from '@/store/auth';
import { useBusinessStore } from '@/store/business';
import { api } from '@/lib/api';
import type { Review } from '@/types';

export default function DashboardPage() {
  const { user } = useAuthStore();
  const { businesses, isLoading: businessesLoading } = useBusinessStore();
  const [recentReviews, setRecentReviews] = useState<Review[]>([]);
  const [isLoadingReviews, setIsLoadingReviews] = useState(true);

  // Calculate aggregated stats
  const totalReviews = businesses.reduce(
    (sum, b) => sum + (b.stats?.total_reviews || 0),
    0
  );
  const avgRating =
    businesses.length > 0
      ? businesses.reduce((sum, b) => sum + (b.stats?.average_rating || 0), 0) /
        businesses.filter((b) => b.stats?.average_rating > 0).length || 0
      : 0;
  const publishedCount = businesses.reduce(
    (sum, b) => sum + (b.stats?.published_count || 0),
    0
  );

  useEffect(() => {
    async function loadRecentReviews() {
      if (businesses.length === 0) {
        setIsLoadingReviews(false);
        return;
      }

      // Load reviews from first business (simplified)
      const firstBusiness = businesses[0];
      const response = await api.getReviews(firstBusiness.id, { per_page: 5 });
      if (response.success && response.data) {
        setRecentReviews(response.data.reviews);
      }
      setIsLoadingReviews(false);
    }

    if (!businessesLoading) {
      loadRecentReviews();
    }
  }, [businesses, businessesLoading]);

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  if (businessesLoading) {
    return (
      <div>
        <Header title="Dashboard" />
        <div className="p-4 lg:p-6 space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[...Array(4)].map((_, i) => (
              <Skeleton key={i} className="h-32" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (businesses.length === 0) {
    return (
      <div>
        <Header title="Dashboard" />
        <div className="p-4 lg:p-6">
          <EmptyState
            icon={Plus}
            title="No businesses yet"
            description="Create your first business to start collecting reviews"
            action={{
              label: 'Add Business',
              onClick: () => (window.location.href = '/businesses/new'),
            }}
          />
        </div>
      </div>
    );
  }

  return (
    <div>
      <Header
        title={`${greeting()}, ${user?.name?.split(' ')[0]}!`}
        description="Here's what's happening with your businesses"
      />

      <div className="p-4 lg:p-6 space-y-6">
        {/* Stats Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatsCard
            title="Average Rating"
            value={avgRating.toFixed(1)}
            icon={Star}
            change="+0.2 this month"
            changeType="positive"
          />
          <StatsCard
            title="Total Reviews"
            value={totalReviews}
            icon={MessageSquare}
            change={`+${Math.floor(totalReviews * 0.1)} this month`}
            changeType="positive"
          />
          <StatsCard
            title="Published"
            value={publishedCount}
            icon={Eye}
          />
          <StatsCard
            title="Businesses"
            value={businesses.length}
            icon={TrendingUp}
          />
        </div>

        {/* Recent Reviews */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Reviews</CardTitle>
            {businesses.length > 0 && (
              <Link href={`/business?id=${businesses[0].id}&tab=reviews`}>
                <Button variant="ghost" size="sm">
                  View all
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            )}
          </CardHeader>
          <CardContent>
            {isLoadingReviews ? (
              <div className="space-y-4">
                {[...Array(3)].map((_, i) => (
                  <Skeleton key={i} className="h-24" />
                ))}
              </div>
            ) : recentReviews.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">
                No reviews yet. Share your QR code to get started!
              </p>
            ) : (
              <div className="space-y-4">
                {recentReviews.map((review) => (
                  <ReviewCard key={review.id} review={review} showActions={false} />
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {businesses.slice(0, 3).map((business) => (
            <Card key={business.id}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold truncate">{business.name}</h3>
                  <span className="text-sm text-muted-foreground">
                    {business.stats?.average_rating?.toFixed(1) || '-'} ⭐
                  </span>
                </div>
                <div className="flex gap-2">
                  <Link href={`/business?id=${business.id}&tab=qr`} className="flex-1">
                    <Button variant="outline" size="sm" className="w-full">
                      QR Code
                    </Button>
                  </Link>
                  <Link href={`/business?id=${business.id}&tab=reviews`} className="flex-1">
                    <Button variant="outline" size="sm" className="w-full">
                      Reviews
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
