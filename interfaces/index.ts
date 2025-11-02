export interface Property {
  id: number
  title: string
  description: string
  price: number
  location: string
  bedrooms: number
  bathrooms: number
  area: number
  images: string[]
  amenities: string[]
  host: {
    id: number
    name: string
    email: string
    avatar: string
  }
  rating: number
  available: boolean
  // New fields to match the component structure
  discount?: number
  reviewCount?: number
  maxGuests?: number
}

export interface PropertyDetail extends Property {
  maxGuests: number
  checkInTime: string
  checkOutTime: string
  houseRules: string[]
  cancellationPolicy: string
  // Additional detail-specific fields
  features: string[]
  rules: string[]
}

// If you need the exact interface from your component, you can also define:
export interface PropertyProps {
  id: number
  name: string
  image: string
  price: number
  discount?: string
  address: {
    city: string
    country: string
  }
  rating: number
  offers: {
    bed: number
    shower: number
    occupants: number
  }
}