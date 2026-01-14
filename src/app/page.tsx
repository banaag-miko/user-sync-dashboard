import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="text-center space-y-6">
        <h1 className="text-6xl font-bold tracking-tight">
          User Sync Dashboard
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl">
          A full-stack application for synchronizing user data with external partner systems
        </p>
        <div className="pt-4">
          <Link href="/sync-dashboard">
            <Button size="lg" className="gap-2">
              Go to Dashboard
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}