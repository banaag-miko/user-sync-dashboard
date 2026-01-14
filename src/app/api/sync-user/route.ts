import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { SyncUserResponse } from '@/types';

export async function POST(request: NextRequest) {
  try {
    // Parse request body
    const body = await request.json();
    const { userId } = body;

    // Validate input
    if (!userId || typeof userId !== 'number') {
      return NextResponse.json<SyncUserResponse>(
        {
          success: false,
          message: 'Invalid user ID',
          error: 'User ID must be a valid number',
        },
        { status: 400 }
      );
    }

    // Check if user exists
    const { data: existingUser, error: fetchError } = await supabase
      .from('users')
      .select('*')
      .eq('id', userId)
      .single();

    if (fetchError || !existingUser) {
      return NextResponse.json<SyncUserResponse>(
        {
          success: false,
          message: 'User not found',
          error: 'The specified user does not exist',
        },
        { status: 404 }
      );
    }

    // Check if already synced
    if (existingUser.synced_at) {
      return NextResponse.json<SyncUserResponse>(
        {
          success: false,
          message: 'User already synced',
          error: 'This user has already been synchronized',
        },
        { status: 400 }
      );
    }

    // Simulate external API call (1-2 seconds delay)
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Simulate potential external API failure (5% chance)
    if (Math.random() < 0.05) {
      throw new Error('External API service temporarily unavailable');
    }

    // Update user's synced_at timestamp
    const { data: updatedUser, error: updateError } = await supabase
      .from('users')
      .update({ synced_at: new Date().toISOString() })
      .eq('id', userId)
      .select()
      .single();

    if (updateError) {
      throw new Error(`Database update failed: ${updateError.message}`);
    }

    return NextResponse.json<SyncUserResponse>(
      {
        success: true,
        message: 'User synchronized successfully',
        user: updatedUser,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Sync error:', error);
    
    return NextResponse.json<SyncUserResponse>(
      {
        success: false,
        message: 'Synchronization failed',
        error: error instanceof Error ? error.message : 'Unknown error occurred',
      },
      { status: 500 }
    );
  }
}

// Optional: Add GET endpoint for health check
export async function GET() {
  return NextResponse.json(
    {
      status: 'ok',
      endpoint: '/api/sync-user',
      methods: ['POST'],
    },
    { status: 200 }
  );
}