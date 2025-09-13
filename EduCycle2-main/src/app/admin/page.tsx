
"use client";

import { getProducts } from '@/lib/data';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { BadgeCheck, ShieldAlert, IndianRupee, FileText, ShieldX, Trash2 } from 'lucide-react';
import { useAuth } from '@/context/auth-context';
import { useRouter } from 'next/navigation';
import { useEffect, useState, useMemo } from 'react';
import type { User } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { useProducts } from '@/context/product-context';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { useToast } from '@/hooks/use-toast';

export default function AdminPage() {
  const { user, users: allUsers, updateUser, deleteUser } = useAuth();
  const { products, refetchProducts } = useProducts();
  const router = useRouter();
  const [totalRevenue, setTotalRevenue] = useState(0);
  const { toast } = useToast();

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      router.push('/');
    } else {
        const soldProducts = products.filter(p => p.status === 'Sold');
        const revenue = soldProducts.reduce((acc, p) => acc + p.price, 0);
        // Assuming 5% commission for platform fee
        const platformRevenue = revenue * 0.05;
        setTotalRevenue(platformRevenue);
    }
  }, [user, router, products]);

  const handleToggleVerify = (e: React.MouseEvent, userId: string) => {
    e.stopPropagation();
    const userToUpdate = allUsers.find(u => u.id === userId);
    if(userToUpdate) {
        updateUser(userId, { isVerified: !userToUpdate.isVerified });
    }
  };

  const handleDeleteUser = async (e: React.MouseEvent, userId: string, userName: string) => {
    e.stopPropagation();
    await deleteUser(userId);
    await refetchProducts(); // Force a refetch of products to see cascade deletes
    toast({
        title: "User Deleted",
        description: `${userName} has been removed from the platform.`,
    });
  };

  const handleUserClick = (userId: string, userRole: string) => {
    router.push(`/dashboard?userId=${userId}&role=${userRole}`);
  };

  const usersToDisplay = useMemo(() => {
    const nonAdminUsers = allUsers.filter(u => u.role !== 'admin');
    return nonAdminUsers;
  }, [allUsers]);

  if (!user || user.role !== 'admin') {
    return null; // Or a loading/access denied message
  }


  return (
    <div className="space-y-8">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-4xl font-headline font-bold text-primary">Admin Panel</h1>
          <p className="mt-2 text-lg text-muted-foreground">Manage users and oversee platform activity.</p>
        </div>
        <Button asChild variant="outline">
          <Link href="/admin/reports">
            <FileText className="mr-2 h-4 w-4" />
            View Reports
          </Link>
        </Button>
      </div>

       <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Platform Revenue</CardTitle>
            <IndianRupee className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{totalRevenue.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">Based on 5% commission on all sales.</p>
          </CardContent>
        </Card>

      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[80px]">Avatar</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {usersToDisplay.map((u) => (
              <TableRow key={u.id} className="cursor-pointer" onClick={() => handleUserClick(u.id, u.role)}>
                <TableCell>
                  <Avatar>
                    <AvatarFallback>{u.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                </TableCell>
                <TableCell className="font-medium">{u.name}</TableCell>
                <TableCell>{u.email}</TableCell>
                <TableCell><Badge variant="outline">{u.role}</Badge></TableCell>
                <TableCell>
                  {u.isVerified ? (
                    <Badge variant="secondary" className="bg-green-100 text-green-800 border-green-200">
                      <BadgeCheck className="mr-1 h-4 w-4 text-green-600" />
                      Verified
                    </Badge>
                  ) : (
                    <Badge variant="destructive" className="bg-red-100 text-red-800 border-red-200 hover:bg-red-100/80">
                      <ShieldAlert className="mr-1 h-4 w-4 text-red-600" />
                      Not Verified
                    </Badge>
                  )}
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button 
                      variant={u.isVerified ? 'outline' : 'default'} 
                      size="sm" 
                      onClick={(e) => handleToggleVerify(e, u.id)}
                      className={u.isVerified ? "" : "bg-green-600 hover:bg-green-700"}
                    >
                      {u.isVerified ? <ShieldX className="mr-2 h-4 w-4" /> : <BadgeCheck className="mr-2 h-4 w-4" />}
                      {u.isVerified ? 'Unverify' : 'Verify'}
                    </Button>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                         <Button 
                            variant="destructive" 
                            size="sm" 
                            onClick={(e) => e.stopPropagation()}
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent onClick={(e) => e.stopPropagation()}>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                          <AlertDialogDescription>
                            This action cannot be undone. This will permanently delete the user account for <span className="font-semibold">{u.name}</span> and all of their associated data (products, requests, etc.).
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction onClick={(e) => handleDeleteUser(e, u.id, u.name)}>Continue</AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
