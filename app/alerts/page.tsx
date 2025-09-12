"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  MessageSquare,
  Mail,
  Bell,
  Search,
  X,
  ExternalLink,
  Smartphone,
} from "lucide-react"
import Link from "next/link"

// Mock alerts data
const alerts = [
  {
    id: 1,
    type: "critical",
    title: "Campaign Budget Exceeded",
    message: "Summer Sale campaign has spent ₹16,200 (108% of ₹15,000 budget)",
    campaign: "Summer Sale 2024",
    platform: "Facebook",
    timestamp: "5 minutes ago",
    status: "unread",
    channel: "whatsapp",
    actionRequired: true,
  },
  {
    id: 2,
    type: "warning",
    title: "Low Conversion Rate Detected",
    message: "New Collection campaign CTR dropped to 1.2% (below 2.0% threshold)",
    campaign: "New Collection Launch",
    platform: "Google Ads",
    timestamp: "2 hours ago",
    status: "unread",
    channel: "email",
    actionRequired: true,
  },
  {
    id: 3,
    type: "info",
    title: "Optimization Opportunity",
    message: "Retargeting campaign performing 40% above target. Consider increasing budget.",
    campaign: "Retargeting Campaign",
    platform: "Facebook",
    timestamp: "4 hours ago",
    status: "read",
    channel: "whatsapp",
    actionRequired: false,
  },
  {
    id: 4,
    type: "success",
    title: "Campaign Optimized Successfully",
    message: "Brand Awareness campaign audience targeting updated. Expected savings: ₹2,300/week",
    campaign: "Brand Awareness Q1",
    platform: "Instagram",
    timestamp: "1 day ago",
    status: "read",
    channel: "email",
    actionRequired: false,
  },
  {
    id: 5,
    type: "warning",
    title: "Ad Fatigue Detected",
    message: "Holiday Promotion creative showing 25% decline in engagement over 2 weeks",
    campaign: "Holiday Promotion",
    platform: "Google Ads",
    timestamp: "2 days ago",
    status: "read",
    channel: "whatsapp",
    actionRequired: true,
  },
]

const whatsappMessages = [
  {
    id: 1,
    message: "🚨 ALERT: Summer Sale campaign is 108% over budget (₹16,200/₹15,000). Immediate action required!",
    timestamp: "5 min ago",
    status: "delivered",
    type: "alert",
  },
  {
    id: 2,
    message:
      "✅ Great news! Your retargeting campaign is performing 40% above target ROAS. Consider increasing budget for maximum impact.",
    timestamp: "4 hours ago",
    status: "read",
    type: "opportunity",
  },
  {
    id: 3,
    message:
      "⚠️ New Collection campaign CTR dropped to 1.2%. This is below your 2.0% threshold. Review audience targeting?",
    timestamp: "2 hours ago",
    status: "delivered",
    type: "warning",
  },
]

export default function AlertsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [typeFilter, setTypeFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [selectedAlert, setSelectedAlert] = useState<number | null>(null)

  const filteredAlerts = alerts.filter((alert) => {
    const matchesSearch =
      alert.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      alert.message.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = typeFilter === "all" || alert.type === typeFilter
    const matchesStatus = statusFilter === "all" || alert.status === statusFilter
    return matchesSearch && matchesType && matchesStatus
  })

  const getAlertIcon = (type: string) => {
    switch (type) {
      case "critical":
        return <AlertTriangle className="h-5 w-5 text-destructive" />
      case "warning":
        return <AlertTriangle className="h-5 w-5 text-yellow-600" />
      case "info":
        return <Bell className="h-5 w-5 text-secondary" />
      case "success":
        return <CheckCircle className="h-5 w-5 text-primary" />
      default:
        return <Bell className="h-5 w-5 text-muted-foreground" />
    }
  }

  const getAlertBadge = (type: string) => {
    switch (type) {
      case "critical":
        return <Badge className="bg-destructive/10 text-destructive border-destructive/20">Critical</Badge>
      case "warning":
        return <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">Warning</Badge>
      case "info":
        return <Badge className="bg-secondary/10 text-secondary border-secondary/20">Info</Badge>
      case "success":
        return <Badge className="bg-primary/10 text-primary border-primary/20">Success</Badge>
      default:
        return null
    }
  }

  const getChannelIcon = (channel: string) => {
    switch (channel) {
      case "whatsapp":
        return <MessageSquare className="h-4 w-4 text-green-600" />
      case "email":
        return <Mail className="h-4 w-4 text-blue-600" />
      default:
        return <Bell className="h-4 w-4 text-muted-foreground" />
    }
  }

  const markAsRead = (alertId: number) => {
    // In a real app, this would update the alert status
    console.log(`Marking alert ${alertId} as read`)
  }

  const dismissAlert = (alertId: number) => {
    // In a real app, this would dismiss the alert
    console.log(`Dismissing alert ${alertId}`)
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
              <Link href="/campaigns" className="text-muted-foreground hover:text-foreground transition-colors">
                Campaigns
              </Link>
              <Link href="/recommendations" className="text-muted-foreground hover:text-foreground transition-colors">
                Recommendations
              </Link>
              <Link href="/alerts" className="text-foreground font-medium">
                Alerts
              </Link>
            </nav>

            <div className="flex items-center space-x-4">
              <Badge className="bg-destructive/10 text-destructive border-destructive/20">
                {alerts.filter((a) => a.status === "unread").length} Unread
              </Badge>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Alerts & Notifications</h1>
          <p className="text-muted-foreground">
            Real-time alerts and WhatsApp notifications for your campaign performance
          </p>
        </div>

        {/* Filters */}
        <Card className="border-border mb-6">
          <CardContent className="pt-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search alerts..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-background"
                />
              </div>
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-full sm:w-32 bg-background">
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="critical">Critical</SelectItem>
                  <SelectItem value="warning">Warning</SelectItem>
                  <SelectItem value="info">Info</SelectItem>
                  <SelectItem value="success">Success</SelectItem>
                </SelectContent>
              </Select>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full sm:w-32 bg-background">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="unread">Unread</SelectItem>
                  <SelectItem value="read">Read</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Alerts Tabs */}
        <Tabs defaultValue="alerts" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="alerts">Alert Center</TabsTrigger>
            <TabsTrigger value="whatsapp">WhatsApp Messages</TabsTrigger>
          </TabsList>

          <TabsContent value="alerts" className="mt-6">
            <div className="space-y-4">
              {filteredAlerts.map((alert) => (
                <Card
                  key={alert.id}
                  className={`border-border cursor-pointer transition-all hover:shadow-md ${
                    alert.status === "unread" ? "bg-primary/5 border-primary/20" : ""
                  }`}
                  onClick={() => setSelectedAlert(selectedAlert === alert.id ? null : alert.id)}
                >
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3 flex-1">
                        {getAlertIcon(alert.type)}
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h3
                              className={`font-semibold ${alert.status === "unread" ? "text-foreground" : "text-muted-foreground"}`}
                            >
                              {alert.title}
                            </h3>
                            {getAlertBadge(alert.type)}
                            {alert.actionRequired && (
                              <Badge variant="outline" className="text-xs">
                                Action Required
                              </Badge>
                            )}
                          </div>
                          <p className="text-muted-foreground mb-3">{alert.message}</p>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              {getChannelIcon(alert.channel)}
                              <span className="capitalize">{alert.channel}</span>
                            </div>
                            <span>Campaign: {alert.campaign}</span>
                            <span>Platform: {alert.platform}</span>
                            <div className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              <span>{alert.timestamp}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {alert.status === "unread" && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={(e) => {
                              e.stopPropagation()
                              markAsRead(alert.id)
                            }}
                          >
                            Mark Read
                          </Button>
                        )}
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={(e) => {
                            e.stopPropagation()
                            dismissAlert(alert.id)
                          }}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    {selectedAlert === alert.id && (
                      <div className="mt-4 pt-4 border-t border-border">
                        <div className="flex items-center justify-between">
                          <div className="text-sm text-muted-foreground">
                            Alert ID: #{alert.id} • Generated by AI monitoring system
                          </div>
                          <div className="flex items-center gap-2">
                            <Link href={`/campaigns/${alert.campaign}`}>
                              <Button size="sm" variant="outline">
                                <ExternalLink className="h-3 w-3 mr-1" />
                                View Campaign
                              </Button>
                            </Link>
                            {alert.actionRequired && <Button size="sm">Take Action</Button>}
                          </div>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="whatsapp" className="mt-6">
            <Card className="border-border">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Smartphone className="h-5 w-5 text-green-600" />
                  <CardTitle>WhatsApp Notifications</CardTitle>
                </div>
                <CardDescription>Real-time alerts sent to your WhatsApp number +91 98765 43210</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {whatsappMessages.map((message) => (
                    <div key={message.id} className="flex gap-3">
                      <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                        <MessageSquare className="h-4 w-4 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-2">
                          <p className="text-sm">{message.message}</p>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <span>{message.timestamp}</span>
                          <span>•</span>
                          <span className="capitalize">{message.status}</span>
                          {message.status === "read" && <CheckCircle className="h-3 w-3 text-green-600" />}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 p-4 bg-muted/50 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <MessageSquare className="h-4 w-4 text-green-600" />
                    <span className="text-sm font-medium">WhatsApp Bot Active</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    You can reply to messages with "PAUSE [campaign]", "INCREASE BUDGET [amount]", or "MORE INFO" for
                    detailed analysis.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
