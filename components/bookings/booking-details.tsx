"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import type { Booking } from "@/lib/types"
import { format } from "date-fns"
import { Calendar, User, Bed, Phone, Mail, MapPin, CreditCard, FileText, X } from "lucide-react"

interface BookingDetailsProps {
  booking: Booking
  onClose: () => void
  onEdit: () => void
}

export function BookingDetails({ booking, onClose, onEdit }: BookingDetailsProps) {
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

  const nights = Math.ceil((booking.checkOutDate.getTime() - booking.checkInDate.getTime()) / (1000 * 60 * 60 * 24))

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <CardTitle className="text-xl">Booking Details</CardTitle>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Booking Status */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Booking ID</p>
              <p className="font-mono">{booking.id}</p>
            </div>
            <Badge className={getStatusColor(booking.status)}>{booking.status.replace("-", " ")}</Badge>
          </div>

          <Separator />

          {/* Guest Information */}
          <div className="space-y-4">
            <h3 className="font-semibold flex items-center gap-2">
              <User className="h-4 w-4" />
              Guest Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">Name</p>
                <p className="font-medium">
                  {booking.guest?.firstName} {booking.guest?.lastName}
                </p>
              </div>
              <div>
                <p className="text-muted-foreground">Email</p>
                <p className="font-medium flex items-center gap-2">
                  <Mail className="h-3 w-3" />
                  {booking.guest?.email}
                </p>
              </div>
              <div>
                <p className="text-muted-foreground">Phone</p>
                <p className="font-medium flex items-center gap-2">
                  <Phone className="h-3 w-3" />
                  {booking.guest?.phone}
                </p>
              </div>
              <div>
                <p className="text-muted-foreground">ID Number</p>
                <p className="font-medium">{booking.guest?.idNumber}</p>
              </div>
              <div className="md:col-span-2">
                <p className="text-muted-foreground">Address</p>
                <p className="font-medium flex items-center gap-2">
                  <MapPin className="h-3 w-3" />
                  {booking.guest?.address}
                </p>
              </div>
            </div>
          </div>

          <Separator />

          {/* Room Information */}
          <div className="space-y-4">
            <h3 className="font-semibold flex items-center gap-2">
              <Bed className="h-4 w-4" />
              Room Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">Room Number</p>
                <p className="font-medium">{booking.room?.number}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Room Type</p>
                <p className="font-medium capitalize">{booking.room?.type}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Floor</p>
                <p className="font-medium">{booking.room?.floor}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Price per Night</p>
                <p className="font-medium">${booking.room?.price}</p>
              </div>
              <div className="md:col-span-2">
                <p className="text-muted-foreground">Amenities</p>
                <div className="flex flex-wrap gap-1 mt-1">
                  {booking.room?.amenities.map((amenity, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {amenity}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <Separator />

          {/* Stay Information */}
          <div className="space-y-4">
            <h3 className="font-semibold flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              Stay Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">Check-in Date</p>
                <p className="font-medium">{format(booking.checkInDate, "PPP")}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Check-out Date</p>
                <p className="font-medium">{format(booking.checkOutDate, "PPP")}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Number of Nights</p>
                <p className="font-medium">
                  {nights} night{nights !== 1 ? "s" : ""}
                </p>
              </div>
              <div>
                <p className="text-muted-foreground">Booking Date</p>
                <p className="font-medium">{format(booking.createdAt, "PPP")}</p>
              </div>
            </div>
          </div>

          {booking.specialRequests && (
            <>
              <Separator />
              <div className="space-y-2">
                <h3 className="font-semibold flex items-center gap-2">
                  <FileText className="h-4 w-4" />
                  Special Requests
                </h3>
                <p className="text-sm bg-muted p-3 rounded-lg">{booking.specialRequests}</p>
              </div>
            </>
          )}

          <Separator />

          {/* Billing Information */}
          <div className="space-y-4">
            <h3 className="font-semibold flex items-center gap-2">
              <CreditCard className="h-4 w-4" />
              Billing Information
            </h3>
            <div className="bg-muted p-4 rounded-lg space-y-2">
              <div className="flex justify-between text-sm">
                <span>
                  Room charges ({nights} nights × ${booking.room?.price})
                </span>
                <span>${booking.totalAmount}</span>
              </div>
              <Separator />
              <div className="flex justify-between font-semibold">
                <span>Total Amount</span>
                <span>${booking.totalAmount}</span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-4 pt-4">
            <Button onClick={onEdit} className="flex-1">
              Edit Booking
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
