import { createAdminClient } from '@/lib/supabase/server';
import DashboardChartsClient from './DashboardChartsClient';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, FileText, Download, ShieldAlert, Calendar, BarChart3 } from 'lucide-react';

export default async function DashboardPage() {
  const supabase = await createAdminClient();

  // Basic Stats Queries
  const { count: totalCustomers } = await supabase.from('customers').select('*', { count: 'exact', head: true });
  const { count: totalDocs } = await supabase.from('generated_documents').select('*', { count: 'exact', head: true });
  
  // Sum downloads
  const { data: dlData } = await supabase.from('customers').select('download_count');
  const totalDownloads = dlData?.reduce((acc, curr) => acc + (curr.download_count || 0), 0) || 0;

  // Time-based KPI Queries
  const todayStr = new Date(new Date().setHours(0,0,0,0)).toISOString();
  const weekAgoStr = new Date(Date.now() - 7*24*60*60*1000).toISOString();
  const monthAgoStr = new Date(Date.now() - 30*24*60*60*1000).toISOString();

  const { count: todaySubmissions } = await supabase.from('customers').select('*', { count: 'exact', head: true }).gte('created_at', todayStr);
  const { count: weekSubmissions } = await supabase.from('customers').select('*', { count: 'exact', head: true }).gte('created_at', weekAgoStr);
  const { count: monthSubmissions } = await supabase.from('customers').select('*', { count: 'exact', head: true }).gte('created_at', monthAgoStr);

  const { count: dupAttempts } = await supabase.from('duplicate_attempts').select('*', { count: 'exact', head: true });

  // Real Historical Data Bucketing
  const { data: recentCustomers } = await supabase
    .from('customers')
    .select('created_at, download_count')
    .gte('created_at', weekAgoStr);

  const dailyData = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    d.setHours(0,0,0,0);
    const end = new Date(d);
    end.setHours(23,59,59,999);
    
    const dayCustomers = recentCustomers?.filter(c => {
      const cDate = new Date(c.created_at);
      return cDate >= d && cDate <= end;
    }) || [];

    const submissions = dayCustomers.length;
    const downloads = dayCustomers.reduce((acc, curr) => acc + (curr.download_count || 0), 0);

    return {
      date: d.toLocaleDateString('en-US', { weekday: 'short' }),
      submissions,
      downloads,
      count: submissions
    };
  });

  const downloadsData = dailyData.map(d => ({
    date: d.date,
    submissions: d.submissions,
    downloads: d.downloads
  }));

  const sixMonthsAgo = new Date();
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 5);
  sixMonthsAgo.setDate(1);
  sixMonthsAgo.setHours(0,0,0,0);
  
  const { data: monthCustomers } = await supabase
    .from('customers')
    .select('created_at')
    .gte('created_at', sixMonthsAgo.toISOString());

  const monthlyData = Array.from({ length: 6 }).map((_, i) => {
    const d = new Date();
    d.setMonth(d.getMonth() - (5 - i));
    const month = d.getMonth();
    const year = d.getFullYear();

    const mCustomers = monthCustomers?.filter(c => {
      const cDate = new Date(c.created_at);
      return cDate.getMonth() === month && cDate.getFullYear() === year;
    }) || [];

    return {
      month: d.toLocaleDateString('en-US', { month: 'short' }),
      count: mCustomers.length
    };
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Advanced Analytics Dashboard</h1>
        <p className="text-muted-foreground mt-2">Comprehensive overview of system performance and activity.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card className="border-blue-100 dark:border-blue-900 bg-blue-50/50 dark:bg-blue-900/10">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Today's Submissions</CardTitle>
            <Calendar className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-700 dark:text-blue-400">{todaySubmissions || 0}</div>
          </CardContent>
        </Card>
        
        <Card className="border-indigo-100 dark:border-indigo-900 bg-indigo-50/50 dark:bg-indigo-900/10">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Weekly Submissions</CardTitle>
            <BarChart3 className="h-4 w-4 text-indigo-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-indigo-700 dark:text-indigo-400">{weekSubmissions || 0}</div>
          </CardContent>
        </Card>

        <Card className="border-purple-100 dark:border-purple-900 bg-purple-50/50 dark:bg-purple-900/10">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Submissions</CardTitle>
            <Users className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-700 dark:text-purple-400">{monthSubmissions || 0}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total PDFs Generated</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalDocs || 0}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Downloads</CardTitle>
            <Download className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalDownloads || 0}</div>
          </CardContent>
        </Card>

        <Card className="border-red-100 dark:border-red-900 bg-red-50/50 dark:bg-red-900/10">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-red-800 dark:text-red-300">Blocked Duplicates</CardTitle>
            <ShieldAlert className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600 dark:text-red-400">{dupAttempts || 0}</div>
          </CardContent>
        </Card>
      </div>

      <DashboardChartsClient 
        dailyData={dailyData} 
        monthlyData={monthlyData} 
        downloadsData={downloadsData} 
      />
    </div>
  );
}
