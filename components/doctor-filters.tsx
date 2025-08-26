"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Search, Filter, X } from "lucide-react"

const specialties = [
  "All Specialties",
  "Pediatrics",
  "General Medicine",
  "Orthopedics",
  "Gynecology",
  "Emergency Care",
  "Neurology",
  "Cardiology",
  "Dermatology",
]

const availabilityOptions = ["Any Day", "Today", "Tomorrow", "This Week", "Weekdays Only", "Weekends Only"]

export function DoctorFilters() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedSpecialty, setSelectedSpecialty] = useState("All Specialties")
  const [selectedAvailability, setSelectedAvailability] = useState("Any Day")
  const [showFilters, setShowFilters] = useState(false)

  const clearFilters = () => {
    setSearchTerm("")
    setSelectedSpecialty("All Specialties")
    setSelectedAvailability("Any Day")
  }

  const hasActiveFilters = searchTerm || selectedSpecialty !== "All Specialties" || selectedAvailability !== "Any Day"

  return (
    <div className="mb-8">
      {/* Search Bar */}
      <div className="flex gap-4 mb-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search doctors by name or specialty..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button variant="outline" onClick={() => setShowFilters(!showFilters)} className="flex items-center gap-2">
          <Filter className="h-4 w-4" />
          Filters
        </Button>
      </div>

      {/* Filter Options */}
      {showFilters && (
        <div className="bg-card p-4 rounded-lg border mb-4">
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Specialty</label>
              <Select value={selectedSpecialty} onValueChange={setSelectedSpecialty}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {specialties.map((specialty) => (
                    <SelectItem key={specialty} value={specialty}>
                      {specialty}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Availability</label>
              <Select value={selectedAvailability} onValueChange={setSelectedAvailability}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {availabilityOptions.map((option) => (
                    <SelectItem key={option} value={option}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-end">
              {hasActiveFilters && (
                <Button variant="outline" onClick={clearFilters} className="flex items-center gap-2 bg-transparent">
                  <X className="h-4 w-4" />
                  Clear Filters
                </Button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Active Filters */}
      {hasActiveFilters && (
        <div className="flex flex-wrap gap-2 mb-4">
          <span className="text-sm text-muted-foreground">Active filters:</span>
          {searchTerm && (
            <Badge variant="secondary" className="flex items-center gap-1">
              Search: {searchTerm}
              <X className="h-3 w-3 cursor-pointer" onClick={() => setSearchTerm("")} />
            </Badge>
          )}
          {selectedSpecialty !== "All Specialties" && (
            <Badge variant="secondary" className="flex items-center gap-1">
              {selectedSpecialty}
              <X className="h-3 w-3 cursor-pointer" onClick={() => setSelectedSpecialty("All Specialties")} />
            </Badge>
          )}
          {selectedAvailability !== "Any Day" && (
            <Badge variant="secondary" className="flex items-center gap-1">
              {selectedAvailability}
              <X className="h-3 w-3 cursor-pointer" onClick={() => setSelectedAvailability("Any Day")} />
            </Badge>
          )}
        </div>
      )}
    </div>
  )
}
