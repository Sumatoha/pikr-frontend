export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  created_at: string;
  updated_at: string;
}

export interface Business {
  id: string;
  user_id: string;
  name: string;
  slug: string;
  category: BusinessCategory;
  description?: string;
  address?: string;
  city?: string;
  logo_url?: string;
  qr_code_url?: string;
  settings: BusinessSettings;
  external_links: ExternalLinks;
  stats: BusinessStats;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export type BusinessCategory =
  | 'cafe'
  | 'dental'
  | 'beauty'
  | 'auto'
  | 'medical'
  | 'fitness'
  | 'hotel'
  | 'other';

export interface BusinessSettings {
  positive_threshold: number;
  ask_for_external_review: boolean;
  auto_publish: boolean;
  thank_you_message: string;
}

export interface ExternalLinks {
  two_gis?: string;
  google?: string;
  kaspi?: string;
  instagram?: string;
  yandex?: string;
}

export interface BusinessStats {
  total_reviews: number;
  average_rating: number;
  published_count: number;
}

export interface Review {
  id: string;
  business_id: string;
  customer_name?: string;
  customer_email?: string;
  customer_phone?: string;
  rating: number;
  text: string;
  status: ReviewStatus;
  is_positive: boolean;
  source: ReviewSource;
  owner_reply?: string;
  replied_at?: string;
  created_at: string;
  updated_at: string;
}

export type ReviewStatus = 'pending' | 'published' | 'hidden' | 'archived';
export type ReviewSource = 'qr' | 'link' | 'widget' | 'import';

export interface PublicReview {
  id: string;
  customer_name: string;
  rating: number;
  text: string;
  owner_reply?: string;
  created_at: string;
}

export interface Widget {
  id: string;
  business_id: string;
  type: WidgetType;
  theme: WidgetTheme;
  primary_color: string;
  border_radius: number;
  show_rating: boolean;
  show_date: boolean;
  show_avatar: boolean;
  max_reviews: number;
  embed_code: string;
  created_at: string;
  updated_at: string;
}

export type WidgetType = 'wall' | 'carousel' | 'badge' | 'floating';
export type WidgetTheme = 'light' | 'dark' | 'auto';

export interface BusinessPublicInfo {
  name: string;
  slug: string;
  category: string;
  description?: string;
  logo_url?: string;
  stats: BusinessStats;
}

export interface ReviewResponse {
  review: Review;
  thank_you_message: string;
  external_links?: ExternalLinks;
  ask_external_review: boolean;
}

export interface AuthResponse {
  user: User;
  access_token: string;
  refresh_token: string;
  expires_at: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface ReviewListResponse {
  reviews: Review[];
  total: number;
  page: number;
  per_page: number;
  total_pages: number;
}

export interface CreateReviewRequest {
  customer_name?: string;
  customer_email?: string;
  customer_phone?: string;
  rating: number;
  text: string;
  source?: string;
}

export interface CreateBusinessRequest {
  name: string;
  slug: string;
  category: BusinessCategory;
  description?: string;
  address?: string;
  city?: string;
  external_links?: ExternalLinks;
}
