// Core data types for the hotel management system

export interface User {
  id: string
  email: string
  name: string
  role: "admin" | "manager" | "receptionist" | "housekeeping"
  createdAt: Date
  updatedAt: Date
}

export interface Guest {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  dateOfBirth?: string
  nationality?: string
  address?: string
  city?: string
  country?: string
  postalCode?: string
  idType?: "passport" | "drivers_license" | "national_id" | "other"
  idNumber?: string
  status: "active" | "vip" | "inactive" | "blacklisted"
  preferences?: string
  notes?: string
  emergencyContact?: string
  emergencyPhone?: string
  totalStays: number
  totalSpent: number
  createdAt: string
}

export interface Room {
  id: string
  number: string
  type: "single" | "double" | "suite" | "deluxe"
  status: "available" | "occupied" | "maintenance" | "cleaning"
  floor: number
  price: number
  amenities: string[]
  createdAt: Date
  updatedAt: Date
}

export interface Booking {
  id: string
  guestId: string
  roomId: string
  checkInDate: Date
  checkOutDate: Date
  status: "confirmed" | "checked-in" | "checked-out" | "cancelled"
  totalAmount: number
  specialRequests?: string
  createdAt: Date
  updatedAt: Date
  guest?: Guest
  room?: Room
}

export interface ServiceRequest {
  id: string
  bookingId: string
  type: "housekeeping" | "maintenance" | "room-service" | "concierge"
  description: string
  status: "pending" | "in-progress" | "completed"
  priority: "low" | "medium" | "high"
  assignedTo?: string
  createdAt: Date
  updatedAt: Date
  booking?: Booking
}

export interface Bill {
  id: string
  bookingId: string
  items: BillItem[]
  subtotal: number
  tax: number
  total: number
  status: "pending" | "paid" | "overdue"
  paymentMethod?: "cash" | "card" | "transfer"
  paidAt?: Date
  createdAt: Date
  updatedAt: Date
  booking?: Booking
}

export interface BillItem {
  id: string
  description: string
  quantity: number
  unitPrice: number
  total: number
}

export interface DashboardStats {
  totalRooms: number
  occupiedRooms: number
  availableRooms: number
  maintenanceRooms: number
  todayCheckIns: number
  todayCheckOuts: number
  pendingServiceRequests: number
  totalRevenue: number
  occupancyRate: number
}
