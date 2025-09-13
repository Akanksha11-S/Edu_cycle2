"use client";

import { useAuth } from '@/context/auth-context';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import type { User } from '@/lib/types';
import SellerDashboard from '@/components/dashboard/seller-dashboard';
import BuyerDashboard from '@/components/dashboard/buyer-dashboard';
import { getUserById } from '@/lib/data';

export default function DashboardPage() {
  const { user: authUser } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const userId = searchParams.get('userId');

  const [targetUser, setTargetUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadDashboard = async () => {
      setIsLoading(true);

      // Not logged in at all
      if (!authUser) {
        router.push('/login');
        return;
      }
      
      // Admin user
      if (authUser.role === 'admin') {
        // If an admin is trying to view a specific user's dashboard
        if (userId) {
          // If admin is viewing their own profile via params, redirect to admin page.
          if (userId === authUser.id) {
            router.push('/admin');
            return;
          }
          const foundUser = await getUserById(userId);
          setTargetUser(foundUser);
        } else {
           // Admin accessing /dashboard without params, redirect to their main panel
           router.push('/admin');
           return;
        }
      } 
      // Regular user (buyer or seller)
      else {
         // If a non-admin tries to view another user's dashboard via URL, redirect to their own.
        if (userId && userId !== authUser.id) {
            router.push('/dashboard');
            return;
        }
        // Otherwise, they are viewing their own dashboard
        setTargetUser(authUser);
      } 

      setIsLoading(false);
    };

    loadDashboard();
  }, [authUser, userId, router]);

  if (isLoading || !targetUser) {
    return <div>Loading...</div>; // Or a skeleton loader
  }

  // Admin is viewing another user's dashboard
  const viewingAsAdmin = authUser?.role === 'admin' && targetUser.id !== authUser.id;
  
  switch (targetUser.role) {
    case 'seller':
      return <SellerDashboard user={targetUser} viewingAsAdmin={viewingAsAdmin} />;
    case 'buyer':
      return <BuyerDashboard user={targetUser} viewingAsAdmin={viewingAsAdmin} />;
    default:
      // This will catch cases where the user role is not 'seller' or 'buyer' (e.g. admin profile)
      // or if the user isn't found. We redirect to a safe page.
      if (authUser?.role === 'admin') {
          router.push('/admin');
      } else {
          router.push('/');
      }
      return <div>Redirecting...</div>;
  }
}
