'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Zap, Rocket, Sparkles, Crown, Loader2 } from "lucide-react";
import { useRouter } from 'next/navigation';
import { toast } from '@/components/ui/use-toast';

// Stripe price IDs for each plan (replace with your actual price IDs)
const PRICE_IDS = {
  freemium: 'price_123', // This is just a placeholder
  smb: 'price_456',      // Replace with your actual price ID
  growth: 'price_789',   // Replace with your actual price ID
} as const;

// Mock user email - in a real app, get this from your auth context
const MOCK_USER_EMAIL = 'customer@example.com';

const pricingPlans = [
  {
    id: 'freemium',
    name: 'Freemium',
    price: '$0',
    period: 'forever',
    description: 'Perfect for getting started',
    features: [
      'Basic campaign monitoring',
      '1 social media account',
      'Daily performance reports',
      'Email support (48h)'
    ],
    cta: 'Get Started',
    popular: false,
    icon: Zap,
    priceId: PRICE_IDS.freemium,
    isFree: true
  },
  {
    id: 'smb',
    name: 'SMB',
    price: '$99',
    period: 'per month',
    description: 'For growing businesses',
    features: [
      'Everything in Freemium',
      'Up to 5 social accounts',
      'Real-time alerts',
      'Basic AI recommendations',
      'Priority support (24h)'
    ],
    cta: 'Start Free Trial',
    popular: true,
    icon: Rocket,
    priceId: PRICE_IDS.smb,
    isFree: false
  },
  {
    id: 'growth',
    name: 'Growth',
    price: '$299',
    period: 'per month',
    description: 'For scaling businesses',
    features: [
      'Everything in SMB',
      'Up to 20 social accounts',
      'Advanced AI optimization',
      'Custom reporting',
      'Dedicated account manager',
      '24/7 priority support'
    ],
    cta: 'Start Free Trial',
    popular: false,
    icon: Sparkles,
    priceId: PRICE_IDS.growth,
    isFree: false
  },
  {
    id: 'agency',
    name: 'Agency',
    price: 'Custom',
    period: 'tailored',
    description: 'For marketing agencies',
    features: [
      'Unlimited social accounts',
      'White-label reporting',
      'Custom integrations',
      'Dedicated support team',
      'API access',
      'Custom AI training',
      'Team collaboration tools'
    ],
    cta: 'Contact Sales',
    popular: false,
    icon: Crown,
    isFree: false
  }
];

async function handleCheckout(planId: string, isFree: boolean = false, router: any) {
  if (isFree) {
    // Handle free plan signup
    router.push('/auth/signup');
    return;
  }

  try {
    // Call your API route to create the Checkout Session
    const response = await fetch('/api/stripe', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        priceId: PRICE_IDS[planId as keyof typeof PRICE_IDS],
        customerEmail: MOCK_USER_EMAIL, // In a real app, get from auth context
      }),
    });

    const session = await response.json();

    if (session.error) {
      throw new Error(session.error);
    }

    // Redirect to Stripe Checkout
    const stripe = await import('@/lib/stripe').then(m => m.default);
    if (!stripe) throw new Error('Stripe failed to initialize');
    
    const { error } = await stripe.redirectToCheckout({
      sessionId: session.sessionId,
    });

    if (error) {
      throw error;
    }
  } catch (error) {
    console.error('Error:', error);
    toast({
      title: 'Error',
      description: 'Failed to initiate checkout. Please try again.',
      variant: 'destructive',
    });
  }
}

export default function PricingPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState<string | null>(null);

  const handleButtonClick = async (planId: string, isFree: boolean = false) => {
    if (isFree) {
      router.push('/auth/signup');
      return;
    }

    setIsLoading(planId);
    try {
      await handleCheckout(planId, isFree, router);
    } finally {
      setIsLoading(null);
    }
  };

  return (
    <div className="py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">Simple, Transparent Pricing</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose the perfect plan for your business needs. Start with a 14-day free trial, no credit card required.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {pricingPlans.map((plan) => (
            <Card 
              key={plan.name}
              className={`relative overflow-hidden ${plan.popular ? 'border-2 border-primary' : ''}`}
            >
              {plan.popular && (
                <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs font-medium px-3 py-1 rounded-bl-md">
                  Most Popular
                </div>
              )}
              <CardHeader>
                <div className="flex items-center gap-2 mb-2">
                  <plan.icon className="h-6 w-6 text-primary" />
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  {plan.period !== 'custom' && (
                    <span className="text-muted-foreground">/{plan.period}</span>
                  )}
                </div>
                <CardDescription>{plan.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-center">
                      <Check className="h-4 w-4 text-green-500 mr-2" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button 
                  onClick={() => handleButtonClick(plan.id, plan.isFree)}
                  disabled={isLoading === plan.id}
                  className={`w-full ${plan.popular ? 'bg-primary' : 'bg-secondary'}`}
                  size="lg"
                >
                  {isLoading === plan.id ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    plan.cta
                  )}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <h2 className="text-2xl font-semibold mb-4">Need help choosing the right plan?</h2>
          <p className="text-muted-foreground mb-6">
            Our team is here to help you find the perfect solution for your business.
          </p>
          <Button 
            variant="outline" 
            onClick={() => window.location.href = '/contact'}
          >
            Contact Sales
          </Button>
        </div>
      </div>
    </div>
  );
}
