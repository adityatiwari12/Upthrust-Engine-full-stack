'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Loader2, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function SuccessPage() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get('session_id');
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [message, setMessage] = useState('Verifying your payment...');

  useEffect(() => {
    if (!sessionId) {
      setStatus('error');
      setMessage('No session ID found. Please check your email for confirmation.');
      return;
    }

    // In a real app, you would verify the session with your backend here
    // For now, we'll just simulate a successful verification
    const timer = setTimeout(() => {
      setStatus('success');
      setMessage('Your payment was successful! Your subscription is now active.');
    }, 2000);

    return () => clearTimeout(timer);
  }, [sessionId]);

  return (
    <div className="min-h-[60vh] flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full space-y-6 text-center">
        {status === 'loading' ? (
          <div className="flex flex-col items-center justify-center">
            <Loader2 className="h-12 w-12 text-primary animate-spin mb-4" />
            <h1 className="text-2xl font-bold">Processing your payment</h1>
            <p className="text-muted-foreground mt-2">{message}</p>
          </div>
        ) : status === 'success' ? (
          <div className="flex flex-col items-center justify-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <CheckCircle className="h-10 w-10 text-green-600" />
            </div>
            <h1 className="text-2xl font-bold">Payment Successful!</h1>
            <p className="text-muted-foreground mt-2">{message}</p>
            <div className="mt-8 space-x-4">
              <Button asChild>
                <Link href="/dashboard">Go to Dashboard</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/pricing">View Plans</Link>
              </Button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-10 w-10 text-red-600"
              >
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="15" y1="9" x2="9" y2="15"></line>
                <line x1="9" y1="9" x2="15" y2="15"></line>
              </svg>
            </div>
            <h1 className="text-2xl font-bold">Payment Failed</h1>
            <p className="text-muted-foreground mt-2">{message}</p>
            <div className="mt-8 space-x-4">
              <Button variant="outline" asChild>
                <Link href="/pricing">Try Again</Link>
              </Button>
              <Button variant="ghost" asChild>
                <Link href="/contact">Contact Support</Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
