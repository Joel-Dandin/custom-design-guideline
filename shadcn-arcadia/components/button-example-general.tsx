// Arcadia Button Component Example (General)
// Domain-agnostic labels for Atelier

import { Button } from "@/components/ui/button"
import { ArrowRight, Download } from "lucide-react"

export function ArcadiaButtonExamplesGeneral() {
  return (
    <div className="space-y-8 p-8">
      <section>
        <h3 className="text-head-s mb-4">Primary Actions</h3>
        <div className="flex gap-4 flex-wrap">
          <Button size="lg" className="rounded-sm">Primary Call to Action</Button>
          <Button>Proceed</Button>
          <Button size="sm">Continue</Button>
        </div>
      </section>

      <section>
        <h3 className="text-head-s mb-4">Secondary Actions</h3>
        <div className="flex gap-4 flex-wrap">
          <Button variant="secondary" size="lg" className="rounded-sm">Learn More</Button>
          <Button variant="secondary">Details</Button>
          <Button variant="secondary" size="sm">Compare</Button>
        </div>
      </section>

      <section>
        <h3 className="text-head-s mb-4">Tertiary Actions</h3>
        <div className="flex gap-4 flex-wrap">
          <Button variant="ghost" size="lg">Skip</Button>
          <Button variant="outline">Cancel</Button>
          <Button variant="link">Back</Button>
        </div>
      </section>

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

      <section>
        <h3 className="text-head-s mb-4">Destructive</h3>
        <div className="flex gap-4 flex-wrap">
          <Button variant="destructive">Delete</Button>
          <Button variant="destructive" size="sm">Remove Item</Button>
        </div>
      </section>

      <section>
        <h3 className="text-head-s mb-4">Radii</h3>
        <div className="flex gap-4 flex-wrap">
          <Button className="rounded-xs">XS</Button>
          <Button className="rounded-sm">SM</Button>
          <Button className="rounded-md">MD</Button>
          <Button className="rounded-lg">LG</Button>
          <Button className="rounded-pill">Pill</Button>
        </div>
      </section>
    </div>
  )
}
