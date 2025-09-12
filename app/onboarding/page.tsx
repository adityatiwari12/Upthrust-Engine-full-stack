"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  TrendingUp,
  ArrowRight,
  ArrowLeft,
  CheckCircle,
  Facebook,
  Chrome,
  Instagram,
  Zap,
  Target,
  MessageSquare,
  Loader2,
} from "lucide-react"
import { useRouter } from "next/navigation"

const ONBOARDING_STEPS = [
  { id: 1, title: "Welcome", description: "Get started with Upthrust Engine" },
  { id: 2, title: "Connect Accounts", description: "Link your advertising platforms" },
  { id: 3, title: "Setup Preferences", description: "Configure your optimization settings" },
  { id: 4, title: "First Analysis", description: "Analyze your campaigns" },
]

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const [connectedPlatforms, setConnectedPlatforms] = useState<string[]>([])
  const [preferences, setPreferences] = useState({
    alertThreshold: "20",
    whatsappNumber: "",
    emailNotifications: true,
    autoOptimization: false,
  })
  const router = useRouter()

  const progress = (currentStep / ONBOARDING_STEPS.length) * 100

  const handleNext = async () => {
    if (currentStep === ONBOARDING_STEPS.length) {
      setIsLoading(true)
      // Simulate final setup
      await new Promise((resolve) => setTimeout(resolve, 3000))
      router.push("/dashboard")
      return
    }
    setCurrentStep(currentStep + 1)
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const connectPlatform = async (platform: string) => {
    setIsLoading(true)
    // Simulate OAuth connection
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setConnectedPlatforms([...connectedPlatforms, platform])
    setIsLoading(false)
  }

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return <WelcomeStep />
      case 2:
        return (
          <ConnectAccountsStep
            connectedPlatforms={connectedPlatforms}
            onConnect={connectPlatform}
            isLoading={isLoading}
          />
        )
      case 3:
        return <SetupPreferencesStep preferences={preferences} setPreferences={setPreferences} />
      case 4:
        return <FirstAnalysisStep isLoading={isLoading} />
      default:
        return null
    }
  }

  const canProceed = () => {
    switch (currentStep) {
      case 2:
        return connectedPlatforms.length > 0
      case 3:
        return preferences.whatsappNumber.length > 0
      default:
        return true
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background/95 backdrop-blur">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="flex items-center justify-center w-8 h-8 bg-primary rounded-lg">
                <TrendingUp className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">Upthrust Engine</span>
            </div>
            <Badge variant="secondary">Setup in Progress</Badge>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress Bar */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold">Getting Started</h1>
            <span className="text-sm text-muted-foreground">
              Step {currentStep} of {ONBOARDING_STEPS.length}
            </span>
          </div>
          <Progress value={progress} className="h-2" />
          <div className="flex justify-between mt-2">
            {ONBOARDING_STEPS.map((step) => (
              <div key={step.id} className="flex flex-col items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    step.id <= currentStep ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                  }`}
                >
                  {step.id < currentStep ? <CheckCircle className="h-4 w-4" /> : step.id}
                </div>
                <span className="text-xs text-muted-foreground mt-1 text-center">{step.title}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <div className="max-w-2xl mx-auto">{renderStepContent()}</div>

        {/* Navigation */}
        <div className="max-w-2xl mx-auto mt-8 flex justify-between">
          <Button variant="outline" onClick={handleBack} disabled={currentStep === 1}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <Button onClick={handleNext} disabled={!canProceed() || isLoading}>
            {isLoading ? (
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
            ) : currentStep === ONBOARDING_STEPS.length ? (
              "Complete Setup"
            ) : (
              <>
                Next
                <ArrowRight className="h-4 w-4 ml-2" />
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  )
}

function WelcomeStep() {
  return (
    <Card className="border-border">
      <CardHeader className="text-center">
        <div className="flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mx-auto mb-4">
          <Zap className="h-8 w-8 text-primary" />
        </div>
        <CardTitle className="text-2xl">Welcome to Upthrust Engine!</CardTitle>
        <CardDescription>Let's get your AI-powered ad optimization system set up in just a few minutes</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-card rounded-lg border border-border">
            <Target className="h-8 w-8 text-primary mx-auto mb-2" />
            <h3 className="font-semibold mb-1">Connect Platforms</h3>
            <p className="text-sm text-muted-foreground">Link your Facebook, Google, and Instagram ad accounts</p>
          </div>
          <div className="text-center p-4 bg-card rounded-lg border border-border">
            <Zap className="h-8 w-8 text-secondary mx-auto mb-2" />
            <h3 className="font-semibold mb-1">AI Analysis</h3>
            <p className="text-sm text-muted-foreground">
              Our AI will analyze your campaigns for waste and opportunities
            </p>
          </div>
          <div className="text-center p-4 bg-card rounded-lg border border-border">
            <MessageSquare className="h-8 w-8 text-accent mx-auto mb-2" />
            <h3 className="font-semibold mb-1">Smart Alerts</h3>
            <p className="text-sm text-muted-foreground">Get WhatsApp notifications when action is needed</p>
          </div>
        </div>

        <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
          <h4 className="font-semibold text-primary mb-2">What you'll achieve:</h4>
          <ul className="space-y-1 text-sm">
            <li className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-primary" />
              Save 25% on average ad spend
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-primary" />
              Get instant alerts for underperforming campaigns
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-primary" />
              Implement AI recommendations with one click
            </li>
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}

function ConnectAccountsStep({
  connectedPlatforms,
  onConnect,
  isLoading,
}: {
  connectedPlatforms: string[]
  onConnect: (platform: string) => void
  isLoading: boolean
}) {
  const platforms = [
    {
      id: "facebook",
      name: "Facebook Ads",
      icon: Facebook,
      description: "Connect your Facebook advertising account",
      color: "text-blue-600",
    },
    {
      id: "google",
      name: "Google Ads",
      icon: Chrome,
      description: "Connect your Google Ads account",
      color: "text-green-600",
    },
    {
      id: "instagram",
      name: "Instagram Ads",
      icon: Instagram,
      description: "Connect your Instagram advertising account",
      color: "text-pink-600",
    },
  ]

  return (
    <Card className="border-border">
      <CardHeader>
        <CardTitle>Connect Your Ad Platforms</CardTitle>
        <CardDescription>
          Connect at least one platform to start analyzing your campaigns. You can add more later.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {platforms.map((platform) => {
          const isConnected = connectedPlatforms.includes(platform.id)
          const Icon = platform.icon

          return (
            <div
              key={platform.id}
              className={`flex items-center justify-between p-4 border rounded-lg ${
                isConnected ? "border-primary bg-primary/5" : "border-border"
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`h-8 w-8 ${platform.color}`} />
                <div>
                  <h3 className="font-semibold">{platform.name}</h3>
                  <p className="text-sm text-muted-foreground">{platform.description}</p>
                </div>
              </div>
              {isConnected ? (
                <Badge className="bg-primary text-primary-foreground">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  Connected
                </Badge>
              ) : (
                <Button
                  onClick={() => onConnect(platform.id)}
                  disabled={isLoading}
                  variant="outline"
                  className="bg-background"
                >
                  {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Connect"}
                </Button>
              )}
            </div>
          )
        })}

        {connectedPlatforms.length > 0 && (
          <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
            <p className="text-sm text-primary font-medium">
              Great! You've connected {connectedPlatforms.length} platform
              {connectedPlatforms.length > 1 ? "s" : ""}. Our AI will start analyzing your campaigns once setup is
              complete.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

function SetupPreferencesStep({
  preferences,
  setPreferences,
}: {
  preferences: any
  setPreferences: (prefs: any) => void
}) {
  return (
    <Card className="border-border">
      <CardHeader>
        <CardTitle>Setup Your Preferences</CardTitle>
        <CardDescription>Configure how you want to receive alerts and optimization recommendations</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="whatsapp">WhatsApp Number (Required for alerts)</Label>
          <Input
            id="whatsapp"
            placeholder="+91 98765 43210"
            value={preferences.whatsappNumber}
            onChange={(e) => setPreferences({ ...preferences, whatsappNumber: e.target.value })}
            className="bg-background"
          />
          <p className="text-xs text-muted-foreground">
            We'll send you instant alerts when your campaigns need attention
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="threshold">Alert Threshold</Label>
          <Select
            value={preferences.alertThreshold}
            onValueChange={(value) => setPreferences({ ...preferences, alertThreshold: value })}
          >
            <SelectTrigger className="bg-background">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="10">10% - Very Sensitive (More alerts)</SelectItem>
              <SelectItem value="20">20% - Balanced (Recommended)</SelectItem>
              <SelectItem value="30">30% - Conservative (Fewer alerts)</SelectItem>
            </SelectContent>
          </Select>
          <p className="text-xs text-muted-foreground">
            Get alerted when campaigns are {preferences.alertThreshold}% over budget or underperforming
          </p>
        </div>

        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="email"
              checked={preferences.emailNotifications}
              onCheckedChange={(checked) => setPreferences({ ...preferences, emailNotifications: checked })}
            />
            <Label htmlFor="email" className="text-sm">
              Email notifications (daily summaries)
            </Label>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="auto"
              checked={preferences.autoOptimization}
              onCheckedChange={(checked) => setPreferences({ ...preferences, autoOptimization: checked })}
            />
            <Label htmlFor="auto" className="text-sm">
              Enable automatic optimizations (pause underperforming ads)
            </Label>
          </div>
        </div>

        <div className="bg-accent/5 border border-accent/20 rounded-lg p-4">
          <h4 className="font-semibold text-accent mb-2">Pro Tip:</h4>
          <p className="text-sm text-muted-foreground">
            Start with balanced settings. You can always adjust these later based on your preferences and campaign
            performance.
          </p>
        </div>
      </CardContent>
    </Card>
  )
}

function FirstAnalysisStep({ isLoading }: { isLoading: boolean }) {
  return (
    <Card className="border-border">
      <CardHeader className="text-center">
        <div className="flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mx-auto mb-4">
          {isLoading ? (
            <Loader2 className="h-8 w-8 text-primary animate-spin" />
          ) : (
            <Zap className="h-8 w-8 text-primary" />
          )}
        </div>
        <CardTitle className="text-2xl">{isLoading ? "Analyzing Your Campaigns..." : "Ready to Analyze!"}</CardTitle>
        <CardDescription>
          {isLoading
            ? "Our AI is analyzing your campaigns and identifying optimization opportunities"
            : "Everything is set up! Click 'Complete Setup' to run your first analysis"}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin text-primary" />
                <span className="text-sm">Connecting to your ad platforms...</span>
              </div>
              <div className="flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin text-primary" />
                <span className="text-sm">Analyzing campaign performance...</span>
              </div>
              <div className="flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin text-primary" />
                <span className="text-sm">Identifying optimization opportunities...</span>
              </div>
              <div className="flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin text-primary" />
                <span className="text-sm">Setting up your dashboard...</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
                <CheckCircle className="h-6 w-6 text-primary mx-auto mb-2" />
                <p className="text-sm font-medium">Platforms Connected</p>
              </div>
              <div className="p-4 bg-secondary/5 rounded-lg border border-secondary/20">
                <CheckCircle className="h-6 w-6 text-secondary mx-auto mb-2" />
                <p className="text-sm font-medium">Alerts Configured</p>
              </div>
              <div className="p-4 bg-accent/5 rounded-lg border border-accent/20">
                <CheckCircle className="h-6 w-6 text-accent mx-auto mb-2" />
                <p className="text-sm font-medium">AI Ready</p>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
