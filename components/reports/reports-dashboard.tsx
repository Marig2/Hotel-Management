"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Download, TrendingUp, TrendingDown, Users, DollarSign, Bed, Clock } from "lucide-react"
import { RevenueChart } from "./revenue-chart"
import { OccupancyChart } from "./occupancy-chart"
import { ServiceRequestsChart } from "./service-requests-chart"
import { GuestAnalytics } from "./guest-analytics"
import type { Booking, Bill, ServiceRequest, Guest, Room } from "@/lib/types"

interface ReportsDashboardProps {
  bookings: Booking[]
  bills: Bill[]
  serviceRequests: ServiceRequest[]
  guests: Guest[]
  rooms: Room[]
}

export function ReportsDashboard({ bookings, bills, serviceRequests, guests, rooms }: ReportsDashboardProps) {
  const [dateRange, setDateRange] = useState("30")

  // Calculate key metrics
  const totalRevenue = bills.reduce((sum, bill) => sum + (bill.status === "paid" ? bill.total : 0), 0)
  const pendingRevenue = bills.reduce((sum, bill) => sum + (bill.status === "pending" ? bill.total : 0), 0)
  const overdueRevenue = bills.reduce((sum, bill) => sum + (bill.status === "overdue" ? bill.total : 0), 0)

  const occupiedRooms = rooms.filter((room) => room.status === "occupied").length
  const availableRooms = rooms.filter((room) => room.status === "available").length
  const maintenanceRooms = rooms.filter((room) => room.status === "maintenance").length
  const occupancyRate = Math.round((occupiedRooms / rooms.length) * 100)

  const activeGuests = guests.filter((guest) => guest.status === "active").length
  const vipGuests = guests.filter((guest) => guest.status === "vip").length

  const pendingServices = serviceRequests.filter((req) => req.status === "pending").length
  const completedServices = serviceRequests.filter((req) => req.status === "completed").length

  const avgStayDuration =
    bookings.reduce((sum, booking) => {
      const days = Math.ceil((booking.checkOutDate.getTime() - booking.checkInDate.getTime()) / (1000 * 60 * 60 * 24))
      return sum + days
    }, 0) / bookings.length

  const handleExportReport = (type: string) => {
    // Mock export functionality
    console.log(`Exporting ${type} report...`)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-balance">Reports & Analytics</h1>
          <p className="text-muted-foreground">Comprehensive hotel performance insights</p>
        </div>
        <div className="flex items-center gap-4">
          <Select value={dateRange} onValueChange={setDateRange}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7">Last 7 days</SelectItem>
              <SelectItem value="30">Last 30 days</SelectItem>
              <SelectItem value="90">Last 90 days</SelectItem>
              <SelectItem value="365">Last year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" onClick={() => handleExportReport("summary")}>
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalRevenue.toLocaleString()}</div>
            <div className="flex items-center text-xs text-muted-foreground">
              <TrendingUp className="h-3 w-3 mr-1 text-green-500" />
              +12.5% from last month
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Occupancy Rate</CardTitle>
            <Bed className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{occupancyRate}%</div>
            <div className="flex items-center text-xs text-muted-foreground">
              <TrendingUp className="h-3 w-3 mr-1 text-green-500" />
              +5.2% from last month
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Guests</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeGuests}</div>
            <div className="flex items-center text-xs text-muted-foreground">
              <Badge variant="secondary" className="text-xs">
                {vipGuests} VIP
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Stay Duration</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{avgStayDuration.toFixed(1)} days</div>
            <div className="flex items-center text-xs text-muted-foreground">
              <TrendingDown className="h-3 w-3 mr-1 text-red-500" />
              -0.3 days from last month
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Reports Tabs */}
      <Tabs defaultValue="revenue" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="revenue">Revenue</TabsTrigger>
          <TabsTrigger value="occupancy">Occupancy</TabsTrigger>
          <TabsTrigger value="services">Services</TabsTrigger>
          <TabsTrigger value="guests">Guests</TabsTrigger>
        </TabsList>

        <TabsContent value="revenue" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Revenue Trends</CardTitle>
                <CardDescription>Daily revenue over the selected period</CardDescription>
              </CardHeader>
              <CardContent>
                <RevenueChart bills={bills} />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Revenue Breakdown</CardTitle>
                <CardDescription>Current financial status</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Paid Revenue</span>
                  <span className="text-sm font-bold text-green-600">${totalRevenue.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Pending Revenue</span>
                  <span className="text-sm font-bold text-yellow-600">${pendingRevenue.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Overdue Revenue</span>
                  <span className="text-sm font-bold text-red-600">${overdueRevenue.toLocaleString()}</span>
                </div>
                <div className="pt-4 border-t">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold">Total Expected</span>
                    <span className="text-sm font-bold">
                      ${(totalRevenue + pendingRevenue + overdueRevenue).toLocaleString()}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="occupancy" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Occupancy Trends</CardTitle>
                <CardDescription>Room occupancy rates over time</CardDescription>
              </CardHeader>
              <CardContent>
                <OccupancyChart bookings={bookings} rooms={rooms} />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Room Status</CardTitle>
                <CardDescription>Current room distribution</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Occupied</span>
                  <Badge variant="default">{occupiedRooms} rooms</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Available</span>
                  <Badge variant="secondary">{availableRooms} rooms</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Maintenance</span>
                  <Badge variant="destructive">{maintenanceRooms} rooms</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Cleaning</span>
                  <Badge variant="outline">{rooms.filter((r) => r.status === "cleaning").length} rooms</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="services" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Service Request Analytics</CardTitle>
                <CardDescription>Service request trends and completion rates</CardDescription>
              </CardHeader>
              <CardContent>
                <ServiceRequestsChart serviceRequests={serviceRequests} />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Service Summary</CardTitle>
                <CardDescription>Current service status</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Pending</span>
                  <Badge variant="secondary">{pendingServices}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">In Progress</span>
                  <Badge variant="default">{serviceRequests.filter((r) => r.status === "in-progress").length}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Completed</span>
                  <Badge variant="outline">{completedServices}</Badge>
                </div>
                <div className="pt-4 border-t">
                  <div className="text-sm font-medium mb-2">By Type</div>
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span>Housekeeping</span>
                      <span>{serviceRequests.filter((r) => r.type === "housekeeping").length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Maintenance</span>
                      <span>{serviceRequests.filter((r) => r.type === "maintenance").length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Room Service</span>
                      <span>{serviceRequests.filter((r) => r.type === "room-service").length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Concierge</span>
                      <span>{serviceRequests.filter((r) => r.type === "concierge").length}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="guests" className="space-y-6">
          <GuestAnalytics guests={guests} bookings={bookings} />
        </TabsContent>
      </Tabs>
    </div>
  )
}
