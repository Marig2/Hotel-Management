"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts"
import type { Guest, Booking } from "@/lib/types"

interface GuestAnalyticsProps {
  guests: Guest[]
  bookings: Booking[]
}

export function GuestAnalytics({ guests, bookings }: GuestAnalyticsProps) {
  // Guest status distribution
  const statusData = [
    { name: "Active", value: guests.filter((g) => g.status === "active").length, color: "hsl(var(--primary))" },
    { name: "VIP", value: guests.filter((g) => g.status === "vip").length, color: "hsl(var(--chart-2))" },
    { name: "Inactive", value: guests.filter((g) => g.status === "inactive").length, color: "hsl(var(--muted))" },
  ]

  // Nationality distribution (top 5)
  const nationalityCount = guests.reduce(
    (acc, guest) => {
      acc[guest.nationality] = (acc[guest.nationality] || 0) + 1
      return acc
    },
    {} as Record<string, number>,
  )

  const nationalityData = Object.entries(nationalityCount)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5)
    .map(([nationality, count]) => ({ nationality, count }))

  // Guest spending analysis
  const spendingRanges = [
    { range: "$0-1000", count: guests.filter((g) => g.totalSpent < 1000).length },
    { range: "$1000-5000", count: guests.filter((g) => g.totalSpent >= 1000 && g.totalSpent < 5000).length },
    { range: "$5000-10000", count: guests.filter((g) => g.totalSpent >= 5000 && g.totalSpent < 10000).length },
    { range: "$10000+", count: guests.filter((g) => g.totalSpent >= 10000).length },
  ]

  const avgSpending = guests.reduce((sum, guest) => sum + guest.totalSpent, 0) / guests.length
  const avgStays = guests.reduce((sum, guest) => sum + guest.totalStays, 0) / guests.length

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Guest Status Distribution</CardTitle>
          <CardDescription>Current guest status breakdown</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "6px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-4 mt-4">
            {statusData.map((item, index) => (
              <div key={index} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-sm">
                  {item.name}: {item.value}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Guest Spending Analysis</CardTitle>
          <CardDescription>Distribution of guest spending ranges</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={spendingRanges}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="range" className="text-xs fill-muted-foreground" tick={{ fontSize: 12 }} />
                <YAxis className="text-xs fill-muted-foreground" tick={{ fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "6px",
                  }}
                />
                <Bar dataKey="count" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Top Nationalities</CardTitle>
          <CardDescription>Most common guest nationalities</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {nationalityData.map((item, index) => (
            <div key={index} className="flex items-center justify-between">
              <span className="text-sm font-medium">{item.nationality}</span>
              <Badge variant="secondary">{item.count} guests</Badge>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Guest Metrics</CardTitle>
          <CardDescription>Key guest performance indicators</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Total Guests</span>
              <span className="text-2xl font-bold">{guests.length}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Average Spending</span>
              <span className="text-2xl font-bold">${avgSpending.toLocaleString()}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Average Stays</span>
              <span className="text-2xl font-bold">{avgStays.toFixed(1)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">VIP Guests</span>
              <Badge variant="default">{guests.filter((g) => g.status === "vip").length}</Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
