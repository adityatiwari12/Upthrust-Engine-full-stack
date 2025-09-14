'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Quote } from "lucide-react";
import Link from "next/link";

const caseStudies = [
  {
    id: 1,
    company: "Bloom & Grow",
    industry: "E-commerce",
    logo: "/placeholder-logo.png",
    challenge: "Struggled with high customer acquisition costs and low ROAS.",
    solution: "Implemented AI-driven campaign optimization and real-time bidding adjustments.",
    results: [
      { metric: "+45%", label: "Increase in ROAS" },
      { metric: "-32%", label: "Reduction in CAC" },
      { metric: "3.5x", label: "More conversions" },
    ],
    testimonial: "Upthrust Engine transformed our digital marketing. We're seeing better results with less effort.",
    author: "Sarah Johnson",
    role: "Marketing Director"
  },
  {
    id: 2,
    company: "TechTonic",
    industry: "SaaS",
    logo: "/placeholder-logo.png",
    challenge: "Needed to scale paid campaigns efficiently across multiple platforms.",
    solution: "Automated campaign management with cross-platform optimization.",
    results: [
      { metric: "+68%", label: "More leads" },
      { metric: "-40%", label: "Lower CPL" },
      { metric: "2.8x", label: "Faster growth" },
    ],
    testimonial: "The AI recommendations have been a game-changer for our lead generation efforts.",
    author: "Michael Chen",
    role: "Growth Lead"
  },
  {
    id: 3,
    company: "Urban Eats",
    industry: "Food Delivery",
    logo: "/placeholder-logo.png",
    challenge: "Inefficient ad spend with inconsistent performance.",
    solution: "Real-time performance monitoring and automated budget allocation.",
    results: [
      { metric: "+52%", label: "Higher CTR" },
      { metric: "-28%", label: "Lower CPC" },
      { metric: "4.1x", label: "ROI increase" },
    ],
    testimonial: "We've never seen such consistent performance from our ad spend before.",
    author: "Emily Rodriguez",
    role: "Head of Marketing"
  }
];

const testimonials = [
  {
    id: 1,
    quote: "The AI optimization has saved us countless hours and significantly improved our campaign performance.",
    author: "Alex Turner",
    company: "GrowthHackers Inc.",
    logo: "/placeholder-logo.png"
  },
  {
    id: 2,
    quote: "Since implementing Upthrust, we've seen a 60% improvement in our marketing efficiency.",
    author: "Jamie Smith",
    company: "DigitalWave",
    logo: "/placeholder-logo.png"
  },
  {
    id: 3,
    quote: "The real-time alerts alone have been worth the investment. We catch issues before they impact performance.",
    author: "Taylor Wilson",
    company: "MarketMovers",
    logo: "/placeholder-logo.png"
  }
];

export default function SuccessStoriesPage() {
  return (
    <div>
      {/* Hero Section */}
      <div className="bg-gradient-to-b from-primary/5 to-background py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-foreground mb-4">Success Stories</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            See how businesses like yours are achieving remarkable results with Upthrust Engine
          </p>
        </div>
      </div>

      {/* Case Studies */}
      <div className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Featured Case Studies</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {caseStudies.map((study) => (
              <Card key={study.id} className="h-full flex flex-col">
                <CardHeader>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center">
                      <img src={study.logo} alt={study.company} className="w-8 h-8" />
                    </div>
                    <div>
                      <CardTitle>{study.company}</CardTitle>
                      <CardDescription>{study.industry}</CardDescription>
                    </div>
                  </div>
                  
                  <div className="space-y-2 mt-4">
                    <div>
                      <h4 className="font-medium">Challenge</h4>
                      <p className="text-sm text-muted-foreground">{study.challenge}</p>
                    </div>
                    <div>
                      <h4 className="font-medium">Solution</h4>
                      <p className="text-sm text-muted-foreground">{study.solution}</p>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="flex-1">
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    {study.results.map((result, index) => (
                      <div key={index} className="text-center">
                        <div className="text-2xl font-bold text-primary">{result.metric}</div>
                        <div className="text-xs text-muted-foreground">{result.label}</div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="bg-muted/50 p-4 rounded-lg">
                    <Quote className="h-4 w-4 text-muted-foreground mb-2" />
                    <p className="text-sm italic mb-2">"{study.testimonial}"</p>
                    <p className="text-sm font-medium">{study.author}</p>
                    <p className="text-xs text-muted-foreground">{study.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonials Slider */}
      <div className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">What Our Customers Say</h2>
          
          <div className="relative max-w-4xl mx-auto">
            <div className="overflow-hidden">
              <div className="flex transition-transform duration-300 ease-in-out">
                {testimonials.map((testimonial) => (
                  <div key={testimonial.id} className="min-w-full px-4">
                    <div className="bg-background p-8 rounded-xl shadow-sm">
                      <Quote className="h-8 w-8 text-primary/30 mb-4" />
                      <p className="text-lg mb-6">"{testimonial.quote}"</p>
                      <div className="flex items-center">
                        <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mr-4">
                          <img src={testimonial.logo} alt={testimonial.company} className="w-8 h-8" />
                        </div>
                        <div>
                          <p className="font-medium">{testimonial.author}</p>
                          <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Navigation dots */}
            <div className="flex justify-center mt-8 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`w-3 h-3 rounded-full ${index === 0 ? 'bg-primary' : 'bg-muted'}`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-20 bg-primary/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Start Your Own Growth Story</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Join thousands of businesses that trust Upthrust Engine to power their growth
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
              Start Free Trial
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline">
              Contact Sales
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
