'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';

export function MainNav() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const isLoggedIn = !!user;

  const navItems = [
    { name: 'Dashboard', href: '/dashboard', protected: true },
    { name: 'Campaigns', href: '/campaigns', protected: true },
    { name: 'Alerts', href: '/alerts', protected: true },
    { name: 'Pricing', href: '/pricing', protected: false },
    { name: 'Success Stories', href: '/success-stories', protected: false },
  ] as const;

  // Only show protected routes if user is logged in
  const filteredNavItems = navItems.filter(
    (item) => !item.protected || (item.protected && isLoggedIn)
  );

  // Don't show navigation if no items are visible
  if (filteredNavItems.length === 0) {
    return null;
  }

  return (
    <nav className="hidden md:flex items-center space-x-6">
      {filteredNavItems.map((item) => {
        const isActive = pathname === item.href || 
                        (item.href !== '/dashboard' && pathname.startsWith(item.href));
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'text-muted-foreground hover:text-foreground transition-colors px-2 py-1 rounded-md',
              isActive 
                ? 'text-foreground font-medium bg-accent/10'
                : 'hover:bg-muted/50'
            )}
          >
            {item.name}
          </Link>
        );
      })}
    </nav>
  );
}

export function AuthButtons() {
  const { user, logout } = useAuth();
  const pathname = usePathname();

  if (user) {
    return (
      <div className="flex items-center space-x-4">
        <Button variant="ghost" size="sm" onClick={logout}>
          Logout
        </Button>
      </div>
    );
  }

  return (
    <div className="flex items-center space-x-2">
      <Link href={`/auth/login?redirect=${encodeURIComponent(pathname)}`}>
        <Button variant="ghost" size="sm">
          Login
        </Button>
      </Link>
      <Link href="/auth/signup">
        <Button size="sm">Get Started</Button>
      </Link>
    </div>
  );
}
