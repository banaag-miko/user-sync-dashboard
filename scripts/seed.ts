import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import * as path from 'path';

// Load environment variables
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('❌ Error: Missing Supabase environment variables');
  console.error('Please ensure NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY are set in .env.local');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

// Seed data
const seedUsers = [
  {
    name: 'Alice Johnson',
    email: 'alice@example.com',
    synced_at: null,
  },
  {
    name: 'Bob Smith',
    email: 'bob@example.com',
    synced_at: '2024-01-10T10:30:00.000Z',
  },
  {
    name: 'Charlie Brown',
    email: 'charlie@example.com',
    synced_at: null,
  },
  {
    name: 'Diana Prince',
    email: 'diana@example.com',
    synced_at: null,
  },
  {
    name: 'Eve Wilson',
    email: 'eve@example.com',
    synced_at: '2024-01-12T14:45:00.000Z',
  },
];

async function clearTable() {
  console.log('🗑️  Clearing existing data...');
  const { error } = await supabase.from('users').delete().neq('id', 0);
  
  if (error) {
    console.error('❌ Error clearing table:', error.message);
    return false;
  }
  
  console.log('✅ Existing data cleared');
  return true;
}

async function seedDatabase() {
  console.log('🌱 Starting database seeding...\n');

  // Clear existing data
  const cleared = await clearTable();
  if (!cleared) {
    process.exit(1);
  }

  // Insert seed data
  console.log('📊 Inserting seed data...');
  const { data, error } = await supabase
    .from('users')
    .insert(seedUsers)
    .select();

  if (error) {
    console.error('❌ Error inserting data:', error.message);
    process.exit(1);
  }

  console.log(`✅ Successfully inserted ${data?.length} users\n`);

  // Display seeded data
  console.log('📋 Seeded users:');
  data?.forEach((user) => {
    const status = user.synced_at ? '✓ Synced' : '○ Not Synced';
    console.log(`  ${status} - ${user.name} (${user.email})`);
  });

  console.log('\n🎉 Database seeding completed successfully!');
}

// Run the seeder
seedDatabase()
  .catch((error) => {
    console.error('❌ Unexpected error:', error);
    process.exit(1);
  });