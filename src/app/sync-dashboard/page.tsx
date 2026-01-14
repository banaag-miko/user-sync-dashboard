import { supabase } from '@/lib/supabase';
import { User } from '@/types';
import UserSyncTable from '@/components/UserSyncTable';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

async function getUsers(): Promise<User[]> {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .order('id', { ascending: true });

  if (error) {
    console.error('Error fetching users:', error);
    throw new Error('Failed to fetch users');
  }

  return data || [];
}

export default async function SyncDashboard() {
  const users = await getUsers();
  return (
    <div className="container mx-auto py-10">
      <div className="mb-8">
        <h1 className="text-4xl font-bold tracking-tight">User Sync Dashboard</h1>
        <p className="text-muted-foreground mt-2">
          Manage and synchronize user data with external partner systems
        </p>
      </div>
      <UserSyncTable initialUsers={users} />
    </div>
  );
}