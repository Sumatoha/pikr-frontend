'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ExternalLinks } from '@/types';
import { MapPin, ExternalLink } from 'lucide-react';
import { useTranslations } from '@/lib/i18n/context';

interface ThankYouScreenProps {
  isPositive: boolean;
  thankYouMessage: string;
  externalLinks?: ExternalLinks;
  askForExternal: boolean;
  onClose?: () => void;
}

export function ThankYouScreen({
  isPositive,
  thankYouMessage,
  externalLinks,
  askForExternal,
  onClose,
}: ThankYouScreenProps) {
  const t = useTranslations();
  const hasExternalLinks =
    externalLinks &&
    (externalLinks.two_gis ||
      externalLinks.google ||
      externalLinks.kaspi ||
      externalLinks.yandex);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center"
    >
      {/* Emoji */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.1, type: 'spring', stiffness: 200 }}
        className="text-6xl mb-6"
      >
        {isPositive ? '🎉' : '💙'}
      </motion.div>

      {/* Title */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-2xl font-bold mb-3"
      >
        {t.review.thankYou.title}
      </motion.h1>

      {/* Message */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-muted-foreground max-w-sm mb-8"
      >
        {isPositive
          ? thankYouMessage || t.review.thankYou.subtitle
          : t.review.thankYou.lowRating}
      </motion.p>

      {/* External Review Links (for positive reviews) */}
      {isPositive && askForExternal && hasExternalLinks && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="w-full max-w-sm space-y-3"
        >
          <p className="text-sm text-muted-foreground mb-4">
            {t.review.thankYou.highRating}
          </p>

          {externalLinks.two_gis && (
            <ExternalLinkButton
              href={externalLinks.two_gis}
              icon={<MapPin className="h-5 w-5" />}
              label="Оставить отзыв на 2GIS"
              color="bg-green-500 hover:bg-green-600"
            />
          )}

          {externalLinks.google && (
            <ExternalLinkButton
              href={externalLinks.google}
              icon={
                <span className="font-bold text-lg leading-none">G</span>
              }
              label="Оставить отзыв на Google"
              color="bg-blue-500 hover:bg-blue-600"
            />
          )}

          {externalLinks.kaspi && (
            <ExternalLinkButton
              href={externalLinks.kaspi}
              icon={
                <span className="font-bold text-sm leading-none">K</span>
              }
              label="Оставить отзыв на Kaspi"
              color="bg-red-500 hover:bg-red-600"
            />
          )}

          {externalLinks.yandex && (
            <ExternalLinkButton
              href={externalLinks.yandex}
              icon={
                <span className="font-bold text-lg leading-none">Y</span>
              }
              label="Оставить отзыв на Yandex"
              color="bg-yellow-500 hover:bg-yellow-600"
            />
          )}
        </motion.div>
      )}

      {/* Close Button */}
      {onClose && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-8"
        >
          <Button variant="ghost" onClick={onClose}>
            {t.common.close}
          </Button>
        </motion.div>
      )}
    </motion.div>
  );
}

interface ExternalLinkButtonProps {
  href: string;
  icon: React.ReactNode;
  label: string;
  color: string;
}

function ExternalLinkButton({
  href,
  icon,
  label,
  color,
}: ExternalLinkButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`flex items-center justify-center gap-3 w-full py-4 px-6 rounded-xl text-white font-medium transition-colors ${color}`}
    >
      <span className="flex items-center justify-center w-6 h-6">
        {icon}
      </span>
      <span>{label}</span>
      <ExternalLink className="h-4 w-4 ml-auto opacity-60" />
    </a>
  );
}
