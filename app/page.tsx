"use client"

import { useState } from "react"
import { useAuth } from "@/contexts/auth-context"
import { LoginForm } from "@/components/login-form"
import { Sidebar } from "@/components/sidebar"
import { DashboardStatsCards } from "@/components/dashboard-stats"
import { BookingList } from "@/components/bookings/booking-list"
import { BookingForm } from "@/components/bookings/booking-form"
import { BookingDetails } from "@/components/bookings/booking-details"
import { RoomGrid } from "@/components/rooms/room-grid"
import { RoomDetails } from "@/components/rooms/room-details"
import { RoomForm } from "@/components/rooms/room-form"
import { ServiceRequestList } from "@/components/services/service-request-list"
import { ServiceRequestForm } from "@/components/services/service-request-form"
import { ServiceRequestDetails } from "@/components/services/service-request-details"
import { BillList } from "@/components/billing/bill-list"
import { BillForm } from "@/components/billing/bill-form"
import { BillDetails } from "@/components/billing/bill-details"
import { GuestList } from "@/components/guests/guest-list"
import { ReportsDashboard } from "@/components/reports/reports-dashboard"
import {
  mockDashboardStats,
  mockBookings,
  mockGuests,
  mockRooms,
  mockServiceRequests,
  mockBills,
} from "@/lib/mock-data"
import type { Booking, Room, ServiceRequest, Bill } from "@/lib/types"
import { useToast } from "@/hooks/use-toast"

export default function HomePage() {
  const { user } = useAuth()
  const { toast } = useToast()
  const [activeTab, setActiveTab] = useState("dashboard")

  // Booking state
  const [bookings, setBookings] = useState(mockBookings)
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null)
  const [showBookingForm, setShowBookingForm] = useState(false)
  const [showBookingDetails, setShowBookingDetails] = useState(false)
  const [editingBooking, setEditingBooking] = useState<Booking | null>(null)

  // Room state
  const [rooms, setRooms] = useState(mockRooms)
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null)
  const [showRoomForm, setShowRoomForm] = useState(false)
  const [showRoomDetails, setShowRoomDetails] = useState(false)
  const [editingRoom, setEditingRoom] = useState<Room | null>(null)

  // Service request state
  const [serviceRequests, setServiceRequests] = useState(mockServiceRequests)
  const [selectedServiceRequest, setSelectedServiceRequest] = useState<ServiceRequest | null>(null)
  const [showServiceRequestForm, setShowServiceRequestForm] = useState(false)
  const [showServiceRequestDetails, setShowServiceRequestDetails] = useState(false)
  const [editingServiceRequest, setEditingServiceRequest] = useState<ServiceRequest | null>(null)

  // Bill state
  const [bills, setBills] = useState(mockBills)
  const [selectedBill, setSelectedBill] = useState<Bill | null>(null)
  const [showBillForm, setShowBillForm] = useState(false)
  const [showBillDetails, setShowBillDetails] = useState(false)
  const [editingBill, setEditingBill] = useState<Bill | null>(null)

  if (!user) {
    return <LoginForm />
  }

  // Booking handlers
  const handleCreateBooking = () => {
    setEditingBooking(null)
    setShowBookingForm(true)
  }

  const handleEditBooking = (booking: Booking) => {
    setEditingBooking(booking)
    setShowBookingForm(true)
    setShowBookingDetails(false)
  }

  const handleViewBooking = (booking: Booking) => {
    setSelectedBooking(booking)
    setShowBookingDetails(true)
  }

  const handleDeleteBooking = (bookingId: string) => {
    setBookings(bookings.filter((b) => b.id !== bookingId))
    toast({
      title: "Booking deleted",
      description: "The booking has been successfully deleted.",
    })
  }

  const handleBookingSubmit = (bookingData: Partial<Booking>) => {
    if (editingBooking) {
      // Update existing booking
      setBookings(
        bookings.map((b) =>
          b.id === editingBooking.id
            ? {
                ...b,
                ...bookingData,
                updatedAt: new Date(),
                guest: mockGuests.find((g) => g.id === bookingData.guestId),
                room: mockRooms.find((r) => r.id === bookingData.roomId),
              }
            : b,
        ),
      )
      toast({
        title: "Booking updated",
        description: "The booking has been successfully updated.",
      })
    } else {
      // Create new booking
      const newBooking: Booking = {
        id: Date.now().toString(),
        ...(bookingData as Booking),
        createdAt: new Date(),
        updatedAt: new Date(),
        guest: mockGuests.find((g) => g.id === bookingData.guestId),
        room: mockRooms.find((r) => r.id === bookingData.roomId),
      }
      setBookings([...bookings, newBooking])
      toast({
        title: "Booking created",
        description: "The new booking has been successfully created.",
      })
    }
    setShowBookingForm(false)
    setEditingBooking(null)
  }

  // Room handlers
  const handleViewRoom = (room: Room) => {
    setSelectedRoom(room)
    setShowRoomDetails(true)
  }

  const handleEditRoom = (room: Room) => {
    setEditingRoom(room)
    setShowRoomForm(true)
    setShowRoomDetails(false)
  }

  const handleRoomStatusChange = (roomId: string, status: Room["status"]) => {
    setRooms(rooms.map((room) => (room.id === roomId ? { ...room, status, updatedAt: new Date() } : room)))
    toast({
      title: "Room status updated",
      description: `Room status has been changed to ${status}.`,
    })
  }

  const handleRoomSubmit = (roomData: Partial<Room>) => {
    if (editingRoom) {
      // Update existing room
      setRooms(rooms.map((r) => (r.id === editingRoom.id ? { ...r, ...roomData, updatedAt: new Date() } : r)))
      toast({
        title: "Room updated",
        description: "The room has been successfully updated.",
      })
    } else {
      // Create new room
      const newRoom: Room = {
        id: Date.now().toString(),
        ...(roomData as Room),
        createdAt: new Date(),
        updatedAt: new Date(),
      }
      setRooms([...rooms, newRoom])
      toast({
        title: "Room created",
        description: "The new room has been successfully created.",
      })
    }
    setShowRoomForm(false)
    setEditingRoom(null)
  }

  // Service request handlers
  const handleCreateServiceRequest = () => {
    setEditingServiceRequest(null)
    setShowServiceRequestForm(true)
  }

  const handleEditServiceRequest = (request: ServiceRequest) => {
    setEditingServiceRequest(request)
    setShowServiceRequestForm(true)
    setShowServiceRequestDetails(false)
  }

  const handleViewServiceRequest = (request: ServiceRequest) => {
    setSelectedServiceRequest(request)
    setShowServiceRequestDetails(true)
  }

  const handleDeleteServiceRequest = (requestId: string) => {
    setServiceRequests(serviceRequests.filter((r) => r.id !== requestId))
    toast({
      title: "Service request deleted",
      description: "The service request has been successfully deleted.",
    })
  }

  const handleServiceRequestSubmit = (requestData: Partial<ServiceRequest>) => {
    if (editingServiceRequest) {
      // Update existing request
      setServiceRequests(
        serviceRequests.map((r) =>
          r.id === editingServiceRequest.id
            ? {
                ...r,
                ...requestData,
                updatedAt: new Date(),
                booking: bookings.find((b) => b.id === requestData.bookingId),
              }
            : r,
        ),
      )
      toast({
        title: "Service request updated",
        description: "The service request has been successfully updated.",
      })
    } else {
      // Create new request
      const newRequest: ServiceRequest = {
        id: Date.now().toString(),
        ...(requestData as ServiceRequest),
        createdAt: new Date(),
        updatedAt: new Date(),
        booking: bookings.find((b) => b.id === requestData.bookingId),
      }
      setServiceRequests([...serviceRequests, newRequest])
      toast({
        title: "Service request created",
        description: "The new service request has been successfully created.",
      })
    }
    setShowServiceRequestForm(false)
    setEditingServiceRequest(null)
  }

  // Bill handlers
  const handleCreateBill = () => {
    setEditingBill(null)
    setShowBillForm(true)
  }

  const handleEditBill = (bill: Bill) => {
    setEditingBill(bill)
    setShowBillForm(true)
    setShowBillDetails(false)
  }

  const handleViewBill = (bill: Bill) => {
    setSelectedBill(bill)
    setShowBillDetails(true)
  }

  const handleDeleteBill = (billId: string) => {
    setBills(bills.filter((b) => b.id !== billId))
    toast({
      title: "Bill deleted",
      description: "The bill has been successfully deleted.",
    })
  }

  const handleMarkPaid = (billId: string) => {
    setBills(
      bills.map((bill) =>
        bill.id === billId
          ? {
              ...bill,
              status: "paid" as const,
              paidAt: new Date(),
              updatedAt: new Date(),
            }
          : bill,
      ),
    )
    toast({
      title: "Bill marked as paid",
      description: "The bill has been successfully marked as paid.",
    })
  }

  const handleBillSubmit = (billData: Partial<Bill>) => {
    if (editingBill) {
      // Update existing bill
      setBills(
        bills.map((b) =>
          b.id === editingBill.id
            ? {
                ...b,
                ...billData,
                updatedAt: new Date(),
                booking: bookings.find((booking) => booking.id === billData.bookingId),
                ...(billData.status === "paid" && !b.paidAt && { paidAt: new Date() }),
              }
            : b,
        ),
      )
      toast({
        title: "Bill updated",
        description: "The bill has been successfully updated.",
      })
    } else {
      // Create new bill
      const newBill: Bill = {
        id: Date.now().toString(),
        ...(billData as Bill),
        createdAt: new Date(),
        updatedAt: new Date(),
        booking: bookings.find((booking) => booking.id === billData.bookingId),
        ...(billData.status === "paid" && { paidAt: new Date() }),
      }
      setBills([...bills, newBill])
      toast({
        title: "Bill created",
        description: "The new bill has been successfully created.",
      })
    }
    setShowBillForm(false)
    setEditingBill(null)
  }

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return (
          <div className="space-y-8">
            <div className="space-y-2">
              <h1 className="text-4xl font-bold tracking-tight text-balance">Dashboard</h1>
              <p className="text-lg text-muted-foreground">
                Welcome back, {user.name}. Here's what's happening at your hotel today.
              </p>
            </div>
            <DashboardStatsCards stats={mockDashboardStats} />
          </div>
        )
      case "bookings":
        return (
          <div className="space-y-8">
            <div className="space-y-2">
              <h1 className="text-4xl font-bold tracking-tight text-balance">Bookings</h1>
              <p className="text-lg text-muted-foreground">Manage hotel bookings and reservations</p>
            </div>
            <BookingList
              bookings={bookings}
              onViewBooking={handleViewBooking}
              onEditBooking={handleEditBooking}
              onDeleteBooking={handleDeleteBooking}
              onCreateBooking={handleCreateBooking}
            />
          </div>
        )
      case "rooms":
        return (
          <div className="space-y-8">
            <div className="space-y-2">
              <h1 className="text-4xl font-bold tracking-tight text-balance">Rooms</h1>
              <p className="text-lg text-muted-foreground">Manage room status and availability</p>
            </div>
            <RoomGrid
              rooms={rooms}
              onViewRoom={handleViewRoom}
              onEditRoom={handleEditRoom}
              onStatusChange={handleRoomStatusChange}
            />
          </div>
        )
      case "guests":
        return (
          <div className="space-y-8">
            <GuestList />
          </div>
        )
      case "services":
        return (
          <div className="space-y-8">
            <div className="space-y-2">
              <h1 className="text-4xl font-bold tracking-tight text-balance">Service Requests</h1>
              <p className="text-lg text-muted-foreground">Manage service requests and maintenance</p>
            </div>
            <ServiceRequestList
              serviceRequests={serviceRequests}
              onViewRequest={handleViewServiceRequest}
              onEditRequest={handleEditServiceRequest}
              onDeleteRequest={handleDeleteServiceRequest}
              onCreateRequest={handleCreateServiceRequest}
            />
          </div>
        )
      case "billing":
        return (
          <div className="space-y-8">
            <div className="space-y-2">
              <h1 className="text-4xl font-bold tracking-tight text-balance">Billing</h1>
              <p className="text-lg text-muted-foreground">Manage bills and payments</p>
            </div>
            <BillList
              bills={bills}
              onViewBill={handleViewBill}
              onEditBill={handleEditBill}
              onDeleteBill={handleDeleteBill}
              onCreateBill={handleCreateBill}
              onMarkPaid={handleMarkPaid}
            />
          </div>
        )
      case "reports":
        return (
          <div className="space-y-8">
            <ReportsDashboard
              bookings={bookings}
              bills={bills}
              serviceRequests={serviceRequests}
              guests={mockGuests}
              rooms={rooms}
            />
          </div>
        )
      default:
        return (
          <div className="space-y-8">
            <div className="space-y-2">
              <h1 className="text-4xl font-bold tracking-tight text-balance">Coming Soon</h1>
              <p className="text-lg text-muted-foreground">This module is under development</p>
            </div>
            <div className="mt-8 p-12 border border-dashed border-border rounded-xl text-center bg-card/30">
              <p className="text-muted-foreground text-lg">Module coming soon...</p>
            </div>
          </div>
        )
    }
  }

  return (
    <div className="flex h-screen bg-background">
      <div className="w-64 flex-shrink-0">
        <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      </div>
      <main className="flex-1 overflow-auto">
        <div className="min-h-full bg-gradient-to-br from-background via-background to-muted/20">
          <div className="p-8 lg:p-12">{renderContent()}</div>
        </div>
      </main>

      {/* Booking Modals */}
      {showBookingForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <BookingForm
              booking={editingBooking || undefined}
              guests={mockGuests}
              rooms={mockRooms}
              onSubmit={handleBookingSubmit}
              onCancel={() => {
                setShowBookingForm(false)
                setEditingBooking(null)
              }}
            />
          </div>
        </div>
      )}

      {showBookingDetails && selectedBooking && (
        <BookingDetails
          booking={selectedBooking}
          onClose={() => {
            setShowBookingDetails(false)
            setSelectedBooking(null)
          }}
          onEdit={() => handleEditBooking(selectedBooking)}
        />
      )}

      {/* Room Modals */}
      {showRoomForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <RoomForm
              room={editingRoom || undefined}
              onSubmit={handleRoomSubmit}
              onCancel={() => {
                setShowRoomForm(false)
                setEditingRoom(null)
              }}
            />
          </div>
        </div>
      )}

      {showRoomDetails && selectedRoom && (
        <RoomDetails
          room={selectedRoom}
          onClose={() => {
            setShowRoomDetails(false)
            setSelectedRoom(null)
          }}
          onEdit={() => handleEditRoom(selectedRoom)}
        />
      )}

      {/* Service Request Modals */}
      {showServiceRequestForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <ServiceRequestForm
              serviceRequest={editingServiceRequest || undefined}
              bookings={bookings}
              onSubmit={handleServiceRequestSubmit}
              onCancel={() => {
                setShowServiceRequestForm(false)
                setEditingServiceRequest(null)
              }}
            />
          </div>
        </div>
      )}

      {showServiceRequestDetails && selectedServiceRequest && (
        <ServiceRequestDetails
          serviceRequest={selectedServiceRequest}
          onClose={() => {
            setShowServiceRequestDetails(false)
            setSelectedServiceRequest(null)
          }}
          onEdit={() => handleEditServiceRequest(selectedServiceRequest)}
        />
      )}

      {/* Bill Modals */}
      {showBillForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="w-full max-w-6xl max-h-[90vh] overflow-y-auto">
            <BillForm
              bill={editingBill || undefined}
              bookings={bookings}
              onSubmit={handleBillSubmit}
              onCancel={() => {
                setShowBillForm(false)
                setEditingBill(null)
              }}
            />
          </div>
        </div>
      )}

      {showBillDetails && selectedBill && (
        <BillDetails
          bill={selectedBill}
          onClose={() => {
            setShowBillDetails(false)
            setSelectedBill(null)
          }}
          onEdit={() => handleEditBill(selectedBill)}
        />
      )}
    </div>
  )
}
