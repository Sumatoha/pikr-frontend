'use client';

import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StarRatingProps {
  rating: number;
  onChange?: (rating: number) => void;
  readonly?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export function StarRating({
  rating,
  onChange,
  readonly = false,
  size = 'lg',
  className,
}: StarRatingProps) {
  const sizes = {
    sm: 'h-4 w-4',
    md: 'h-6 w-6',
    lg: 'h-10 w-10',
    xl: 'h-12 w-12',
  };

  const gaps = {
    sm: 'gap-1',
    md: 'gap-1.5',
    lg: 'gap-2',
    xl: 'gap-3',
  };

  const handleClick = (value: number) => {
    if (!readonly && onChange) {
      onChange(value);
    }
  };

  return (
    <div className={cn('flex', gaps[size], className)}>
      {[1, 2, 3, 4, 5].map((value) => (
        <button
          key={value}
          type="button"
          onClick={() => handleClick(value)}
          disabled={readonly}
          className={cn(
            'transition-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-sm',
            !readonly && 'hover:scale-110 active:scale-95 cursor-pointer',
            readonly && 'cursor-default'
          )}
          aria-label={`Rate ${value} star${value !== 1 ? 's' : ''}`}
        >
          <Star
            className={cn(
              sizes[size],
              'transition-colors',
              value <= rating
                ? 'fill-star-filled text-star-filled'
                : 'fill-star-empty text-star-empty'
            )}
          />
        </button>
      ))}
    </div>
  );
}

interface StarDisplayProps {
  rating: number;
  size?: 'sm' | 'md';
  showValue?: boolean;
  className?: string;
}

export function StarDisplay({
  rating,
  size = 'sm',
  showValue = false,
  className,
}: StarDisplayProps) {
  const sizes = {
    sm: 'h-4 w-4',
    md: 'h-5 w-5',
  };

  return (
    <div className={cn('flex items-center gap-1', className)}>
      <div className="flex">
        {[1, 2, 3, 4, 5].map((value) => (
          <Star
            key={value}
            className={cn(
              sizes[size],
              value <= rating
                ? 'fill-star-filled text-star-filled'
                : 'fill-star-empty text-star-empty'
            )}
          />
        ))}
      </div>
      {showValue && (
        <span className="text-sm font-medium text-muted-foreground ml-1">
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  );
}
