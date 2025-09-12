"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  TrendingUp,
  Search,
  Filter,
  Facebook,
  Chrome,
  Instagram,
  Play,
  Pause,
  Settings,
  Eye,
  AlertTriangle,
  Target,
} from "lucide-react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import Link from "next/link"

// Mock campaign data
const campaigns = [
  {
    id: 1,
    name: "Summer Sale 2024",
    platform: "facebook",
    status: "active",
    health: "healthy",
    spend: 12500,
    budget: 15000,
    impressions: 245000,
    clicks: 6860,
    conversions: 142,
    ctr: 2.8,
    cpc: 1.82,
    roas: 4.2,
    created: "2024-01-15",
    lastOptimized: "2 hours ago",
  },
  {
    id: 2,
    name: "New Collection Launch",
    platform: "google",
    status: "active",
    health: "warning",
    spend: 8900,
    budget: 10000,
    impressions: 189000,
    clicks: 3591,
    conversions: 87,
    ctr: 1.9,
    cpc: 2.48,
    roas: 3.8,
    created: "2024-01-20",
    lastOptimized: "1 day ago",
  },
  {
    id: 3,
    name: "Brand Awareness Q1",
    platform: "instagram",
    status: "active",
    health: "critical",
    spend: 6200,
    budget: 8000,
    impressions: 156000,
    clicks: 1872,
    conversions: 23,
    ctr: 1.2,
    cpc: 3.31,
    roas: 2.1,
    created: "2024-01-10",
    lastOptimized: "3 days ago",
  },
  {
    id: 4,
    name: "Retargeting Campaign",
    platform: "facebook",
    status: "active",
    health: "healthy",
    spend: 4300,
    budget: 5000,
    impressions: 98000,
    clicks: 3332,
    conversions: 89,
    ctr: 3.4,
    cpc: 1.29,
    roas: 5.6,
    created: "2024-01-25",
    lastOptimized: "5 hours ago",
  },
  {
    id: 5,
    name: "Holiday Promotion",
    platform: "google",
    status: "paused",
    health: "healthy",
    spend: 3100,
    budget: 4000,
    impressions: 67000,
    clicks: 1407,
    conversions: 34,
    ctr: 2.1,
    cpc: 2.2,
    roas: 3.2,
    created: "2024-01-05",
    lastOptimized: "1 week ago",
  },
]

const performanceData = [
  { date: "Jan 1", impressions: 45000, clicks: 1260, conversions: 32 },
  { date: "Jan 8", impressions: 52000, clicks: 1456, conversions: 38 },
  { date: "Jan 15", impressions: 48000, clicks: 1344, conversions: 35 },
  { date: "Jan 22", impressions: 58000, clicks: 1624, conversions: 42 },
  { date: "Jan 29", impressions: 61000, clicks: 1708, conversions: 45 },
  { date: "Feb 5", impressions: 55000, clicks: 1540, conversions: 41 },
]

export default function CampaignsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [platformFilter, setPlatformFilter] = useState("all")
  const [selectedCampaign, setSelectedCampaign] = useState<number | null>(null)

  const filteredCampaigns = campaigns.filter((campaign) => {
    const matchesSearch = campaign.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || campaign.status === statusFilter
    const matchesPlatform = platformFilter === "all" || campaign.platform === platformFilter
    return matchesSearch && matchesStatus && matchesPlatform
  })

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case "facebook":
        return <Facebook className="h-4 w-4 text-blue-600" />
      case "google":
        return <Chrome className="h-4 w-4 text-green-600" />
      case "instagram":
        return <Instagram className="h-4 w-4 text-pink-600" />
      default:
        return null
    }
  }

  const getHealthBadge = (health: string) => {
    switch (health) {
      case "healthy":
        return <Badge className="bg-primary/10 text-primary border-primary/20">Healthy</Badge>
      case "warning":
        return <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">Warning</Badge>
      case "critical":
        return <Badge className="bg-destructive/10 text-destructive border-destructive/20">Critical</Badge>
      default:
        return null
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-primary/10 text-primary border-primary/20">Active</Badge>
      case "paused":
        return <Badge variant="secondary">Paused</Badge>
      case "ended":
        return <Badge variant="outline">Ended</Badge>
      default:
        return null
    }
  }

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
              <Link href="/campaigns" className="text-foreground font-medium">
                Campaigns
              </Link>
              <Link href="/recommendations" className="text-muted-foreground hover:text-foreground transition-colors">
                Recommendations
              </Link>
              <Link href="/alerts" className="text-muted-foreground hover:text-foreground transition-colors">
                Alerts
              </Link>
            </nav>

            <div className="flex items-center space-x-4">
              <Button>
                <Target className="h-4 w-4 mr-2" />
                Create Campaign
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Campaign Management</h1>
          <p className="text-muted-foreground">Monitor and optimize your advertising campaigns across all platforms</p>
        </div>

        {/* Filters */}
        <Card className="border-border mb-6">
          <CardContent className="pt-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search campaigns..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-background"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full sm:w-32 bg-background">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="paused">Paused</SelectItem>
                  <SelectItem value="ended">Ended</SelectItem>
                </SelectContent>
              </Select>
              <Select value={platformFilter} onValueChange={setPlatformFilter}>
                <SelectTrigger className="w-full sm:w-32 bg-background">
                  <SelectValue placeholder="Platform" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Platforms</SelectItem>
                  <SelectItem value="facebook">Facebook</SelectItem>
                  <SelectItem value="google">Google</SelectItem>
                  <SelectItem value="instagram">Instagram</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                More Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Campaign List */}
        <div className="grid grid-cols-1 gap-6">
          {filteredCampaigns.map((campaign) => {
            const spendPercentage = (campaign.spend / campaign.budget) * 100
            const isSelected = selectedCampaign === campaign.id

            return (
              <Card
                key={campaign.id}
                className={`border-border cursor-pointer transition-all hover:shadow-md ${
                  isSelected ? "ring-2 ring-primary" : ""
                }`}
                onClick={() => setSelectedCampaign(isSelected ? null : campaign.id)}
              >
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      {getPlatformIcon(campaign.platform)}
                      <div>
                        <h3 className="font-semibold text-lg">{campaign.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          Created {campaign.created} • Last optimized {campaign.lastOptimized}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {getHealthBadge(campaign.health)}
                      {getStatusBadge(campaign.status)}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 mb-4">
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Spend / Budget</p>
                      <p className="font-semibold">
                        ₹{campaign.spend.toLocaleString()} / ₹{campaign.budget.toLocaleString()}
                      </p>
                      <Progress value={spendPercentage} className="h-1 mt-1" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Impressions</p>
                      <p className="font-semibold">{campaign.impressions.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Clicks</p>
                      <p className="font-semibold">{campaign.clicks.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">CTR</p>
                      <p className="font-semibold">{campaign.ctr}%</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">CPC</p>
                      <p className="font-semibold">₹{campaign.cpc}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">ROAS</p>
                      <p className="font-semibold text-primary">{campaign.roas}x</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Conversions</p>
                      <p className="font-semibold">{campaign.conversions}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Button size="sm" variant="outline">
                        <Eye className="h-3 w-3 mr-1" />
                        View Details
                      </Button>
                      <Button size="sm" variant="outline">
                        <Settings className="h-3 w-3 mr-1" />
                        Edit
                      </Button>
                    </div>
                    <div className="flex items-center gap-2">
                      {campaign.status === "active" ? (
                        <Button size="sm" variant="outline">
                          <Pause className="h-3 w-3 mr-1" />
                          Pause
                        </Button>
                      ) : (
                        <Button size="sm" variant="outline">
                          <Play className="h-3 w-3 mr-1" />
                          Resume
                        </Button>
                      )}
                    </div>
                  </div>

                  {/* Expanded Details */}
                  {isSelected && (
                    <div className="mt-6 pt-6 border-t border-border">
                      <Tabs defaultValue="performance" className="w-full">
                        <TabsList className="grid w-full grid-cols-3">
                          <TabsTrigger value="performance">Performance</TabsTrigger>
                          <TabsTrigger value="audience">Audience</TabsTrigger>
                          <TabsTrigger value="recommendations">AI Recommendations</TabsTrigger>
                        </TabsList>
                        <TabsContent value="performance" className="mt-4">
                          <div className="h-64">
                            <ResponsiveContainer width="100%" height="100%">
                              <LineChart data={performanceData}>
                                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                                <XAxis dataKey="date" className="text-xs" />
                                <YAxis className="text-xs" />
                                <Tooltip
                                  contentStyle={{
                                    backgroundColor: "hsl(var(--card))",
                                    border: "1px solid hsl(var(--border))",
                                    borderRadius: "8px",
                                  }}
                                />
                                <Line
                                  type="monotone"
                                  dataKey="impressions"
                                  stroke="hsl(var(--primary))"
                                  strokeWidth={2}
                                />
                                <Line type="monotone" dataKey="clicks" stroke="hsl(var(--secondary))" strokeWidth={2} />
                                <Line
                                  type="monotone"
                                  dataKey="conversions"
                                  stroke="hsl(var(--accent))"
                                  strokeWidth={2}
                                />
                              </LineChart>
                            </ResponsiveContainer>
                          </div>
                        </TabsContent>
                        <TabsContent value="audience" className="mt-4">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Card className="border-border">
                              <CardHeader>
                                <CardTitle className="text-sm">Top Performing Demographics</CardTitle>
                              </CardHeader>
                              <CardContent>
                                <div className="space-y-3">
                                  <div className="flex justify-between items-center">
                                    <span className="text-sm">Women 25-34</span>
                                    <span className="text-sm font-semibold">4.8x ROAS</span>
                                  </div>
                                  <div className="flex justify-between items-center">
                                    <span className="text-sm">Men 35-44</span>
                                    <span className="text-sm font-semibold">3.2x ROAS</span>
                                  </div>
                                  <div className="flex justify-between items-center">
                                    <span className="text-sm">Women 18-24</span>
                                    <span className="text-sm font-semibold">2.9x ROAS</span>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                            <Card className="border-border">
                              <CardHeader>
                                <CardTitle className="text-sm">Geographic Performance</CardTitle>
                              </CardHeader>
                              <CardContent>
                                <div className="space-y-3">
                                  <div className="flex justify-between items-center">
                                    <span className="text-sm">Mumbai</span>
                                    <span className="text-sm font-semibold">₹1.82 CPC</span>
                                  </div>
                                  <div className="flex justify-between items-center">
                                    <span className="text-sm">Delhi</span>
                                    <span className="text-sm font-semibold">₹2.14 CPC</span>
                                  </div>
                                  <div className="flex justify-between items-center">
                                    <span className="text-sm">Bangalore</span>
                                    <span className="text-sm font-semibold">₹1.95 CPC</span>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          </div>
                        </TabsContent>
                        <TabsContent value="recommendations" className="mt-4">
                          <div className="space-y-4">
                            <Card className="border-primary/20 bg-primary/5">
                              <CardContent className="pt-4">
                                <div className="flex items-start gap-3">
                                  <Target className="h-5 w-5 text-primary mt-0.5" />
                                  <div className="flex-1">
                                    <h4 className="font-semibold text-primary mb-1">
                                      Increase Budget for Top Audience
                                    </h4>
                                    <p className="text-sm text-muted-foreground mb-3">
                                      Women 25-34 segment is performing 40% better than average. Increasing budget by
                                      ₹2,000 could generate ₹9,600 additional revenue.
                                    </p>
                                    <div className="flex items-center gap-2">
                                      <Button size="sm">Implement Now</Button>
                                      <Button size="sm" variant="outline">
                                        Learn More
                                      </Button>
                                    </div>
                                  </div>
                                  <Badge className="bg-primary text-primary-foreground">High Impact</Badge>
                                </div>
                              </CardContent>
                            </Card>

                            <Card className="border-yellow-200 bg-yellow-50">
                              <CardContent className="pt-4">
                                <div className="flex items-start gap-3">
                                  <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
                                  <div className="flex-1">
                                    <h4 className="font-semibold text-yellow-800 mb-1">
                                      Pause Underperforming Placements
                                    </h4>
                                    <p className="text-sm text-muted-foreground mb-3">
                                      Instagram Stories placement has 60% higher CPC and 30% lower conversion rate.
                                      Pausing could save ₹1,200/week.
                                    </p>
                                    <div className="flex items-center gap-2">
                                      <Button size="sm" variant="outline">
                                        Pause Placement
                                      </Button>
                                      <Button size="sm" variant="ghost">
                                        Review Data
                                      </Button>
                                    </div>
                                  </div>
                                  <Badge variant="secondary">Medium Impact</Badge>
                                </div>
                              </CardContent>
                            </Card>
                          </div>
                        </TabsContent>
                      </Tabs>
                    </div>
                  )}
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )
}
