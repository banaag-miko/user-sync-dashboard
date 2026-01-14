import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('❌ Missing environment variables');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function resetSyncStatus() {
  console.log('🔄 Resetting sync status...\n');

  // Reset specific users to unsynced
  const usersToUnsync = ['Alice Johnson', 'Charlie Brown', 'Diana Prince'];
  
  const { error: unsyncError } = await supabase
    .from('users')
    .update({ synced_at: null })
    .in('name', usersToUnsync);

  if (unsyncError) {
    console.error('❌ Error resetting unsynced users:', unsyncError.message);
    process.exit(1);
  }

  // Set specific users as synced
  const usersToSync = [
    { name: 'Bob Smith', synced_at: '2024-01-10T10:30:00.000Z' },
    { name: 'Eve Wilson', synced_at: '2024-01-12T14:45:00.000Z' },
  ];

  for (const user of usersToSync) {
    const { error } = await supabase
      .from('users')
      .update({ synced_at: user.synced_at })
      .eq('name', user.name);

    if (error) {
      console.error(`❌ Error syncing ${user.name}:`, error.message);
    }
  }

  // Verify the reset
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .order('id', { ascending: true });

  if (error) {
    console.error('❌ Error fetching users:', error.message);
    process.exit(1);
  }

  console.log('✅ Sync status reset completed\n');
  console.log('📋 Current status:');
  data?.forEach((user) => {
    const status = user.synced_at ? '✓ Synced' : '○ Not Synced';
    console.log(`  ${status} - ${user.name} (${user.email})`);
  });

  console.log('\n🎉 Reset completed successfully!');
}

resetSyncStatus().catch((error) => {
  console.error('❌ Unexpected error:', error);
  process.exit(1);
});