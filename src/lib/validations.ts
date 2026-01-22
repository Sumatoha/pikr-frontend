import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

export const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  phone: z.string().optional(),
});

export const reviewSchema = z.object({
  rating: z.number().min(1, 'Please select a rating').max(5),
  text: z
    .string()
    .min(10, 'Review must be at least 10 characters')
    .max(2000, 'Review must be less than 2000 characters'),
  customer_name: z.string().max(100).optional(),
  customer_email: z.string().email().optional().or(z.literal('')),
  customer_phone: z.string().max(20).optional(),
});

export const businessSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100),
  slug: z
    .string()
    .min(3, 'Slug must be at least 3 characters')
    .max(50)
    .regex(
      /^[a-z0-9][a-z0-9-]*[a-z0-9]$/,
      'Slug must contain only lowercase letters, numbers, and hyphens'
    ),
  category: z.enum([
    'cafe',
    'dental',
    'beauty',
    'auto',
    'medical',
    'fitness',
    'hotel',
    'other',
  ]),
  description: z.string().max(1000).optional(),
  address: z.string().max(200).optional(),
  city: z.string().max(100).optional(),
});

export const businessSettingsSchema = z.object({
  positive_threshold: z.number().min(1).max(5),
  ask_for_external_review: z.boolean(),
  auto_publish: z.boolean(),
  thank_you_message: z.string().max(500),
});

export const externalLinksSchema = z.object({
  two_gis: z.string().url().optional().or(z.literal('')),
  google: z.string().url().optional().or(z.literal('')),
  kaspi: z.string().url().optional().or(z.literal('')),
  instagram: z.string().url().optional().or(z.literal('')),
  yandex: z.string().url().optional().or(z.literal('')),
});

export const replySchema = z.object({
  reply: z.string().min(1, 'Reply cannot be empty').max(1000),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type ReviewInput = z.infer<typeof reviewSchema>;
export type BusinessInput = z.infer<typeof businessSchema>;
export type BusinessSettingsInput = z.infer<typeof businessSettingsSchema>;
export type ExternalLinksInput = z.infer<typeof externalLinksSchema>;
export type ReplyInput = z.infer<typeof replySchema>;
