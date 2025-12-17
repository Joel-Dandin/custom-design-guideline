// Arcadia Input Component Example
// Shows how to use shadcn Input with Arcadia design principles

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Mail } from "lucide-react"

export function ArcadiaInputExamples() {
  return (
    <div className="space-y-12 p-8 max-w-2xl">
      {/* Basic Input */}
      <section className="space-y-4">
        <h3 className="text-head-s">Basic Inputs</h3>
        <div className="space-y-2">
          <Label htmlFor="name" className="text-body-m">Full Name</Label>
          <Input 
            id="name"
            type="text" 
            placeholder="Enter your full name"
            className="rounded-sm"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email" className="text-body-m">Email Address</Label>
          <Input 
            id="email"
            type="email" 
            placeholder="your@email.com"
            className="rounded-sm"
          />
        </div>
      </section>

      {/* Input with Icon */}
      <section className="space-y-4">
        <h3 className="text-head-s">With Icons</h3>
        <div className="space-y-2">
          <Label htmlFor="search" className="text-body-m">Search Vehicles</Label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              id="search"
              type="search"
              placeholder="Model name, features..."
              className="pl-10 rounded-sm"
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="contact" className="text-body-m">Contact Email</Label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              id="contact"
              type="email"
              placeholder="your@email.com"
              className="pl-10 rounded-sm"
            />
          </div>
        </div>
      </section>

      {/* Validation States */}
      <section className="space-y-4">
        <h3 className="text-head-s">Validation States</h3>
        
        {/* Error State */}
        <div className="space-y-2">
          <Label htmlFor="error-input" className="text-body-m">Email (Error)</Label>
          <Input 
            id="error-input"
            type="email"
            placeholder="invalid-email"
            className="rounded-sm border-destructive focus-visible:ring-destructive"
          />
          <p className="text-caption text-destructive">Please enter a valid email address</p>
        </div>

        {/* Success State */}
        <div className="space-y-2">
          <Label htmlFor="success-input" className="text-body-m">VIN Number (Valid)</Label>
          <Input 
            id="success-input"
            type="text"
            value="WBA1234567890ABCD"
            className="rounded-sm border-green-500 focus-visible:ring-green-500"
            readOnly
          />
          <p className="text-caption text-green-600">VIN verified successfully</p>
        </div>

        {/* Disabled State */}
        <div className="space-y-2">
          <Label htmlFor="disabled-input" className="text-body-m opacity-50">Delivery Date (Unavailable)</Label>
          <Input 
            id="disabled-input"
            type="text"
            placeholder="Not yet available"
            disabled
            className="rounded-sm"
          />
        </div>
      </section>

      {/* Textarea */}
      <section className="space-y-4">
        <h3 className="text-head-s">Textarea</h3>
        <div className="space-y-2">
          <Label htmlFor="message" className="text-body-m">Additional Requirements</Label>
          <Textarea 
            id="message"
            placeholder="Tell us about your specific needs..."
            className="rounded-sm min-h-[120px] resize-none"
          />
          <p className="text-caption text-muted-foreground">Maximum 500 characters</p>
        </div>
      </section>

      {/* Select Dropdown */}
      <section className="space-y-4">
        <h3 className="text-head-s">Select Dropdown</h3>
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

      {/* Form Example */}
      <section className="space-y-4">
        <h3 className="text-head-s">Complete Form</h3>
        <form className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="first-name" className="text-body-m">First Name</Label>
              <Input id="first-name" placeholder="John" className="rounded-sm" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="last-name" className="text-body-m">Last Name</Label>
              <Input id="last-name" placeholder="Doe" className="rounded-sm" />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="phone" className="text-body-m">Phone Number</Label>
            <Input id="phone" type="tel" placeholder="+1 (555) 123-4567" className="rounded-sm" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="preferred-contact" className="text-body-m">Preferred Contact Method</Label>
            <Select>
              <SelectTrigger id="preferred-contact" className="rounded-sm">
                <SelectValue placeholder="Choose method" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="email">Email</SelectItem>
                <SelectItem value="phone">Phone Call</SelectItem>
                <SelectItem value="sms">SMS</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes" className="text-body-m">Notes (Optional)</Label>
            <Textarea 
              id="notes"
              placeholder="Any specific requirements or questions..."
              className="rounded-sm resize-none"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button 
              type="submit"
              className="flex-1 px-6 py-3 bg-primary text-primary-foreground rounded-sm text-body-m font-medium hover:bg-primary/90 transition-colors duration-small"
            >
              Submit Request
            </button>
            <button 
              type="reset"
              className="px-6 py-3 border border-border rounded-sm text-body-m hover:bg-accent transition-colors duration-small"
            >
              Reset
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}

// Arcadia Input Design Notes:
// - Default radius: rounded-sm (6px) for inputs
// - Focus ring: Electric Azure (--ring) with 2px width
// - Height: Default shadcn (h-10 / 40px) meets 44px touch target with padding
// - Error state: border-destructive + focus-visible:ring-destructive
// - Success state: border-green-500 + focus-visible:ring-green-500
// - Helper text: text-caption (12px) in muted-foreground or destructive
// - Labels: text-body-m (16px) for readability
// - Disabled: Automatic opacity via shadcn
// - Icons: h-4 w-4 (16px), positioned left-3 (12px from edge)
// - Placeholder: Use muted-foreground color automatically
// - Spacing: space-y-2 between label and input (8px)
