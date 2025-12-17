// Arcadia Button Component Example
// Shows how to use shadcn Button with Arcadia design principles

import { Button } from "@/components/ui/button"
import { ArrowRight, Download } from "lucide-react"

export function ArcadiaButtonExamples() {
  return (
    <div className="space-y-8 p-8">
      {/* Primary Actions - Electric Azure */
      <section>
        <h3 className="text-head-s mb-4">Primary Actions</h3>
        <div className="flex gap-4 flex-wrap">
          <Button size="lg" className="rounded-sm">Primary Call to Action</Button>
          <Button size="default">Proceed</Button>
          <Button size="sm">Continue</Button>
        </div>
      </section>

      {/* Secondary Actions - Neutral */}
      <section>
        <h3 className="text-head-s mb-4">Secondary Actions</h3>
        <div className="flex gap-4 flex-wrap">
          <Button variant="secondary" size="lg" className="rounded-sm">Learn More</Button>
          <Button variant="secondary">Details</Button>
          <Button variant="secondary" size="sm">Compare</Button>
        </div>
      </section>

      {/* Tertiary/Ghost - Low Emphasis */}
      <section>
        <h3 className="text-head-s mb-4">Tertiary Actions</h3>
        <div className="flex gap-4 flex-wrap">
          <Button variant="ghost" size="lg">
            Skip
          </Button>
          <Button variant="outline">
            Cancel
          </Button>
          <Button variant="link">
            Back to Home
          </Button>
        </div>
      </section>

      {/* With Icons - Arcadia Style */}
      <section>
        <h3 className="text-head-s mb-4">With Icons</h3>
        <div className="flex gap-4 flex-wrap">
          <Button>
            Explore
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          <Button variant="secondary">
            <Download className="mr-2 h-4 w-4" />
            Download
          </Button>
        </div>
      </section>

      {/* Destructive - Signal Error */}
      <section>
        <h3 className="text-head-s mb-4">Destructive Actions</h3>
        <div className="flex gap-4 flex-wrap">
          <Button variant="destructive">Delete</Button>
          <Button variant="destructive" size="sm">Remove Item</Button>
        </div>
      </section>

      {/* States */}
      <section>
        <h3 className="text-head-s mb-4">States</h3>
        <div className="flex gap-4 flex-wrap">
          <Button disabled>
            Disabled Button
          </Button>
          <Button variant="secondary" disabled>
            Secondary Disabled
          </Button>
        </div>
      </section>

      {/* Custom Arcadia Radii */}
      <section>
        <h3 className="text-head-s mb-4">Custom Border Radius</h3>
        <div className="flex gap-4 flex-wrap">
          <Button className="rounded-xs">
            Extra Small (2px)
          </Button>
          <Button className="rounded-sm">
            Small (6px)
          </Button>
          <Button className="rounded-md">
            Medium (10px)
          </Button>
          <Button className="rounded-lg">
            Large (14px)
          </Button>
          <Button className="rounded-pill">
            Pill (999px)
          </Button>
        </div>
      </section>
    </div>
  )
}

// Arcadia Design Notes:
// - Use size="lg" for primary CTAs in hero sections
// - Default size for most buttons
// - size="sm" for compact UIs (tables, cards)
// - rounded-sm (6px) is default Arcadia button radius
// - Always include hover state (automatic via shadcn)
// - Focus ring is Electric Azure via --ring variable
// - Min touch target 44x44px maintained by size="default"
