"use client"

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import type { Booking, Room } from "@/lib/types"

interface OccupancyChartProps {
  bookings: Booking[]
  rooms: Room[]
}

export function OccupancyChart({ bookings, rooms }: OccupancyChartProps) {
  // Generate mock occupancy data
  const generateOccupancyData = () => {
    const data = []
    const today = new Date()
    const totalRooms = rooms.length

    for (let i = 29; i >= 0; i--) {
      const date = new Date(today)
      date.setDate(date.getDate() - i)

      // Mock occupancy calculation
      const occupiedRooms = Math.floor(Math.random() * (totalRooms * 0.4)) + Math.floor(totalRooms * 0.4)
      const occupancyRate = Math.round((occupiedRooms / totalRooms) * 100)

      data.push({
        date: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
        occupancy: occupancyRate,
        occupied: occupiedRooms,
        available: totalRooms - occupiedRooms,
      })
    }

    return data
  }

  const data = generateOccupancyData()

  return (
    <div className="h-80">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
          <XAxis dataKey="date" className="text-xs fill-muted-foreground" tick={{ fontSize: 12 }} />
          <YAxis
            className="text-xs fill-muted-foreground"
            tick={{ fontSize: 12 }}
            tickFormatter={(value) => `${value}%`}
            domain={[0, 100]}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(var(--card))",
              border: "1px solid hsl(var(--border))",
              borderRadius: "6px",
            }}
            formatter={(value: number, name: string) => [
              name === "occupancy" ? `${value}%` : value,
              name === "occupancy" ? "Occupancy Rate" : name === "occupied" ? "Occupied Rooms" : "Available Rooms",
            ]}
          />
          <Area
            type="monotone"
            dataKey="occupancy"
            stroke="hsl(var(--primary))"
            fill="hsl(var(--primary))"
            fillOpacity={0.2}
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
