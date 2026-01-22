'use client';

import Link from 'next/link';
import { Plus, Star, MessageSquare } from 'lucide-react';
import { Header } from '@/components/dashboard/Header';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { EmptyState } from '@/components/shared/EmptyState';
import { Skeleton } from '@/components/ui/skeleton';
import { useBusinessStore } from '@/store/business';
import { getInitials, getCategoryLabel } from '@/lib/utils';

export default function BusinessesPage() {
  const { businesses, isLoading } = useBusinessStore();

  if (isLoading) {
    return (
      <div>
        <Header title="Businesses" />
        <div className="p-4 lg:p-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[...Array(3)].map((_, i) => (
              <Skeleton key={i} className="h-48" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Header
        title="Businesses"
        description="Manage your business locations"
        action={
          <Link href="/businesses/new">
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Business
            </Button>
          </Link>
        }
      />

      <div className="p-4 lg:p-6">
        {businesses.length === 0 ? (
          <EmptyState
            icon={Plus}
            title="No businesses yet"
            description="Create your first business to start collecting reviews"
            action={{
              label: 'Add Business',
              onClick: () => (window.location.href = '/businesses/new'),
            }}
          />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {businesses.map((business) => (
              <Link
                key={business.id}
                href={`/business?id=${business.id}`}
              >
                <Card className="hover:border-primary/50 transition-colors cursor-pointer">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <Avatar className="h-12 w-12">
                        {business.logo_url && (
                          <AvatarImage src={business.logo_url} alt={business.name} />
                        )}
                        <AvatarFallback className="text-lg">
                          {getInitials(business.name)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold truncate">{business.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          {getCategoryLabel(business.category)}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t flex items-center justify-between text-sm">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 text-star-filled" />
                          <span>
                            {business.stats?.average_rating?.toFixed(1) || '-'}
                          </span>
                        </div>
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <MessageSquare className="h-4 w-4" />
                          <span>{business.stats?.total_reviews || 0}</span>
                        </div>
                      </div>
                      <span
                        className={`text-xs px-2 py-1 rounded-full ${
                          business.is_active
                            ? 'bg-green-100 text-green-800'
                            : 'bg-gray-100 text-gray-800'
                        }`}
                      >
                        {business.is_active ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
