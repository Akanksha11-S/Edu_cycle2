"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Heart, ShoppingBag, PlusCircle, UserCog, X, ClipboardList, LogIn, LayoutDashboard, User, LogOut, ShoppingCart } from 'lucide-react';
import { Logo } from './logo';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import { NotificationsDropdown } from './notifications-dropdown';
import { useAuth } from '@/context/auth-context';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '../ui/dropdown-menu';
import { useCart } from '@/context/cart-context';

const baseNavLinks = [
  { href: '/', label: 'Browse', icon: ShoppingBag },
  { href: '/wtb', label: 'WTB Board', icon: ClipboardList },
  { href: '/wishlist', label: 'Wishlist', icon: Heart },
  { href: '/cart', label: 'Cart', icon: ShoppingCart },
];

const roleNavLinks = {
  seller: [
    { href: '/sell', label: 'Sell', icon: PlusCircle },
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  ],
  admin: [
    { href: '/admin', label: 'Admin', icon: UserCog },
  ],
  buyer: [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  ],
};


export function Header() {
  const pathname = usePathname();
  const [isSheetOpen, setSheetOpen] = useState(false);
  const { user, logout } = useAuth();
  const { cart } = useCart();

  const getNavLinks = () => {
    let links = [...baseNavLinks];
    if(user?.role && roleNavLinks[user.role as keyof typeof roleNavLinks]) {
      links.push(...roleNavLinks[user.role as keyof typeof roleNavLinks]);
    }
    // Remove duplicates by href
    return links.filter((link, index, self) => 
      index === self.findIndex((l) => l.href === link.href)
    );
  }
  const navLinks = getNavLinks();


  const NavLink = ({ href, label, icon: Icon, isMobile = false }: { href: string; label:string; icon: React.ElementType; isMobile?: boolean }) => {
    const isActive = pathname === href;
    const isCart = href === '/cart';

    return (
      <Link href={href} passHref>
        <Button
          variant={isActive ? "secondary" : "ghost"}
          className={cn("justify-start gap-2 relative", isMobile ? 'w-full' : '')}
          onClick={() => setSheetOpen(false)}
        >
          <Icon className="h-4 w-4" />
          <span>{label}</span>
           {isCart && cart.length > 0 && (
            <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-xs text-destructive-foreground">
              {cart.length}
            </span>
          )}
        </Button>
      </Link>
    );
  };
  
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo />
        
        <nav className="hidden md:flex items-center gap-2">
          {user && navLinks.map(link => (
            <NavLink key={link.href} {...link} />
          ))}
        </nav>
        
        <div className="flex items-center gap-2">
          {user && (
            <>
              <NotificationsDropdown />
            </>
          )}
           {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">{user.name}</p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {user.email}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
           ) : (
            <Link href="/login" passHref>
              <Button variant="outline">
                <LogIn className="h-4 w-4 mr-2" />
                Log In / Sign Up
              </Button>
            </Link>
           )}
          <div className="md:hidden">
            <Sheet open={isSheetOpen} onOpenChange={setSheetOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[280px] bg-card p-4">
                <div className="flex flex-col h-full">
                  <div className="flex justify-between items-center mb-6">
                    <Logo />
                    <Button variant="ghost" size="icon" onClick={() => setSheetOpen(false)}>
                      <X className="h-6 w-6" />
                      <span className="sr-only">Close menu</span>
                    </Button>
                  </div>
                  <nav className="flex flex-col gap-2 flex-grow">
                    {user && navLinks.map(link => (
                      <NavLink key={link.href} {...link} isMobile />
                    ))}
                  </nav>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
