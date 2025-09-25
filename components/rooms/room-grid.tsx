"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { Room } from "@/lib/types"
import { Bed, Users, Wrench, Sparkles, Eye, Edit } from "lucide-react"

interface RoomGridProps {
  rooms: Room[]
  onViewRoom: (room: Room) => void
  onEditRoom: (room: Room) => void
  onStatusChange: (roomId: string, status: Room["status"]) => void
}

export function RoomGrid({ rooms, onViewRoom, onEditRoom, onStatusChange }: RoomGridProps) {
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [typeFilter, setTypeFilter] = useState<string>("all")
  const [floorFilter, setFloorFilter] = useState<string>("all")

  const filteredRooms = rooms.filter((room) => {
    const matchesStatus = statusFilter === "all" || room.status === statusFilter
    const matchesType = typeFilter === "all" || room.type === typeFilter
    const matchesFloor = floorFilter === "all" || room.floor.toString() === floorFilter
    return matchesStatus && matchesType && matchesFloor
  })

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

  const floors = [...new Set(rooms.map((r) => r.floor))].sort((a, b) => a - b)
  const types = [...new Set(rooms.map((r) => r.type))]

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="available">Available</SelectItem>
            <SelectItem value="occupied">Occupied</SelectItem>
            <SelectItem value="maintenance">Maintenance</SelectItem>
            <SelectItem value="cleaning">Cleaning</SelectItem>
          </SelectContent>
        </Select>

        <Select value={typeFilter} onValueChange={setTypeFilter}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="Filter by type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            {types.map((type) => (
              <SelectItem key={type} value={type}>
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={floorFilter} onValueChange={setFloorFilter}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="Filter by floor" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Floors</SelectItem>
            {floors.map((floor) => (
              <SelectItem key={floor} value={floor.toString()}>
                Floor {floor}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Room Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredRooms.map((room) => (
          <Card key={room.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="space-y-3">
                {/* Room Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-lg">Room {room.number}</h3>
                    <Badge variant="outline" className={getRoomTypeColor(room.type)}>
                      {room.type}
                    </Badge>
                  </div>
                  <span className="text-sm text-muted-foreground">Floor {room.floor}</span>
                </div>

                {/* Status */}
                <div className="flex items-center gap-2">
                  <Badge className={getStatusColor(room.status)}>
                    {getStatusIcon(room.status)}
                    <span className="ml-1 capitalize">{room.status}</span>
                  </Badge>
                </div>

                {/* Price */}
                <div className="text-lg font-semibold text-primary">${room.price}/night</div>

                {/* Amenities */}
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">Amenities:</p>
                  <div className="flex flex-wrap gap-1">
                    {room.amenities.slice(0, 3).map((amenity, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {amenity}
                      </Badge>
                    ))}
                    {room.amenities.length > 3 && (
                      <Badge variant="secondary" className="text-xs">
                        +{room.amenities.length - 3} more
                      </Badge>
                    )}
                  </div>
                </div>

                {/* Status Change */}
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">Change Status:</p>
                  <Select
                    value={room.status}
                    onValueChange={(value) => onStatusChange(room.id, value as Room["status"])}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="available">Available</SelectItem>
                      <SelectItem value="occupied">Occupied</SelectItem>
                      <SelectItem value="maintenance">Maintenance</SelectItem>
                      <SelectItem value="cleaning">Cleaning</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-2">
                  <Button variant="outline" size="sm" onClick={() => onViewRoom(room)} className="flex-1 gap-2">
                    <Eye className="h-3 w-3" />
                    View
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => onEditRoom(room)} className="flex-1 gap-2">
                    <Edit className="h-3 w-3" />
                    Edit
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredRooms.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center">
            <p className="text-muted-foreground">No rooms found matching the current filters</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
