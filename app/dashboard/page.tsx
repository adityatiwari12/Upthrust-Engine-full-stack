"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Target,
  Zap,
  AlertTriangle,
  CheckCircle,
  Bell,
  Settings,
  User,
  Facebook,
  Chrome,
  Instagram,
  ArrowUpRight,
  Calendar,
  Filter,
} from "lucide-react"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import Link from "next/link"

// Mock data
const performanceData = [
  { date: "Jan 1", spend: 45000, saved: 2300, efficiency: 78 },
  { date: "Jan 8", spend: 42000, saved: 3100, efficiency: 82 },
  { date: "Jan 15", spend: 38000, saved: 4200, efficiency: 85 },
  { date: "Jan 22", spend: 35000, saved: 5100, efficiency: 87 },
  { date: "Jan 29", spend: 33000, saved: 6200, efficiency: 89 },
  { date: "Feb 5", spend: 31000, saved: 7300, efficiency: 91 },
]

const campaignData = [
  { name: "Summer Sale", platform: "facebook", spend: 12500, budget: 15000, roas: 4.2, status: "healthy", ctr: 2.8 },
  { name: "New Collection", platform: "google", spend: 8900, budget: 10000, roas: 3.8, status: "warning", ctr: 1.9 },
  {
    name: "Brand Awareness",
    platform: "instagram",
    spend: 6200,
    budget: 8000,
    roas: 2.1,
    status: "critical",
    ctr: 1.2,
  },
  { name: "Retargeting", platform: "facebook", spend: 4300, budget: 5000, roas: 5.6, status: "healthy", ctr: 3.4 },
  { name: "Holiday Promo", platform: "google", spend: 3100, budget: 4000, roas: 3.2, status: "healthy", ctr: 2.1 },
]

const platformDistribution = [
  { name: "Facebook", value: 45, color: "#1877F2" },
  { name: "Google", value: 35, color: "#4285F4" },
  { name: "Instagram", value: 20, color: "#E4405F" },
]

export default function DashboardPage() {
  const [timeRange, setTimeRange] = useState("30d")
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000)
    return () => clearInterval(timer)
  }, [])

  const totalSaved = 28300
  const efficiencyScore = 87
  const activeCampaigns = 5
  const totalSpend = 35000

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
              <Link href="/dashboard" className="text-foreground font-medium">
                Dashboard
              </Link>
              <Link href="/campaigns" className="text-muted-foreground hover:text-foreground transition-colors">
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
              <Button variant="ghost" size="sm" className="relative">
                <Bell className="h-4 w-4" />
                <span className="absolute -top-1 -right-1 h-3 w-3 bg-destructive rounded-full text-xs flex items-center justify-center text-white">
                  3
                </span>
              </Button>
              <Button variant="ghost" size="sm">
                <Settings className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <User className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Welcome back, Rajesh!</h1>
              <p className="text-muted-foreground">
                Fashion Forward Store • Last updated {currentTime.toLocaleTimeString()}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Select value={timeRange} onValueChange={setTimeRange}>
                <SelectTrigger className="w-32">
                  <Calendar className="h-4 w-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7d">Last 7 days</SelectItem>
                  <SelectItem value="30d">Last 30 days</SelectItem>
                  <SelectItem value="90d">Last 90 days</SelectItem>
                </SelectContent>
              </Select>
              <Button>
                <Filter className="h-4 w-4 mr-2" />
                Filters
              </Button>
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="border-border">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Money Saved This Month</CardTitle>
              <DollarSign className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">₹{totalSaved.toLocaleString()}</div>
              <div className="flex items-center text-xs text-muted-foreground">
                <TrendingUp className="h-3 w-3 mr-1 text-primary" />
                +23% from last month
              </div>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">AI Efficiency Score</CardTitle>
              <Target className="h-4 w-4 text-secondary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-secondary">{efficiencyScore}/100</div>
              <Progress value={efficiencyScore} className="mt-2 h-2" />
              <div className="flex items-center text-xs text-muted-foreground mt-1">
                <TrendingUp className="h-3 w-3 mr-1 text-secondary" />
                +5 points this week
              </div>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Campaigns</CardTitle>
              <Zap className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{activeCampaigns}</div>
              <div className="text-xs text-muted-foreground">2 optimized today</div>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Spend</CardTitle>
              <TrendingDown className="h-4 w-4 text-destructive" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹{totalSpend.toLocaleString()}</div>
              <div className="flex items-center text-xs text-muted-foreground">
                <TrendingDown className="h-3 w-3 mr-1 text-destructive" />
                -12% from last month
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card className="border-border">
            <CardHeader>
              <CardTitle>Performance Trends</CardTitle>
              <CardDescription>Money saved and efficiency over time</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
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
                    dataKey="saved"
                    stroke="hsl(var(--primary))"
                    strokeWidth={2}
                    name="Money Saved (₹)"
                  />
                  <Line
                    type="monotone"
                    dataKey="efficiency"
                    stroke="hsl(var(--secondary))"
                    strokeWidth={2}
                    name="Efficiency Score"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardHeader>
              <CardTitle>Platform Distribution</CardTitle>
              <CardDescription>Ad spend by platform</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={platformDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {platformDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex justify-center gap-4 mt-4">
                {platformDistribution.map((entry) => (
                  <div key={entry.name} className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.color }} />
                    <span className="text-sm text-muted-foreground">
                      {entry.name} ({entry.value}%)
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Campaign Overview */}
        <Card className="border-border mb-8">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Campaign Overview</CardTitle>
                <CardDescription>Performance summary of your active campaigns</CardDescription>
              </div>
              <Link href="/campaigns">
                <Button variant="outline" size="sm">
                  View All
                  <ArrowUpRight className="h-4 w-4 ml-2" />
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {campaignData.map((campaign, index) => {
                const spendPercentage = (campaign.spend / campaign.budget) * 100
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

                const getStatusBadge = (status: string) => {
                  switch (status) {
                    case "healthy":
                      return <Badge className="bg-primary/10 text-primary border-primary/20">Healthy</Badge>
                    case "warning":
                      return <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">Warning</Badge>
                    case "critical":
                      return (
                        <Badge className="bg-destructive/10 text-destructive border-destructive/20">Critical</Badge>
                      )
                    default:
                      return null
                  }
                }

                return (
                  <div key={index} className="flex items-center justify-between p-4 border border-border rounded-lg">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="flex items-center gap-2">
                        {getPlatformIcon(campaign.platform)}
                        <div>
                          <h4 className="font-semibold">{campaign.name}</h4>
                          <p className="text-sm text-muted-foreground">
                            ₹{campaign.spend.toLocaleString()} / ₹{campaign.budget.toLocaleString()}
                          </p>
                        </div>
                      </div>

                      <div className="flex-1 max-w-xs">
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span>Budget Usage</span>
                          <span>{spendPercentage.toFixed(0)}%</span>
                        </div>
                        <Progress value={spendPercentage} className="h-2" />
                      </div>
                    </div>

                    <div className="flex items-center gap-6">
                      <div className="text-center">
                        <div className="text-sm font-semibold">{campaign.roas}x</div>
                        <div className="text-xs text-muted-foreground">ROAS</div>
                      </div>
                      <div className="text-center">
                        <div className="text-sm font-semibold">{campaign.ctr}%</div>
                        <div className="text-xs text-muted-foreground">CTR</div>
                      </div>
                      {getStatusBadge(campaign.status)}
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity & Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="border-border">
            <CardHeader>
              <CardTitle>Recent Optimizations</CardTitle>
              <CardDescription>Latest AI recommendations implemented</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">Paused underperforming audience in "Summer Sale"</p>
                    <p className="text-xs text-muted-foreground">Saved ₹2,300 • 2 hours ago</p>
                  </div>
                  <CheckCircle className="h-4 w-4 text-primary" />
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-secondary rounded-full mt-2" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">Increased budget for "Retargeting" campaign</p>
                    <p className="text-xs text-muted-foreground">Projected +₹1,800 revenue • 5 hours ago</p>
                  </div>
                  <CheckCircle className="h-4 w-4 text-secondary" />
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">Optimized ad schedule for "New Collection"</p>
                    <p className="text-xs text-muted-foreground">Improved CTR by 0.8% • 1 day ago</p>
                  </div>
                  <CheckCircle className="h-4 w-4 text-accent" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Common tasks and shortcuts</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                <Link href="/recommendations">
                  <Button
                    variant="outline"
                    className="w-full h-auto p-4 flex flex-col items-center gap-2 bg-transparent"
                  >
                    <Target className="h-6 w-6 text-primary" />
                    <span className="text-sm">View Recommendations</span>
                  </Button>
                </Link>

                <Link href="/campaigns/new">
                  <Button
                    variant="outline"
                    className="w-full h-auto p-4 flex flex-col items-center gap-2 bg-transparent"
                  >
                    <Zap className="h-6 w-6 text-secondary" />
                    <span className="text-sm">Create Campaign</span>
                  </Button>
                </Link>

                <Link href="/alerts">
                  <Button
                    variant="outline"
                    className="w-full h-auto p-4 flex flex-col items-center gap-2 bg-transparent"
                  >
                    <AlertTriangle className="h-6 w-6 text-accent" />
                    <span className="text-sm">Check Alerts</span>
                  </Button>
                </Link>

                <Link href="/reports">
                  <Button
                    variant="outline"
                    className="w-full h-auto p-4 flex flex-col items-center gap-2 bg-transparent"
                  >
                    <TrendingUp className="h-6 w-6 text-muted-foreground" />
                    <span className="text-sm">Generate Report</span>
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
