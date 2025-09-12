"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  TrendingUp,
  Target,
  CheckCircle,
  Clock,
  DollarSign,
  Zap,
  ArrowRight,
  Lightbulb,
  Shield,
  BarChart3,
} from "lucide-react"
import Link from "next/link"

// Mock recommendations data
const recommendations = [
  {
    id: 1,
    type: "budget",
    priority: "high",
    title: "Increase Budget for High-Performing Campaign",
    description:
      "Summer Sale campaign is performing 40% above target ROAS. Increasing budget by ₹5,000 could generate ₹20,000 additional revenue.",
    impact: "₹15,000 potential revenue",
    confidence: 92,
    campaign: "Summer Sale 2024",
    platform: "Facebook",
    timeToImplement: "2 minutes",
    category: "Growth Opportunity",
    status: "pending",
    createdAt: "2 hours ago",
  },
  {
    id: 2,
    type: "audience",
    priority: "high",
    title: "Pause Underperforming Audience Segment",
    description:
      "Men 45-54 segment has 60% higher CPC and 40% lower conversion rate. Pausing this segment could save ₹3,200/week.",
    impact: "₹3,200/week savings",
    confidence: 88,
    campaign: "New Collection Launch",
    platform: "Google Ads",
    timeToImplement: "1 minute",
    category: "Cost Optimization",
    status: "pending",
    createdAt: "4 hours ago",
  },
  {
    id: 3,
    type: "schedule",
    priority: "medium",
    title: "Optimize Ad Schedule",
    description:
      "Performance data shows 25% higher conversion rates between 7-9 PM. Shifting budget to these hours could improve efficiency.",
    impact: "₹1,800/month savings",
    confidence: 76,
    campaign: "Brand Awareness Q1",
    platform: "Instagram",
    timeToImplement: "3 minutes",
    category: "Timing Optimization",
    status: "pending",
    createdAt: "1 day ago",
  },
  {
    id: 4,
    type: "creative",
    priority: "medium",
    title: "Update Creative Assets",
    description:
      "Current ad creative has been running for 3 weeks and showing signs of fatigue. CTR has dropped by 15%.",
    impact: "₹2,100/month improvement",
    confidence: 71,
    campaign: "Retargeting Campaign",
    platform: "Facebook",
    timeToImplement: "15 minutes",
    category: "Creative Refresh",
    status: "pending",
    createdAt: "2 days ago",
  },
  {
    id: 5,
    type: "budget",
    priority: "low",
    title: "Reallocate Budget Between Campaigns",
    description:
      "Holiday Promotion has excess budget while Summer Sale is budget-constrained. Reallocating ₹2,000 could improve overall performance.",
    impact: "₹800/month improvement",
    confidence: 65,
    campaign: "Multiple Campaigns",
    platform: "Multiple",
    timeToImplement: "5 minutes",
    category: "Budget Optimization",
    status: "pending",
    createdAt: "3 days ago",
  },
]

const implementedRecommendations = [
  {
    id: 6,
    title: "Paused Low-Quality Placements",
    description: "Removed Instagram Stories placement from Brand Awareness campaign",
    impact: "₹2,300 saved",
    implementedAt: "Yesterday",
    campaign: "Brand Awareness Q1",
  },
  {
    id: 7,
    title: "Increased Budget for Top Performer",
    description: "Added ₹3,000 budget to Retargeting campaign",
    impact: "₹12,000 additional revenue",
    implementedAt: "2 days ago",
    campaign: "Retargeting Campaign",
  },
]

export default function RecommendationsPage() {
  const [selectedTab, setSelectedTab] = useState("pending")
  const [implementingId, setImplementingId] = useState<number | null>(null)

  const handleImplement = async (id: number) => {
    setImplementingId(id)
    // Simulate implementation
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setImplementingId(null)
    // In a real app, you would update the recommendation status
  }

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "high":
        return <Badge className="bg-destructive/10 text-destructive border-destructive/20">High Priority</Badge>
      case "medium":
        return <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">Medium Priority</Badge>
      case "low":
        return <Badge variant="secondary">Low Priority</Badge>
      default:
        return null
    }
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Growth Opportunity":
        return <TrendingUp className="h-5 w-5 text-primary" />
      case "Cost Optimization":
        return <DollarSign className="h-5 w-5 text-destructive" />
      case "Timing Optimization":
        return <Clock className="h-5 w-5 text-secondary" />
      case "Creative Refresh":
        return <Lightbulb className="h-5 w-5 text-accent" />
      case "Budget Optimization":
        return <BarChart3 className="h-5 w-5 text-muted-foreground" />
      default:
        return <Target className="h-5 w-5 text-muted-foreground" />
    }
  }

  const totalPotentialSavings = recommendations
    .filter((r) => r.impact.includes("savings"))
    .reduce((sum, r) => {
      const match = r.impact.match(/₹([\d,]+)/)
      return sum + (match ? Number.parseInt(match[1].replace(",", "")) : 0)
    }, 0)

  const totalPotentialRevenue = recommendations
    .filter((r) => r.impact.includes("revenue"))
    .reduce((sum, r) => {
      const match = r.impact.match(/₹([\d,]+)/)
      return sum + (match ? Number.parseInt(match[1].replace(",", "")) : 0)
    }, 0)

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="flex items-center justify-center w-8 h-8 bg-primary rounded-lg">
                <TrendingUp className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">Upthrust Engine</span>
            </div>

            <nav className="hidden md:flex items-center space-x-6">
              <Link href="/dashboard" className="text-muted-foreground hover:text-foreground transition-colors">
                Dashboard
              </Link>
              <Link href="/campaigns" className="text-muted-foreground hover:text-foreground transition-colors">
                Campaigns
              </Link>
              <Link href="/recommendations" className="text-foreground font-medium">
                Recommendations
              </Link>
              <Link href="/alerts" className="text-muted-foreground hover:text-foreground transition-colors">
                Alerts
              </Link>
            </nav>

            <div className="flex items-center space-x-4">
              <Badge className="bg-primary/10 text-primary border-primary/20">
                {recommendations.length} New Recommendations
              </Badge>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">AI Recommendations</h1>
          <p className="text-muted-foreground">
            Intelligent optimization suggestions powered by machine learning analysis of your campaign data
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="border-border">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Potential Monthly Savings</CardTitle>
              <DollarSign className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">₹{totalPotentialSavings.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">From {recommendations.length} recommendations</p>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Potential Revenue Increase</CardTitle>
              <TrendingUp className="h-4 w-4 text-secondary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-secondary">₹{totalPotentialRevenue.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">From growth opportunities</p>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Implementation Time</CardTitle>
              <Clock className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">26 min</div>
              <p className="text-xs text-muted-foreground">Total time to implement all</p>
            </CardContent>
          </Card>
        </div>

        {/* Recommendations Tabs */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="pending">Pending Recommendations ({recommendations.length})</TabsTrigger>
            <TabsTrigger value="implemented">Implemented ({implementedRecommendations.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="pending" className="mt-6">
            <div className="space-y-6">
              {recommendations.map((recommendation) => (
                <Card key={recommendation.id} className="border-border">
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start gap-3">
                        {getCategoryIcon(recommendation.category)}
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="font-semibold text-lg">{recommendation.title}</h3>
                            {getPriorityBadge(recommendation.priority)}
                          </div>
                          <p className="text-muted-foreground mb-3">{recommendation.description}</p>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span>Campaign: {recommendation.campaign}</span>
                            <span>Platform: {recommendation.platform}</span>
                            <span>Created: {recommendation.createdAt}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                      <div className="bg-primary/5 border border-primary/20 rounded-lg p-3">
                        <div className="flex items-center gap-2 mb-1">
                          <DollarSign className="h-4 w-4 text-primary" />
                          <span className="text-sm font-medium">Expected Impact</span>
                        </div>
                        <p className="font-semibold text-primary">{recommendation.impact}</p>
                      </div>

                      <div className="bg-secondary/5 border border-secondary/20 rounded-lg p-3">
                        <div className="flex items-center gap-2 mb-1">
                          <Shield className="h-4 w-4 text-secondary" />
                          <span className="text-sm font-medium">Confidence Score</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Progress value={recommendation.confidence} className="flex-1 h-2" />
                          <span className="font-semibold text-secondary">{recommendation.confidence}%</span>
                        </div>
                      </div>

                      <div className="bg-accent/5 border border-accent/20 rounded-lg p-3">
                        <div className="flex items-center gap-2 mb-1">
                          <Clock className="h-4 w-4 text-accent" />
                          <span className="text-sm font-medium">Time to Implement</span>
                        </div>
                        <p className="font-semibold text-accent">{recommendation.timeToImplement}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <Badge variant="outline">{recommendation.category}</Badge>
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm">
                          Learn More
                        </Button>
                        <Button
                          onClick={() => handleImplement(recommendation.id)}
                          disabled={implementingId === recommendation.id}
                          size="sm"
                        >
                          {implementingId === recommendation.id ? (
                            <>
                              <Zap className="h-3 w-3 mr-2 animate-spin" />
                              Implementing...
                            </>
                          ) : (
                            <>
                              Implement Now
                              <ArrowRight className="h-3 w-3 ml-2" />
                            </>
                          )}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="implemented" className="mt-6">
            <div className="space-y-4">
              {implementedRecommendations.map((recommendation) => (
                <Card key={recommendation.id} className="border-border bg-primary/5">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-primary mt-0.5" />
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-semibold">{recommendation.title}</h3>
                          <Badge className="bg-primary/10 text-primary border-primary/20">Implemented</Badge>
                        </div>
                        <p className="text-muted-foreground mb-2">{recommendation.description}</p>
                        <div className="flex items-center gap-4 text-sm">
                          <span className="text-primary font-medium">Impact: {recommendation.impact}</span>
                          <span className="text-muted-foreground">Campaign: {recommendation.campaign}</span>
                          <span className="text-muted-foreground">Implemented: {recommendation.implementedAt}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
