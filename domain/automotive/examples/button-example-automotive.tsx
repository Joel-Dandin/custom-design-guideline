// Removed: Automotive example component file cleaned from workspace as requested.
export {}
// Automotive Button Examples (Domain)
// Automotive-specific button labels

import { Button } from "@/components/ui/button"
import { ArrowRight, Download } from "lucide-react"

export function AutomotiveButtonExamples() {
  return (
    <div className="space-y-8 p-8">
      <section>
        <h3 className="text-head-s mb-4">Primary Actions</h3>
        <div className="flex gap-4 flex-wrap">
          <Button size="lg" className="rounded-sm">Book Test Drive</Button>
          <Button>Configure Vehicle</Button>
          <Button size="sm">Get Quote</Button>
        </div>
      </section>

      <section>
        <h3 className="text-head-s mb-4">With Icons</h3>
        <div className="flex gap-4 flex-wrap">
          <Button>
            Explore Models
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          <Button variant="secondary">
            <Download className="mr-2 h-4 w-4" />
            Download Brochure
          </Button>
        </div>
      </section>
    </div>
  )
}
