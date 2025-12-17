// Arcadia Card Component Example
// Shows how to use shadcn Card with Arcadia design principles

import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight } from "lucide-react"

export function ArcadiaCardExamples() {
  return (
    <div className="grid gap-8 p-8 md:grid-cols-2 lg:grid-cols-3">
      {/* Basic Card - Arcadia Style */
      <Card className="rounded-md">
        <CardHeader>
          <CardTitle className="text-head-m">Product A</CardTitle>
          <CardDescription className="text-body-s">Category</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-body-m text-muted-foreground">A concise description that highlights key features.</p>
        </CardContent>
        <CardFooter>
          <Button variant="ghost" className="ml-auto">
            Learn More
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </CardFooter>
      </Card>

      {/* Interactive Card with Hover */}
      <Card className="rounded-md transition-all duration-small hover:shadow-arcadia-lg cursor-pointer">
        <CardHeader>
          <div className="flex items-start justify-between">
            <CardTitle className="text-head-m">Product B</CardTitle>
            <Badge variant="secondary" className="rounded-sm">New</Badge>
          </div>
          <CardDescription className="text-body-s">Category</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="aspect-video bg-gradient-to-br from-arcadia-azure/10 to-transparent rounded-md mb-4" />
          <p className="text-body-m text-muted-foreground">Refined and versatile for many use cases.</p>
        </CardContent>
        <CardFooter className="gap-2">
          <Button className="flex-1">Select</Button>
          <Button variant="outline" className="flex-1">Compare</Button>
        </CardFooter>
      </Card>

      {/* Pricing Card */}
      <Card className="rounded-md border-2 border-primary/20 bg-primary/5">
        <CardHeader>
          <CardTitle className="text-head-m">Premium Plan</CardTitle>
          <CardDescription className="text-body-s">
            Everything you need
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <span className="text-display-m font-bold">$49</span>
            <span className="text-body-s text-muted-foreground ml-2">per month</span>
          </div>
          <ul className="space-y-2 text-body-s">
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              Essential features
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              Priority support
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              Advanced analytics
            </li>
          </ul>
        </CardContent>
        <CardFooter>
          <Button className="w-full">Get Started</Button>
        </CardFooter>
      </Card>

      {/* Image Card with Overlay */}
      <Card className="rounded-md overflow-hidden relative group">
        <div className="aspect-video bg-gradient-to-br from-neutral-800 to-neutral-900 relative">
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <CardTitle className="text-head-l mb-2">Innovation</CardTitle>
            <CardDescription className="text-body-m text-white/80">Elevating product excellence</CardDescription>
          </div>
        </div>
        <CardContent className="pt-6">
          <p className="text-body-s text-muted-foreground">Explore our latest technological breakthroughs.</p>
        </CardContent>
      </Card>

      {/* Status Card */}
      <Card className="rounded-md">
        <CardHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
            <CardTitle className="text-head-s">System Status</CardTitle>
          </div>
          <CardDescription className="text-body-s">All systems operational</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex justify-between text-body-s">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-semibold">75%</span>
            </div>
            <div className="h-2 bg-secondary rounded-pill overflow-hidden">
              <div className="h-full w-[75%] bg-arcadia-azure rounded-pill" />
            </div>
            <p className="text-caption text-muted-foreground">Estimated time remaining: 5m</p>
          </div>
        </CardContent>
      </Card>

      {/* Minimal Card */}
      <Card className="rounded-md border-0 shadow-arcadia-sm">
        <CardContent className="pt-6">
          <h4 className="text-head-s mb-2">Need Assistance?</h4>
          <p className="text-body-s text-muted-foreground mb-4">Our team is ready to help you with the next steps.</p>
          <Button variant="outline" className="w-full">
            Contact Sales
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}

// Arcadia Card Design Notes:
// - Default radius: rounded-md (10px)
// - Use shadow-arcadia-* for elevation (sm/md/lg/xl)
// - Interactive cards: hover:shadow-arcadia-lg + duration-small (180ms)
// - Maintain 16:9 aspect ratio for vehicle images (aspect-video)
// - Text hierarchy: text-head-m for titles, text-body-s for descriptions
// - Use bg-primary/5 for highlighted cards (subtle tint)
// - Border: border-primary/20 for emphasized cards
// - Spacing: Consistent 24px (p-6) padding via shadcn default
