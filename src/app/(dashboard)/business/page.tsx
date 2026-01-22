'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Star, MessageSquare, Eye, QrCode, Code, Settings, ArrowRight, Download, Printer, Copy, RefreshCw, Check, ChevronLeft, ChevronRight, LayoutDashboard, ExternalLink } from 'lucide-react';
import { Header } from '@/components/dashboard/Header';
import { StatsCard } from '@/components/dashboard/StatsCard';
import { ReviewCard } from '@/components/dashboard/ReviewCard';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { Skeleton } from '@/components/ui/skeleton';
import { EmptyState } from '@/components/shared/EmptyState';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useBusinessStore } from '@/store/business';
import { api } from '@/lib/api';
import type { Review } from '@/types';

type TabType = 'overview' | 'qr' | 'reviews' | 'settings';

export default function BusinessPage() {
  return (
    <Suspense fallback={<div><Header title="Loading..." /><div className="p-4 lg:p-6"><Skeleton className="h-12 w-64" /></div></div>}>
      <BusinessPageContent />
    </Suspense>
  );
}

function BusinessPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const businessId = searchParams.get('id');
  const tab = (searchParams.get('tab') as TabType) || 'overview';

  const { currentBusiness, fetchBusiness, isLoading } = useBusinessStore();

  useEffect(() => {
    if (businessId) {
      fetchBusiness(businessId);
    }
  }, [businessId, fetchBusiness]);

  if (!businessId) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <p className="text-muted-foreground">Business not found</p>
      </div>
    );
  }

  if (isLoading || !currentBusiness) {
    return (
      <div>
        <Header title="Loading..." />
        <div className="p-4 lg:p-6 space-y-6">
          <Skeleton className="h-12 w-64" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[...Array(4)].map((_, i) => (
              <Skeleton key={i} className="h-32" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  const handleTabChange = (newTab: string) => {
    router.push(`/business?id=${businessId}&tab=${newTab}`);
  };

  return (
    <div>
      <Header
        title={currentBusiness.name}
        description={`pikr.io/r?b=${currentBusiness.slug}`}
      />

      <div className="p-4 lg:p-6 space-y-6">
        {/* Tabs */}
        <Tabs value={tab} onValueChange={handleTabChange}>
          <TabsList>
            <TabsTrigger value="overview">
              <LayoutDashboard className="h-4 w-4 mr-2" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="qr">
              <QrCode className="h-4 w-4 mr-2" />
              QR Code
            </TabsTrigger>
            <TabsTrigger value="reviews">
              <MessageSquare className="h-4 w-4 mr-2" />
              Reviews
            </TabsTrigger>
            <TabsTrigger value="settings">
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Tab Content */}
        {tab === 'overview' && <OverviewTab businessId={businessId} />}
        {tab === 'qr' && <QRCodeTab businessId={businessId} />}
        {tab === 'reviews' && <ReviewsTab businessId={businessId} />}
        {tab === 'settings' && <SettingsTab businessId={businessId} />}
      </div>
    </div>
  );
}

// ============ Overview Tab ============
function OverviewTab({ businessId }: { businessId: string }) {
  const { currentBusiness } = useBusinessStore();
  const [recentReviews, setRecentReviews] = useState<Review[]>([]);
  const [isLoadingReviews, setIsLoadingReviews] = useState(true);

  useEffect(() => {
    async function loadReviews() {
      const response = await api.getReviews(businessId, { per_page: 5 });
      if (response.success && response.data) {
        setRecentReviews(response.data.reviews);
      }
      setIsLoadingReviews(false);
    }

    loadReviews();
  }, [businessId]);

  if (!currentBusiness) return null;

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Average Rating"
          value={currentBusiness.stats?.average_rating?.toFixed(1) || '-'}
          icon={Star}
        />
        <StatsCard
          title="Total Reviews"
          value={currentBusiness.stats?.total_reviews || 0}
          icon={MessageSquare}
        />
        <StatsCard
          title="Published"
          value={currentBusiness.stats?.published_count || 0}
          icon={Eye}
        />
        <StatsCard
          title="Pending"
          value={
            (currentBusiness.stats?.total_reviews || 0) -
            (currentBusiness.stats?.published_count || 0)
          }
          icon={MessageSquare}
        />
      </div>

      {/* Quick Actions */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Link href={`/business?id=${businessId}&tab=qr`}>
          <Card className="hover:border-primary/50 transition-colors cursor-pointer h-full">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <QrCode className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">QR Code</h3>
                <p className="text-sm text-muted-foreground">
                  Download and print
                </p>
              </div>
            </CardContent>
          </Card>
        </Link>

        <Card className="hover:border-primary/50 transition-colors cursor-pointer h-full">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
              <Code className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold">Widget</h3>
              <p className="text-sm text-muted-foreground">
                Embed on your site
              </p>
            </div>
          </CardContent>
        </Card>

        <a
          href={`/wall?b=${currentBusiness.slug}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Card className="hover:border-primary/50 transition-colors cursor-pointer h-full">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <Star className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">Wall of Love</h3>
                <p className="text-sm text-muted-foreground">
                  View public page
                </p>
              </div>
            </CardContent>
          </Card>
        </a>
      </div>

      {/* Recent Reviews */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Recent Reviews</CardTitle>
          <Link href={`/business?id=${businessId}&tab=reviews`}>
            <Button variant="ghost" size="sm">
              View all
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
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
    </div>
  );
}

// ============ QR Code Tab ============
function QRCodeTab({ businessId }: { businessId: string }) {
  const { currentBusiness, fetchBusiness } = useBusinessStore();
  const [copied, setCopied] = useState(false);
  const [isRegenerating, setIsRegenerating] = useState(false);

  const handleCopyLink = async () => {
    if (!currentBusiness) return;
    const link = `${process.env.NEXT_PUBLIC_APP_URL || 'https://pikr.io'}/r?b=${currentBusiness.slug}`;
    await navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (!currentBusiness?.qr_code_url) return;
    const link = document.createElement('a');
    link.href = currentBusiness.qr_code_url;
    link.download = `${currentBusiness.slug}-qr.png`;
    link.click();
  };

  const handlePrint = () => {
    if (!currentBusiness?.qr_code_url) return;
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>QR Code - ${currentBusiness.name}</title>
            <style>
              body {
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                min-height: 100vh;
                margin: 0;
                font-family: system-ui, sans-serif;
              }
              img { max-width: 400px; }
              h1 { margin-top: 20px; font-size: 24px; }
              p { color: #666; }
            </style>
          </head>
          <body>
            <img src="${currentBusiness.qr_code_url}" alt="QR Code" />
            <h1>${currentBusiness.name}</h1>
            <p>Scan to leave a review</p>
          </body>
        </html>
      `);
      printWindow.document.close();
      printWindow.print();
    }
  };

  const handleRegenerate = async () => {
    setIsRegenerating(true);
    await api.regenerateQR(businessId);
    await fetchBusiness(businessId);
    setIsRegenerating(false);
  };

  if (!currentBusiness) return null;

  const reviewLink = `${process.env.NEXT_PUBLIC_APP_URL || 'https://pikr.io'}/r?b=${currentBusiness.slug}`;

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* QR Code Display */}
      <Card>
        <CardContent className="p-8 text-center">
          {currentBusiness.qr_code_url ? (
            <img
              src={currentBusiness.qr_code_url}
              alt="QR Code"
              className="mx-auto max-w-[300px] w-full"
            />
          ) : (
            <div className="h-[300px] flex items-center justify-center bg-muted rounded-lg">
              <p className="text-muted-foreground">QR code not generated</p>
            </div>
          )}

          <p className="mt-4 text-lg font-medium break-all">{reviewLink}</p>

          <div className="flex flex-wrap justify-center gap-3 mt-6">
            <Button onClick={handleDownload} disabled={!currentBusiness.qr_code_url}>
              <Download className="mr-2 h-4 w-4" />
              Download PNG
            </Button>
            <Button variant="outline" onClick={handlePrint} disabled={!currentBusiness.qr_code_url}>
              <Printer className="mr-2 h-4 w-4" />
              Print
            </Button>
            <Button variant="outline" onClick={handleCopyLink}>
              {copied ? (
                <>
                  <Check className="mr-2 h-4 w-4" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="mr-2 h-4 w-4" />
                  Copy Link
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Regenerate */}
      <Card>
        <CardHeader>
          <CardTitle>Regenerate QR Code</CardTitle>
          <CardDescription>
            Create a new QR code if the current one isn&apos;t working
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button
            variant="outline"
            onClick={handleRegenerate}
            loading={isRegenerating}
          >
            <RefreshCw className="mr-2 h-4 w-4" />
            Regenerate
          </Button>
        </CardContent>
      </Card>

      {/* Print Materials */}
      <Card>
        <CardHeader>
          <CardTitle>Print Materials</CardTitle>
          <CardDescription>
            Ready-to-print templates for your business
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="p-4 border rounded-lg text-center">
              <div className="text-3xl mb-2">🎴</div>
              <h4 className="font-medium">Table Tent</h4>
              <p className="text-sm text-muted-foreground mb-3">
                Perfect for tables
              </p>
              <Button variant="outline" size="sm" className="w-full">
                Download
              </Button>
            </div>
            <div className="p-4 border rounded-lg text-center">
              <div className="text-3xl mb-2">📄</div>
              <h4 className="font-medium">A4 Poster</h4>
              <p className="text-sm text-muted-foreground mb-3">
                For walls and windows
              </p>
              <Button variant="outline" size="sm" className="w-full">
                Download
              </Button>
            </div>
            <div className="p-4 border rounded-lg text-center">
              <div className="text-3xl mb-2">💳</div>
              <h4 className="font-medium">Business Card</h4>
              <p className="text-sm text-muted-foreground mb-3">
                Hand out to customers
              </p>
              <Button variant="outline" size="sm" className="w-full">
                Download
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// ============ Reviews Tab ============
function ReviewsTab({ businessId }: { businessId: string }) {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [perPage] = useState(20);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadReviews() {
      setIsLoading(true);
      const response = await api.getReviews(businessId, {
        status: statusFilter === 'all' ? undefined : statusFilter,
        page,
        per_page: perPage,
      });
      if (response.success && response.data) {
        setReviews(response.data.reviews);
        setTotal(response.data.total);
      }
      setIsLoading(false);
    }

    loadReviews();
  }, [businessId, page, perPage, statusFilter]);

  const handleStatusChange = async (reviewId: string, status: string) => {
    await api.updateReviewStatus(businessId, reviewId, status);
    setReviews((prev) =>
      prev.map((r) => (r.id === reviewId ? { ...r, status: status as any } : r))
    );
  };

  const handleDelete = async (reviewId: string) => {
    if (!confirm('Are you sure you want to delete this review?')) return;
    await api.deleteReview(businessId, reviewId);
    setReviews((prev) => prev.filter((r) => r.id !== reviewId));
    setTotal((prev) => prev - 1);
  };

  const totalPages = Math.ceil(total / perPage);

  return (
    <div className="space-y-4">
      {/* Filter */}
      <div className="flex justify-end">
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[140px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="published">Published</SelectItem>
            <SelectItem value="hidden">Hidden</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>
      ) : reviews.length === 0 ? (
        <EmptyState
          icon={MessageSquare}
          title="No reviews yet"
          description="Share your QR code with customers to start collecting reviews"
        />
      ) : (
        <>
          <div className="space-y-4">
            {reviews.map((review) => (
              <ReviewCard
                key={review.id}
                review={review}
                onStatusChange={(status) => handleStatusChange(review.id, status)}
                onDelete={() => handleDelete(review.id)}
              />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between mt-6">
              <p className="text-sm text-muted-foreground">
                Showing {(page - 1) * perPage + 1} to{' '}
                {Math.min(page * perPage, total)} of {total} reviews
              </p>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setPage((p) => p - 1)}
                  disabled={page === 1}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setPage((p) => p + 1)}
                  disabled={page === totalPages}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

// ============ Settings Tab ============
function SettingsTab({ businessId }: { businessId: string }) {
  const { currentBusiness, updateBusiness, fetchBusiness } = useBusinessStore();
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // External links state
  const [twoGis, setTwoGis] = useState('');
  const [google, setGoogle] = useState('');
  const [kaspi, setKaspi] = useState('');
  const [yandex, setYandex] = useState('');

  // Settings state
  const [askForExternalReview, setAskForExternalReview] = useState(false);
  const [positiveThreshold, setPositiveThreshold] = useState(4);
  const [autoPublish, setAutoPublish] = useState(false);
  const [thankYouMessage, setThankYouMessage] = useState('');

  // Load current business settings
  useEffect(() => {
    if (currentBusiness) {
      setTwoGis(currentBusiness.external_links?.two_gis || '');
      setGoogle(currentBusiness.external_links?.google || '');
      setKaspi(currentBusiness.external_links?.kaspi || '');
      setYandex(currentBusiness.external_links?.yandex || '');
      setAskForExternalReview(currentBusiness.settings?.ask_for_external_review || false);
      setPositiveThreshold(currentBusiness.settings?.positive_threshold || 4);
      setAutoPublish(currentBusiness.settings?.auto_publish || false);
      setThankYouMessage(currentBusiness.settings?.thank_you_message || '');
    }
  }, [currentBusiness]);

  const handleSave = async () => {
    setIsSaving(true);
    setSaveSuccess(false);

    const result = await updateBusiness(businessId, {
      external_links: {
        two_gis: twoGis || undefined,
        google: google || undefined,
        kaspi: kaspi || undefined,
        yandex: yandex || undefined,
      },
      settings: {
        ask_for_external_review: askForExternalReview,
        positive_threshold: positiveThreshold,
        auto_publish: autoPublish,
        thank_you_message: thankYouMessage,
      },
    });

    if (result.success) {
      setSaveSuccess(true);
      await fetchBusiness(businessId);
      setTimeout(() => setSaveSuccess(false), 3000);
    }

    setIsSaving(false);
  };

  const hasExternalLinks = twoGis || google || kaspi || yandex;

  return (
    <div className="max-w-2xl space-y-6">
      {/* External Links */}
      <Card>
        <CardHeader>
          <CardTitle>External Review Links</CardTitle>
          <CardDescription>
            Add links to your business profiles on review platforms.
            After a positive review (4-5 stars), customers will be prompted to leave a review on these platforms.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="two-gis" className="text-sm font-medium">
              2GIS Link
            </label>
            <Input
              id="two-gis"
              placeholder="https://2gis.kz/almaty/firm/..."
              value={twoGis}
              onChange={(e) => setTwoGis(e.target.value)}
            />
            <p className="text-xs text-muted-foreground">
              Find your business on 2GIS and copy the link from the address bar
            </p>
          </div>

          <div className="space-y-2">
            <label htmlFor="google" className="text-sm font-medium">
              Google Maps Link
            </label>
            <Input
              id="google"
              placeholder="https://maps.google.com/..."
              value={google}
              onChange={(e) => setGoogle(e.target.value)}
            />
            <p className="text-xs text-muted-foreground">
              Copy the link to your Google Business profile
            </p>
          </div>

          <div className="space-y-2">
            <label htmlFor="kaspi" className="text-sm font-medium">
              Kaspi Link
            </label>
            <Input
              id="kaspi"
              placeholder="https://kaspi.kz/..."
              value={kaspi}
              onChange={(e) => setKaspi(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="yandex" className="text-sm font-medium">
              Yandex Maps Link
            </label>
            <Input
              id="yandex"
              placeholder="https://yandex.kz/maps/..."
              value={yandex}
              onChange={(e) => setYandex(e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Review Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Review Settings</CardTitle>
          <CardDescription>
            Configure how reviews are collected and displayed
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <label htmlFor="ask-external" className="text-sm font-medium">
                Ask for External Reviews
              </label>
              <p className="text-xs text-muted-foreground">
                Prompt customers to leave reviews on 2GIS, Google, etc. after positive feedback
              </p>
            </div>
            <Switch
              id="ask-external"
              checked={askForExternalReview}
              onCheckedChange={setAskForExternalReview}
              disabled={!hasExternalLinks}
            />
          </div>

          {!hasExternalLinks && askForExternalReview === false && (
            <p className="text-xs text-amber-600 bg-amber-50 p-2 rounded">
              Add at least one external link above to enable this feature
            </p>
          )}

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <label htmlFor="auto-publish" className="text-sm font-medium">
                Auto-publish Positive Reviews
              </label>
              <p className="text-xs text-muted-foreground">
                Automatically publish reviews with {positiveThreshold}+ stars
              </p>
            </div>
            <Switch
              id="auto-publish"
              checked={autoPublish}
              onCheckedChange={setAutoPublish}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="threshold" className="text-sm font-medium">
              Positive Review Threshold
            </label>
            <Select
              value={positiveThreshold.toString()}
              onValueChange={(v) => setPositiveThreshold(parseInt(v))}
            >
              <SelectTrigger id="threshold" className="w-[180px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="3">3+ stars</SelectItem>
                <SelectItem value="4">4+ stars</SelectItem>
                <SelectItem value="5">5 stars only</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-xs text-muted-foreground">
              Reviews at or above this rating are considered positive
            </p>
          </div>

          <div className="space-y-2">
            <label htmlFor="thank-you" className="text-sm font-medium">
              Thank You Message
            </label>
            <Textarea
              id="thank-you"
              placeholder="Thank you for your feedback! We appreciate your time."
              value={thankYouMessage}
              onChange={(e) => setThankYouMessage(e.target.value)}
              rows={3}
            />
            <p className="text-xs text-muted-foreground">
              Custom message shown after a review is submitted
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="flex items-center gap-4">
        <Button onClick={handleSave} loading={isSaving}>
          {saveSuccess ? (
            <>
              <Check className="mr-2 h-4 w-4" />
              Saved!
            </>
          ) : (
            'Save Settings'
          )}
        </Button>
        {saveSuccess && (
          <span className="text-sm text-green-600">Settings saved successfully</span>
        )}
      </div>
    </div>
  );
}
