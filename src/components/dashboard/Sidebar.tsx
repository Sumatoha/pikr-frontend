'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Building2,
  Star,
  Settings,
  LogOut,
  Plus,
  QrCode,
  Code,
  ChevronDown,
} from 'lucide-react';
import { Logo } from '@/components/shared/Logo';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { cn, getInitials } from '@/lib/utils';
import { useAuthStore } from '@/store/auth';
import { useBusinessStore } from '@/store/business';

interface SidebarProps {
  className?: string;
}

export function Sidebar({ className }: SidebarProps) {
  const pathname = usePathname();
  const { user, logout } = useAuthStore();
  const { businesses, currentBusiness } = useBusinessStore();

  const mainNavItems = [
    { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { href: '/businesses', icon: Building2, label: 'Businesses' },
    { href: '/settings', icon: Settings, label: 'Settings' },
  ];

  const businessNavItems = currentBusiness
    ? [
        {
          href: `/business?id=${currentBusiness.id}`,
          icon: LayoutDashboard,
          label: 'Overview',
        },
        {
          href: `/business?id=${currentBusiness.id}&tab=reviews`,
          icon: Star,
          label: 'Reviews',
        },
        {
          href: `/business?id=${currentBusiness.id}&tab=qr`,
          icon: QrCode,
          label: 'QR Code',
        },
        {
          href: `/business?id=${currentBusiness.id}&tab=widget`,
          icon: Code,
          label: 'Widget',
        },
        {
          href: `/business?id=${currentBusiness.id}&tab=settings`,
          icon: Settings,
          label: 'Settings',
        },
      ]
    : [];

  return (
    <aside
      className={cn(
        'flex h-screen w-64 flex-col border-r bg-card',
        className
      )}
    >
      {/* Logo */}
      <div className="p-4">
        <Logo />
      </div>

      <Separator />

      {/* Main Navigation */}
      <nav className="flex-1 overflow-y-auto p-4">
        <ul className="space-y-1">
          {mainNavItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors',
                  pathname === item.href
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                )}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Business Section */}
        {currentBusiness && (
          <>
            <Separator className="my-4" />
            <div className="mb-2">
              <button className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium hover:bg-muted">
                <span className="truncate">{currentBusiness.name}</span>
                <ChevronDown className="h-4 w-4" />
              </button>
            </div>
            <ul className="space-y-1 pl-2">
              {businessNavItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      'flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors',
                      pathname === item.href
                        ? 'bg-primary/10 text-primary font-medium'
                        : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                    )}
                  >
                    <item.icon className="h-4 w-4" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}

        <Separator className="my-4" />

        {/* Add Business Button */}
        <Link href="/businesses/new">
          <Button variant="outline" className="w-full justify-start gap-2">
            <Plus className="h-4 w-4" />
            Add Business
          </Button>
        </Link>
      </nav>

      {/* User Section */}
      <div className="border-t p-4">
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarFallback>{getInitials(user?.name || '')}</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{user?.name}</p>
            <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
          </div>
          <Button variant="ghost" size="icon" onClick={logout}>
            <LogOut className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </aside>
  );
}
