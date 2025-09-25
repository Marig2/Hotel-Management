"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { User, Mail, Phone, MapPin, Calendar, CreditCard, Star, Edit, Trash2, History, FileText } from "lucide-react"
import type { Guest } from "@/lib/types"
import { GuestForm } from "./guest-form"
import { mockBookings } from "@/lib/mock-data"

interface GuestDetailsProps {
  guest: Guest
  onUpdate: (guest: Guest) => void
  onDelete: (guestId: string) => void
  onClose: () => void
}

export function GuestDetails({ guest, onUpdate, onDelete, onClose }: GuestDetailsProps) {
  const [isEditOpen, setIsEditOpen] = useState(false)

  // Get guest's booking history
  const guestBookings = mockBookings.filter((booking) => booking.guestName === `${guest.firstName} ${guest.lastName}`)

  const handleUpdate = (updatedGuest: Guest) => {
    onUpdate(updatedGuest)
    setIsEditOpen(false)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-500/20 text-green-400 border-green-500/30"
      case "vip":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
      case "inactive":
        return "bg-gray-500/20 text-gray-400 border-gray-500/30"
      case "blacklisted":
        return "bg-red-500/20 text-red-400 border-red-500/30"
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/30"
    }
  }

  const getBookingStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-500/20 text-green-400 border-green-500/30"
      case "checked-in":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30"
      case "checked-out":
        return "bg-gray-500/20 text-gray-400 border-gray-500/30"
      case "cancelled":
        return "bg-red-500/20 text-red-400 border-red-500/30"
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/30"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-gray-700 rounded-full flex items-center justify-center">
            <User className="w-8 h-8 text-gray-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-bold text-white">
                {guest.firstName} {guest.lastName}
              </h2>
              {guest.status === "vip" && <Star className="w-5 h-5 text-yellow-400 fill-current" />}
            </div>
            <Badge className={getStatusColor(guest.status)}>
              {guest.status.charAt(0).toUpperCase() + guest.status.slice(1)}
            </Badge>
          </div>
        </div>
        <div className="flex space-x-2">
          <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-700 bg-transparent">
                <Edit className="w-4 h-4 mr-2" />
                Edit
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Edit Guest</DialogTitle>
              </DialogHeader>
              <GuestForm guest={guest} onSubmit={handleUpdate} onCancel={() => setIsEditOpen(false)} />
            </DialogContent>
          </Dialog>

          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="outline" className="border-red-600 text-red-400 hover:bg-red-600/10 bg-transparent">
                <Trash2 className="w-4 h-4 mr-2" />
                Delete
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent className="bg-gray-800 border-gray-700">
              <AlertDialogHeader>
                <AlertDialogTitle className="text-white">Delete Guest</AlertDialogTitle>
                <AlertDialogDescription className="text-gray-400">
                  Are you sure you want to delete this guest? This action cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel className="border-gray-600 text-gray-300 hover:bg-gray-700">
                  Cancel
                </AlertDialogCancel>
                <AlertDialogAction onClick={() => onDelete(guest.id)} className="bg-red-600 hover:bg-red-700">
                  Delete
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <User className="w-5 h-5" />
              Personal Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-2 text-gray-300">
              <Mail className="w-4 h-4 text-gray-400" />
              <span>{guest.email}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-300">
              <Phone className="w-4 h-4 text-gray-400" />
              <span>{guest.phone}</span>
            </div>
            {guest.dateOfBirth && (
              <div className="flex items-center gap-2 text-gray-300">
                <Calendar className="w-4 h-4 text-gray-400" />
                <span>{new Date(guest.dateOfBirth).toLocaleDateString()}</span>
              </div>
            )}
            {guest.nationality && (
              <div className="text-gray-300">
                <span className="text-gray-400">Nationality:</span> {guest.nationality}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <MapPin className="w-5 h-5" />
              Address
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {guest.address && <div className="text-gray-300">{guest.address}</div>}
            <div className="text-gray-300">
              {guest.city && <span>{guest.city}</span>}
              {guest.city && guest.country && <span>, </span>}
              {guest.country && <span>{guest.country}</span>}
            </div>
            {guest.postalCode && <div className="text-gray-300">{guest.postalCode}</div>}
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <CreditCard className="w-5 h-5" />
              Identification
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {guest.idType && (
              <div className="text-gray-300">
                <span className="text-gray-400">Type:</span> {guest.idType.replace("_", " ").toUpperCase()}
              </div>
            )}
            {guest.idNumber && (
              <div className="text-gray-300">
                <span className="text-gray-400">Number:</span> {guest.idNumber}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-white">Guest Statistics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-400">Total Stays:</span>
              <span className="text-white font-semibold">{guest.totalStays}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-400">Total Spent:</span>
              <span className="text-white font-semibold">${guest.totalSpent.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-400">Member Since:</span>
              <span className="text-white font-semibold">{new Date(guest.createdAt).toLocaleDateString()}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-white">Emergency Contact</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {guest.emergencyContact ? (
              <>
                <div className="text-gray-300">
                  <span className="text-gray-400">Name:</span> {guest.emergencyContact}
                </div>
                {guest.emergencyPhone && (
                  <div className="text-gray-300">
                    <span className="text-gray-400">Phone:</span> {guest.emergencyPhone}
                  </div>
                )}
              </>
            ) : (
              <div className="text-gray-400">No emergency contact information</div>
            )}
          </CardContent>
        </Card>
      </div>

      {(guest.preferences || guest.notes) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {guest.preferences && (
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Preferences</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300">{guest.preferences}</p>
              </CardContent>
            </Card>
          )}

          {guest.notes && (
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Notes</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300">{guest.notes}</p>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      <Card className="bg-gray-800 border-gray-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <History className="w-5 h-5" />
            Booking History
          </CardTitle>
        </CardHeader>
        <CardContent>
          {guestBookings.length > 0 ? (
            <div className="space-y-3">
              {guestBookings.slice(0, 5).map((booking) => (
                <div key={booking.id} className="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
                  <div>
                    <div className="text-white font-medium">Room {booking.roomNumber}</div>
                    <div className="text-sm text-gray-400">
                      {new Date(booking.checkIn).toLocaleDateString()} -{" "}
                      {new Date(booking.checkOut).toLocaleDateString()}
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge className={getBookingStatusColor(booking.status)}>
                      {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                    </Badge>
                    <div className="text-sm text-gray-400 mt-1">${booking.totalAmount.toLocaleString()}</div>
                  </div>
                </div>
              ))}
              {guestBookings.length > 5 && (
                <div className="text-center text-gray-400 text-sm">And {guestBookings.length - 5} more bookings...</div>
              )}
            </div>
          ) : (
            <div className="text-center text-gray-400 py-8">
              <FileText className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>No booking history available</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
