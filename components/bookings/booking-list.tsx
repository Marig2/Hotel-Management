"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { Booking } from "@/lib/types"
import { Search, Plus, Eye, Edit, Trash2, Calendar, User, Bed } from "lucide-react"
import { format } from "date-fns"

interface BookingListProps {
  bookings: Booking[]
  onViewBooking: (booking: Booking) => void
  onEditBooking: (booking: Booking) => void
  onDeleteBooking: (bookingId: string) => void
  onCreateBooking: () => void
}

export function BookingList({
  bookings,
  onViewBooking,
  onEditBooking,
  onDeleteBooking,
  onCreateBooking,
}: BookingListProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")

  const filteredBookings = bookings.filter((booking) => {
    const matchesSearch =
      booking.guest?.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.guest?.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.room?.number.includes(searchTerm) ||
      booking.id.includes(searchTerm)

    const matchesStatus = statusFilter === "all" || booking.status === statusFilter

    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-blue-500/10 text-blue-500 border-blue-500/20"
      case "checked-in":
        return "bg-green-500/10 text-green-500 border-green-500/20"
      case "checked-out":
        return "bg-gray-500/10 text-gray-500 border-gray-500/20"
      case "cancelled":
        return "bg-red-500/10 text-red-500 border-red-500/20"
      default:
        return "bg-gray-500/10 text-gray-500 border-gray-500/20"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex flex-col sm:flex-row gap-4 flex-1">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search bookings..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="confirmed">Confirmed</SelectItem>
              <SelectItem value="checked-in">Checked In</SelectItem>
              <SelectItem value="checked-out">Checked Out</SelectItem>
              <SelectItem value="cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button onClick={onCreateBooking} className="gap-2">
          <Plus className="h-4 w-4" />
          New Booking
        </Button>
      </div>

      <div className="grid gap-4">
        {filteredBookings.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <p className="text-muted-foreground">No bookings found</p>
            </CardContent>
          </Card>
        ) : (
          filteredBookings.map((booking) => (
            <Card key={booking.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex-1 space-y-3">
                    <div className="flex items-center gap-4 flex-wrap">
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">
                          {booking.guest?.firstName} {booking.guest?.lastName}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Bed className="h-4 w-4 text-muted-foreground" />
                        <span>Room {booking.room?.number}</span>
                      </div>
                      <Badge className={getStatusColor(booking.status)}>{booking.status.replace("-", " ")}</Badge>
                    </div>

                    <div className="flex items-center gap-6 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <span>
                          {format(booking.checkInDate, "MMM dd")} - {format(booking.checkOutDate, "MMM dd, yyyy")}
                        </span>
                      </div>
                      <div>
                        <span className="font-medium text-foreground">${booking.totalAmount}</span>
                      </div>
                    </div>

                    {booking.specialRequests && (
                      <p className="text-sm text-muted-foreground">
                        <span className="font-medium">Special requests:</span> {booking.specialRequests}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" onClick={() => onViewBooking(booking)} className="gap-2">
                      <Eye className="h-4 w-4" />
                      View
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => onEditBooking(booking)} className="gap-2">
                      <Edit className="h-4 w-4" />
                      Edit
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onDeleteBooking(booking.id)}
                      className="gap-2 text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                      Delete
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
