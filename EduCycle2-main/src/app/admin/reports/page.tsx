
"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { useEffect, useState } from 'react';
import type { Report } from '@/lib/types';
import { getReports } from '@/lib/data';
import { useAuth } from '@/context/auth-context';
import { useRouter } from 'next/navigation';

export default function AdminReportsPage() {
  const [reports, setReports] = useState<Report[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { user } = useAuth();
  const router = useRouter();
  
  useEffect(() => {
    if (!user || user.role !== 'admin') {
      router.push('/');
      return;
    }

    const fetchReports = async () => {
      setIsLoading(true);
      const fetchedReports = await getReports();
      setReports(fetchedReports);
      setIsLoading(false);
    }
    fetchReports();
  }, [user, router]);
  
  if (!user || user.role !== 'admin' || isLoading) {
    return <div>Loading reports...</div>;
  }


  return (
    <div className="space-y-8">
      <div className="text-left">
        <h1 className="text-4xl font-headline font-bold text-primary">User Reports</h1>
        <p className="mt-2 text-lg text-muted-foreground">Review reports submitted by users.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Reports ({reports.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Reported By</TableHead>
                <TableHead>Reported User</TableHead>
                <TableHead>Reason</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {reports.map((report) => (
                <TableRow key={report.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback>{report.reporter.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <span className="font-medium">{report.reporter.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                     <div className="flex items-center gap-2">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback>{report.reported.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <span className="font-medium">{report.reported.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="max-w-sm">
                    <p className="truncate">{report.reason}</p>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
