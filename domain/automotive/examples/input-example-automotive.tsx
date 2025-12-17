// Removed: Automotive example component file cleaned from workspace as requested.
export {}
// Automotive Input Examples (Domain)
// Automotive-specific input labels and samples

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Mail } from "lucide-react"

export function AutomotiveInputExamples() {
  return (
    <div className="space-y-12 p-8 max-w-2xl">
      <section className="space-y-4">
        <h3 className="text-head-s">With Icons</h3>
        <div className="space-y-2">
          <Label htmlFor="search" className="text-body-m">Search Vehicles</Label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input id="search" type="search" placeholder="Model name, features..." className="pl-10 rounded-sm" />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="contact" className="text-body-m">Contact Email</Label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input id="contact" type="email" placeholder="your@email.com" className="pl-10 rounded-sm" />
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-head-s">Validation States</h3>
        <div className="space-y-2">
          <Label htmlFor="success-input" className="text-body-m">VIN Number (Valid)</Label>
          <Input id="success-input" type="text" value="WBA1234567890ABCD" className="rounded-sm border-green-500 focus-visible:ring-green-500" readOnly />
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-head-s">Select Vehicle</h3>
        <div className="space-y-2">
          <Label htmlFor="model" className="text-body-m">Choose Model</Label>
          <Select>
            <SelectTrigger id="model" className="rounded-sm">
              <SelectValue placeholder="Select a vehicle model" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="model-s">Model S - Electric Sedan</SelectItem>
              <SelectItem value="model-x">Model X - Electric SUV</SelectItem>
              <SelectItem value="model-c">Model C - Compact Electric</SelectItem>
              <SelectItem value="model-gt">Model GT - Performance Coupe</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </section>
    </div>
  )
}
