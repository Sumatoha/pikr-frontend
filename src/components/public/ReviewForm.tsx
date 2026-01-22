'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { StarRating } from './StarRating';
import { reviewSchema, type ReviewInput } from '@/lib/validations';
import { useTranslations } from '@/lib/i18n/context';

interface ReviewFormProps {
  onSubmit: (data: ReviewInput) => Promise<void>;
  businessName: string;
  isLoading?: boolean;
}

export function ReviewForm({ onSubmit, businessName, isLoading }: ReviewFormProps) {
  const [rating, setRating] = useState(0);
  const t = useTranslations();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<ReviewInput>({
    resolver: zodResolver(reviewSchema),
    defaultValues: {
      rating: 0,
      text: '',
      customer_name: '',
      customer_email: '',
    },
  });

  const handleRatingChange = (value: number) => {
    setRating(value);
    setValue('rating', value);
  };

  const handleFormSubmit = async (data: ReviewInput) => {
    await onSubmit(data);
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
      {/* Rating */}
      <div className="text-center space-y-4">
        <h2 className="text-xl font-semibold text-foreground">
          {t.review.rating}
        </h2>
        <div className="flex justify-center">
          <StarRating
            rating={rating}
            onChange={handleRatingChange}
            size="xl"
          />
        </div>
        {errors.rating && (
          <p className="text-sm text-destructive">{t.review.ratingRequired}</p>
        )}
      </div>

      {/* Review Text */}
      <div className="space-y-2">
        <Textarea
          placeholder={t.review.commentPlaceholder}
          className="min-h-[140px] text-base"
          {...register('text')}
        />
        {errors.text && (
          <p className="text-sm text-destructive">{t.review.commentRequired}</p>
        )}
      </div>

      {/* Optional Name */}
      <div className="space-y-2">
        <Label htmlFor="customer_name" className="text-muted-foreground">
          {t.review.name}
        </Label>
        <Input
          id="customer_name"
          placeholder={t.review.namePlaceholder}
          {...register('customer_name')}
        />
      </div>

      {/* Honeypot field - hidden from users */}
      <input
        type="text"
        name="website"
        style={{ display: 'none' }}
        tabIndex={-1}
        autoComplete="off"
      />

      {/* Submit Button */}
      <Button
        type="submit"
        size="xl"
        className="w-full"
        loading={isLoading}
        disabled={rating === 0}
      >
        {isLoading ? t.review.submitting : t.review.submit}
      </Button>
    </form>
  );
}
