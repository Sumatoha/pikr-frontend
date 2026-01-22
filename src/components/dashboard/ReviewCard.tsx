'use client';

import { MoreHorizontal, Reply, Eye, EyeOff, Trash2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { StarDisplay } from '@/components/public/StarRating';
import { formatDate, getInitials, getStatusColor, getStatusLabel, truncateText } from '@/lib/utils';
import type { Review } from '@/types';

interface ReviewCardProps {
  review: Review;
  onStatusChange?: (status: string) => void;
  onReply?: () => void;
  onDelete?: () => void;
  showActions?: boolean;
}

export function ReviewCard({
  review,
  onStatusChange,
  onReply,
  onDelete,
  showActions = true,
}: ReviewCardProps) {
  const customerName = review.customer_name || 'Anonymous';

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex gap-4">
          <Avatar>
            <AvatarFallback>{getInitials(customerName)}</AvatarFallback>
          </Avatar>

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-medium">{customerName}</span>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full ${getStatusColor(
                      review.status
                    )}`}
                  >
                    {getStatusLabel(review.status)}
                  </span>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <StarDisplay rating={review.rating} size="sm" />
                  <span className="text-xs text-muted-foreground">
                    {formatDate(review.created_at)}
                  </span>
                </div>
              </div>

              {showActions && (
                <div className="flex gap-1">
                  {review.status === 'pending' && onStatusChange && (
                    <>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onStatusChange('published')}
                        title="Publish"
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onStatusChange('hidden')}
                        title="Hide"
                      >
                        <EyeOff className="h-4 w-4" />
                      </Button>
                    </>
                  )}
                  {review.status === 'published' && onStatusChange && (
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onStatusChange('hidden')}
                      title="Hide"
                    >
                      <EyeOff className="h-4 w-4" />
                    </Button>
                  )}
                  {review.status === 'hidden' && onStatusChange && (
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onStatusChange('published')}
                      title="Publish"
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                  )}
                  {onReply && !review.owner_reply && (
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={onReply}
                      title="Reply"
                    >
                      <Reply className="h-4 w-4" />
                    </Button>
                  )}
                  {onDelete && (
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={onDelete}
                      title="Delete"
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              )}
            </div>

            <p className="mt-2 text-sm">{review.text}</p>

            {review.owner_reply && (
              <div className="mt-3 pl-3 border-l-2 border-primary/30">
                <p className="text-xs font-medium text-primary">Your reply:</p>
                <p className="text-sm text-muted-foreground mt-1">
                  {review.owner_reply}
                </p>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
