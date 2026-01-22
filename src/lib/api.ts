import type {
  ApiResponse,
  AuthResponse,
  Business,
  BusinessPublicInfo,
  CreateBusinessRequest,
  CreateReviewRequest,
  PublicReview,
  Review,
  ReviewListResponse,
  ReviewResponse,
  User,
  Widget,
} from '@/types';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api/v1';

class ApiClient {
  private getToken(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('access_token');
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const token = this.getToken();
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    // Merge additional headers from options
    if (options.headers) {
      const optHeaders = options.headers as Record<string, string>;
      Object.assign(headers, optHeaders);
    }

    try {
      const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers,
      });

      const data = await response.json();

      if (!response.ok) {
        return {
          success: false,
          error: data.error || 'Something went wrong',
        };
      }

      return data;
    } catch (error) {
      return {
        success: false,
        error: 'Network error. Please try again.',
      };
    }
  }

  // Auth
  async login(email: string, password: string): Promise<ApiResponse<AuthResponse>> {
    return this.request<AuthResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  async register(
    name: string,
    email: string,
    password: string,
    phone?: string
  ): Promise<ApiResponse<AuthResponse>> {
    return this.request<AuthResponse>('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password, phone }),
    });
  }

  async getMe(): Promise<ApiResponse<User>> {
    return this.request<User>('/auth/me');
  }

  async refreshToken(refreshToken: string): Promise<ApiResponse<AuthResponse>> {
    return this.request<AuthResponse>('/auth/refresh', {
      method: 'POST',
      body: JSON.stringify({ refresh_token: refreshToken }),
    });
  }

  // Businesses
  async getBusinesses(): Promise<ApiResponse<Business[]>> {
    return this.request<Business[]>('/businesses');
  }

  async getBusiness(id: string): Promise<ApiResponse<Business>> {
    return this.request<Business>(`/businesses/${id}`);
  }

  async createBusiness(data: CreateBusinessRequest): Promise<ApiResponse<Business>> {
    return this.request<Business>('/businesses', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updateBusiness(
    id: string,
    data: Partial<Business>
  ): Promise<ApiResponse<Business>> {
    return this.request<Business>(`/businesses/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteBusiness(id: string): Promise<ApiResponse<void>> {
    return this.request<void>(`/businesses/${id}`, {
      method: 'DELETE',
    });
  }

  async regenerateQR(id: string): Promise<ApiResponse<{ qr_code_url: string }>> {
    return this.request<{ qr_code_url: string }>(`/businesses/${id}/regenerate-qr`, {
      method: 'POST',
    });
  }

  // Reviews (protected)
  async getReviews(
    businessId: string,
    params?: {
      status?: string;
      page?: number;
      per_page?: number;
    }
  ): Promise<ApiResponse<ReviewListResponse>> {
    const query = new URLSearchParams();
    if (params?.status) query.set('status', params.status);
    if (params?.page) query.set('page', params.page.toString());
    if (params?.per_page) query.set('per_page', params.per_page.toString());

    const queryString = query.toString();
    return this.request<ReviewListResponse>(
      `/businesses/${businessId}/reviews${queryString ? `?${queryString}` : ''}`
    );
  }

  async updateReviewStatus(
    businessId: string,
    reviewId: string,
    status: string
  ): Promise<ApiResponse<Review>> {
    return this.request<Review>(`/businesses/${businessId}/reviews/${reviewId}`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    });
  }

  async replyToReview(
    businessId: string,
    reviewId: string,
    reply: string
  ): Promise<ApiResponse<Review>> {
    return this.request<Review>(`/businesses/${businessId}/reviews/${reviewId}/reply`, {
      method: 'POST',
      body: JSON.stringify({ reply }),
    });
  }

  async deleteReview(businessId: string, reviewId: string): Promise<ApiResponse<void>> {
    return this.request<void>(`/businesses/${businessId}/reviews/${reviewId}`, {
      method: 'DELETE',
    });
  }

  // Widget
  async getWidget(businessId: string): Promise<ApiResponse<Widget>> {
    return this.request<Widget>(`/businesses/${businessId}/widget`);
  }

  async updateWidget(
    businessId: string,
    data: Partial<Widget>
  ): Promise<ApiResponse<Widget>> {
    return this.request<Widget>(`/businesses/${businessId}/widget`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  // Public
  async getPublicBusiness(slug: string): Promise<ApiResponse<BusinessPublicInfo>> {
    return this.request<BusinessPublicInfo>(`/public/${slug}`);
  }

  async submitReview(
    slug: string,
    data: CreateReviewRequest
  ): Promise<ApiResponse<ReviewResponse>> {
    return this.request<ReviewResponse>(`/public/${slug}/reviews`, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async getPublicReviews(
    slug: string,
    limit?: number
  ): Promise<ApiResponse<PublicReview[]>> {
    const query = limit ? `?limit=${limit}` : '';
    return this.request<PublicReview[]>(`/public/${slug}/reviews${query}`);
  }

  async getPublicStats(
    slug: string
  ): Promise<ApiResponse<{ total_reviews: number; average_rating: number }>> {
    return this.request<{ total_reviews: number; average_rating: number }>(
      `/public/${slug}/stats`
    );
  }
}

export const api = new ApiClient();
