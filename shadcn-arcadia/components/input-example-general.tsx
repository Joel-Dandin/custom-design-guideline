// Arcadia Input Component Example (General)
// Domain-agnostic labels for Atelier

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Mail } from "lucide-react"

export function ArcadiaInputExamplesGeneral() {
  return (
    <div className="space-y-12 p-8 max-w-2xl">
      <section className="space-y-4">
        <h3 className="text-head-s">Basic Inputs</h3>
        <div className="space-y-2">
          <Label htmlFor="name" className="text-body-m">Full Name</Label>
          <Input id="name" type="text" placeholder="Enter your full name" className="rounded-sm" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email" className="text-body-m">Email Address</Label>
          <Input id="email" type="email" placeholder="you@example.com" className="rounded-sm" />
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-head-s">With Icons</h3>
        <div className="space-y-2">
          <Label htmlFor="search" className="text-body-m">Search</Label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input id="search" type="search" placeholder="Keywords..." className="pl-10 rounded-sm" />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="contact" className="text-body-m">Contact Email</Label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input id="contact" type="email" placeholder="you@example.com" className="pl-10 rounded-sm" />
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-head-s">Validation States</h3>
        <div className="space-y-2">
          <Label htmlFor="error-input" className="text-body-m">Email (Error)</Label>
          <Input id="error-input" type="email" placeholder="invalid-email" className="rounded-sm border-destructive focus-visible:ring-destructive" />
          <p className="text-caption text-destructive">Please enter a valid email address</p>
        </div>
        <div className="space-y-2">
          <Label htmlFor="success-input" className="text-body-m">Code (Valid)</Label>
          <Input id="success-input" type="text" value="ABC123" className="rounded-sm border-green-500 focus-visible:ring-green-500" readOnly />
          <p className="text-caption text-green-600">Verified successfully</p>
        </div>
        <div className="space-y-2">
          <Label htmlFor="disabled-input" className="text-body-m opacity-50">Field (Unavailable)</Label>
          <Input id="disabled-input" type="text" placeholder="Not available" disabled className="rounded-sm" />
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-head-s">Textarea</h3>
        <div className="space-y-2">
          <Label htmlFor="message" className="text-body-m">Message</Label>
          <Textarea id="message" placeholder="Your message..." className="rounded-sm min-h-[120px] resize-none" />
          <p className="text-caption text-muted-foreground">Maximum 500 characters</p>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-head-s">Select Dropdown</h3>
        <div className="space-y-2">
          <Label htmlFor="option" className="text-body-m">Choose an option</Label>
          <Select>
            <SelectTrigger id="option" className="rounded-sm">
              <SelectValue placeholder="Select an option" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="one">Option One</SelectItem>
              <SelectItem value="two">Option Two</SelectItem>
              <SelectItem value="three">Option Three</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </section>
    </div>
  )
}
