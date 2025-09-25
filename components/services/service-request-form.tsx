"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { ServiceRequest, Booking } from "@/lib/types"

interface ServiceRequestFormProps {
  serviceRequest?: ServiceRequest
  bookings: Booking[]
  onSubmit: (requestData: Partial<ServiceRequest>) => void
  onCancel: () => void
}

export function ServiceRequestForm({ serviceRequest, bookings, onSubmit, onCancel }: ServiceRequestFormProps) {
  const [formData, setFormData] = useState({
    bookingId: serviceRequest?.bookingId || "",
    type: serviceRequest?.type || "housekeeping",
    description: serviceRequest?.description || "",
    status: serviceRequest?.status || "pending",
    priority: serviceRequest?.priority || "medium",
    assignedTo: serviceRequest?.assignedTo || "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const requestData: Partial<ServiceRequest> = {
      ...formData,
      ...(serviceRequest?.id && { id: serviceRequest.id }),
    }

    onSubmit(requestData)
  }

  // Filter bookings to only show checked-in ones
  const activeBookings = bookings.filter((booking) => booking.status === "checked-in")

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>{serviceRequest ? "Edit Service Request" : "Create New Service Request"}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="booking">Booking</Label>
            <Select
              value={formData.bookingId}
              onValueChange={(value) => setFormData({ ...formData, bookingId: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select a booking" />
              </SelectTrigger>
              <SelectContent>
                {activeBookings.map((booking) => (
                  <SelectItem key={booking.id} value={booking.id}>
                    Room {booking.room?.number} - {booking.guest?.firstName} {booking.guest?.lastName}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="type">Service Type</Label>
              <Select
                value={formData.type}
                onValueChange={(value) => setFormData({ ...formData, type: value as ServiceRequest["type"] })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="housekeeping">Housekeeping</SelectItem>
                  <SelectItem value="maintenance">Maintenance</SelectItem>
                  <SelectItem value="room-service">Room Service</SelectItem>
                  <SelectItem value="concierge">Concierge</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="priority">Priority</Label>
              <Select
                value={formData.priority}
                onValueChange={(value) => setFormData({ ...formData, priority: value as ServiceRequest["priority"] })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="Describe the service request..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={4}
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <Select
                value={formData.status}
                onValueChange={(value) => setFormData({ ...formData, status: value as ServiceRequest["status"] })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="in-progress">In Progress</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="assignedTo">Assigned To</Label>
              <Input
                id="assignedTo"
                placeholder="Staff member name (optional)"
                value={formData.assignedTo}
                onChange={(e) => setFormData({ ...formData, assignedTo: e.target.value })}
              />
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <Button type="submit" className="flex-1">
              {serviceRequest ? "Update Request" : "Create Request"}
            </Button>
            <Button type="button" variant="outline" onClick={onCancel} className="flex-1 bg-transparent hover:text-gray-700">
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
