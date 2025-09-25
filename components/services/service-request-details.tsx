"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import type { ServiceRequest } from "@/lib/types"
import { format } from "date-fns"
import { User, Bed, Phone, Mail, Clock, AlertTriangle, X } from "lucide-react"

interface ServiceRequestDetailsProps {
  serviceRequest: ServiceRequest
  onClose: () => void
  onEdit: () => void
}

export function ServiceRequestDetails({ serviceRequest, onClose, onEdit }: ServiceRequestDetailsProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
      case "in-progress":
        return "bg-blue-500/10 text-blue-500 border-blue-500/20"
      case "completed":
        return "bg-green-500/10 text-green-500 border-green-500/20"
      default:
        return "bg-gray-500/10 text-gray-500 border-gray-500/20"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-500/10 text-red-500 border-red-500/20"
      case "medium":
        return "bg-orange-500/10 text-orange-500 border-orange-500/20"
      case "low":
        return "bg-green-500/10 text-green-500 border-green-500/20"
      default:
        return "bg-gray-500/10 text-gray-500 border-gray-500/20"
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "housekeeping":
        return <Bed className="h-4 w-4" />
      case "maintenance":
        return <AlertTriangle className="h-4 w-4" />
      case "room-service":
        return <User className="h-4 w-4" />
      case "concierge":
        return <User className="h-4 w-4" />
      default:
        return <User className="h-4 w-4" />
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <CardTitle className="text-xl">Service Request Details</CardTitle>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Request Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                {getTypeIcon(serviceRequest.type)}
                <h2 className="text-xl font-bold capitalize">{serviceRequest.type.replace("-", " ")} Request</h2>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge className={getStatusColor(serviceRequest.status)}>{serviceRequest.status.replace("-", " ")}</Badge>
              <Badge className={getPriorityColor(serviceRequest.priority)}>{serviceRequest.priority} priority</Badge>
            </div>
          </div>

          <Separator />

          {/* Request Information */}
          <div className="space-y-4">
            <h3 className="font-semibold">Request Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">Request ID</p>
                <p className="font-medium font-mono">{serviceRequest.id}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Service Type</p>
                <p className="font-medium capitalize">{serviceRequest.type.replace("-", " ")}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Priority</p>
                <p className="font-medium capitalize">{serviceRequest.priority}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Status</p>
                <p className="font-medium capitalize">{serviceRequest.status.replace("-", " ")}</p>
              </div>
              {serviceRequest.assignedTo && (
                <div className="md:col-span-2">
                  <p className="text-muted-foreground">Assigned To</p>
                  <p className="font-medium">{serviceRequest.assignedTo}</p>
                </div>
              )}
            </div>
          </div>

          <Separator />

          {/* Description */}
          <div className="space-y-2">
            <h3 className="font-semibold">Description</h3>
            <p className="text-sm bg-muted p-3 rounded-lg">{serviceRequest.description}</p>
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
                  {serviceRequest.booking?.guest?.firstName} {serviceRequest.booking?.guest?.lastName}
                </p>
              </div>
              <div>
                <p className="text-muted-foreground">Email</p>
                <p className="font-medium flex items-center gap-2">
                  <Mail className="h-3 w-3" />
                  {serviceRequest.booking?.guest?.email}
                </p>
              </div>
              <div>
                <p className="text-muted-foreground">Phone</p>
                <p className="font-medium flex items-center gap-2">
                  <Phone className="h-3 w-3" />
                  {serviceRequest.booking?.guest?.phone}
                </p>
              </div>
              <div>
                <p className="text-muted-foreground">Room</p>
                <p className="font-medium flex items-center gap-2">
                  <Bed className="h-3 w-3" />
                  Room {serviceRequest.booking?.room?.number}
                </p>
              </div>
            </div>
          </div>

          <Separator />

          {/* Timeline */}
          <div className="space-y-4">
            <h3 className="font-semibold flex items-center gap-2">
              <Clock className="h-4 w-4" />
              Timeline
            </h3>
            <div className="text-sm space-y-2">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Created</span>
                <span>{format(serviceRequest.createdAt, "PPP p")}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Last Updated</span>
                <span>{format(serviceRequest.updatedAt, "PPP p")}</span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-4 pt-4">
            <Button onClick={onEdit} className="flex-1">
              Edit Request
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
