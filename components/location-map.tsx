import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, ExternalLink } from "lucide-react"

export function LocationMap() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MapPin className="h-5 w-5" />
          Our Location
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Map Placeholder - In real implementation, use Google Maps embed */}
        <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
          <div className="text-center">
            <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">Interactive Map</p>
            <p className="text-xs text-muted-foreground">Near Old Police Station, Miyapur</p>
          </div>
        </div>

        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="flex-1 bg-transparent">
            <ExternalLink className="h-4 w-4 mr-2" />
            View on Google Maps
          </Button>
          <Button variant="outline" size="sm" className="flex-1 bg-transparent">
            Get Directions
          </Button>
        </div>

        <div className="text-sm text-muted-foreground">
          <p className="font-medium mb-1">Landmarks:</p>
          <ul className="space-y-1">
            <li>• Old Police Station (Adjacent)</li>
            <li>• Miyapur Metro Station (2 km)</li>
            <li>• Miyapur Bus Stand (1.5 km)</li>
            <li>• BHEL Township (3 km)</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}
