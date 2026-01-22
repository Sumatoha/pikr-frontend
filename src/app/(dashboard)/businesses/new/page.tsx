'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Header } from '@/components/dashboard/Header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { businessSchema, type BusinessInput } from '@/lib/validations';
import { useBusinessStore } from '@/store/business';
import { slugify } from '@/lib/utils';

const categories = [
  { value: 'cafe', label: 'Cafe & Restaurant' },
  { value: 'dental', label: 'Dental Clinic' },
  { value: 'beauty', label: 'Beauty Salon' },
  { value: 'auto', label: 'Auto Service' },
  { value: 'medical', label: 'Medical Center' },
  { value: 'fitness', label: 'Fitness & Gym' },
  { value: 'hotel', label: 'Hotel & Hostel' },
  { value: 'other', label: 'Other' },
];

export default function NewBusinessPage() {
  const router = useRouter();
  const { createBusiness, isLoading } = useBusinessStore();
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<BusinessInput>({
    resolver: zodResolver(businessSchema),
  });

  const name = watch('name');

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setValue('name', value);
    setValue('slug', slugify(value));
  };

  const onSubmit = async (data: BusinessInput) => {
    setError(null);
    const result = await createBusiness(data);

    if (result.success && result.business) {
      router.push(`/business?id=${result.business.id}`);
    } else {
      setError(result.error || 'Failed to create business');
    }
  };

  return (
    <div>
      <Header title="Add Business" description="Create a new business location" />

      <div className="p-4 lg:p-6 max-w-2xl">
        <Card>
          <CardHeader>
            <CardTitle>Business Details</CardTitle>
            <CardDescription>
              Enter the details of your business. You can customize settings after creation.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {error && (
                <div className="p-3 rounded-lg bg-destructive/10 text-destructive text-sm">
                  {error}
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="name">Business Name *</Label>
                <Input
                  id="name"
                  placeholder="e.g. Coffee Mania"
                  {...register('name')}
                  onChange={handleNameChange}
                />
                {errors.name && (
                  <p className="text-sm text-destructive">{errors.name.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="slug">Short Link *</Label>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">pikr.io/</span>
                  <Input
                    id="slug"
                    placeholder="coffee-mania"
                    {...register('slug')}
                    className="flex-1"
                  />
                </div>
                {errors.slug && (
                  <p className="text-sm text-destructive">{errors.slug.message}</p>
                )}
                <p className="text-xs text-muted-foreground">
                  Only lowercase letters, numbers, and hyphens allowed
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="category">Category *</Label>
                <Select onValueChange={(value) => setValue('category', value as any)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category.value} value={category.value}>
                        {category.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.category && (
                  <p className="text-sm text-destructive">{errors.category.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Tell customers about your business..."
                  {...register('description')}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="city">City</Label>
                  <Input id="city" placeholder="e.g. Almaty" {...register('city')} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="address">Address</Label>
                  <Input
                    id="address"
                    placeholder="e.g. 123 Main St"
                    {...register('address')}
                  />
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => router.back()}
                >
                  Cancel
                </Button>
                <Button type="submit" loading={isLoading}>
                  Create Business
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
