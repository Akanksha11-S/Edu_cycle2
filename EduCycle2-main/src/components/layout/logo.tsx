import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Recycle } from 'lucide-react';

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("flex items-center gap-2 text-2xl font-bold font-headline text-primary hover:text-primary/80 transition-colors", className)}>
      <Recycle className="h-8 w-8" />
      <span>EduCycle</span>
    </Link>
  );
}
