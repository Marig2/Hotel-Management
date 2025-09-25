"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import type { Room } from "@/lib/types"
import {
  Bed,
  Users,
  Wrench,
  Sparkles,
  DollarSign,
  Building,
  X,
  Wifi,
  Tv,
  Snowflake,
  Coffee,
  Car,
  Waves,
} from "lucide-react"

interface RoomDetailsProps {
  room: Room
  onClose: () => void
  onEdit: () => void
}

export function RoomDetails({ room, onClose, onEdit }: RoomDetailsProps) {
  const getStatusColor = (status: Room["status"]) => {
    switch (status) {
      case "available":
        return "bg-green-500/10 text-green-500 border-green-500/20"
      case "occupied":
        return "bg-blue-500/10 text-blue-500 border-blue-500/20"
      case "maintenance":
        return "bg-red-500/10 text-red-500 border-red-500/20"
      case "cleaning":
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
      default:
        return "bg-gray-500/10 text-gray-500 border-gray-500/20"
    }
  }

  const getStatusIcon = (status: Room["status"]) => {
    switch (status) {
      case "available":
        return <Bed className="h-4 w-4" />
      case "occupied":
        return <Users className="h-4 w-4" />
      case "maintenance":
        return <Wrench className="h-4 w-4" />
      case "cleaning":
        return <Sparkles className="h-4 w-4" />
      default:
        return <Bed className="h-4 w-4" />
    }
  }

  const getRoomTypeColor = (type: Room["type"]) => {
    switch (type) {
      case "single":
        return "bg-blue-500/10 text-blue-500"
      case "double":
        return "bg-purple-500/10 text-purple-500"
      case "suite":
        return "bg-amber-500/10 text-amber-500"
      case "deluxe":
        return "bg-emerald-500/10 text-emerald-500"
      default:
        return "bg-gray-500/10 text-gray-500"
    }
  }

  const getAmenityIcon = (amenity: string) => {
    const amenityLower = amenity.toLowerCase()
    if (amenityLower.includes("wifi")) return <Wifi className="h-3 w-3" />
    if (amenityLower.includes("tv")) return <Tv className="h-3 w-3" />
    if (amenityLower.includes("ac") || amenityLower.includes("air")) return <Snowflake className="h-3 w-3" />
    if (amenityLower.includes("mini bar") || amenityLower.includes("coffee")) return <Coffee className="h-3 w-3" />
    if (amenityLower.includes("parking")) return <Car className="h-3 w-3" />
    if (amenityLower.includes("jacuzzi") || amenityLower.includes("pool")) return <Waves className="h-3 w-3" />
    return <Bed className="h-3 w-3" />
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <CardTitle className="text-xl">Room Details</CardTitle>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Room Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h2 className="text-2xl font-bold">Room {room.number}</h2>
              <Badge variant="outline" className={getRoomTypeColor(room.type)}>
                {room.type.charAt(0).toUpperCase() + room.type.slice(1)}
              </Badge>
            </div>
            <Badge className={getStatusColor(room.status)}>
              {getStatusIcon(room.status)}
              <span className="ml-1 capitalize">{room.status}</span>
            </Badge>
          </div>

          <Separator />

          {/* Basic Information */}
          <div className="space-y-4">
            <h3 className="font-semibold flex items-center gap-2">
              <Building className="h-4 w-4" />
              Basic Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">Room Number</p>
                <p className="font-medium text-lg">{room.number}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Floor</p>
                <p className="font-medium text-lg">{room.floor}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Room Type</p>
                <p className="font-medium text-lg capitalize">{room.type}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Current Status</p>
                <p className="font-medium text-lg capitalize">{room.status}</p>
              </div>
            </div>
          </div>

          <Separator />

          {/* Pricing */}
          <div className="space-y-4">
            <h3 className="font-semibold flex items-center gap-2">
              <DollarSign className="h-4 w-4" />
              Pricing
            </h3>
            <div className="bg-muted p-4 rounded-lg">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Price per night</span>
                <span className="text-2xl font-bold text-primary">${room.price}</span>
              </div>
            </div>
          </div>

          <Separator />

          {/* Amenities */}
          <div className="space-y-4">
            <h3 className="font-semibold">Amenities</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {room.amenities.map((amenity, index) => (
                <div key={index} className="flex items-center gap-2 p-2 bg-muted rounded-lg">
                  {getAmenityIcon(amenity)}
                  <span className="text-sm">{amenity}</span>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          {/* Room History */}
          <div className="space-y-4">
            <h3 className="font-semibold">Room History</h3>
            <div className="text-sm space-y-2">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Created</span>
                <span>{room.createdAt.toLocaleDateString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Last Updated</span>
                <span>{room.updatedAt.toLocaleDateString()}</span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-4 pt-4">
            <Button onClick={onEdit} className="flex-1">
              Edit Room
            </Button>
            <Button variant="outline" onClick={onClose} className="flex-1 bg-transparent">
              Close
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
