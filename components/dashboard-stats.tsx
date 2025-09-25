"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { DashboardStats } from "@/lib/types"
import { Bed, Calendar, Wrench, DollarSign, TrendingUp, Users } from "lucide-react"

interface DashboardStatsProps {
  stats: DashboardStats
}

export function DashboardStatsCards({ stats }: DashboardStatsProps) {
  const statCards = [
    {
      title: "Total Rooms",
      value: stats.totalRooms,
      icon: Bed,
      description: `${stats.occupiedRooms} occupied, ${stats.availableRooms} available`,
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
    },
    {
      title: "Occupancy Rate",
      value: `${stats.occupancyRate}%`,
      icon: TrendingUp,
      description: "Current occupancy level",
      color: "text-emerald-500",
      bgColor: "bg-emerald-500/10",
    },
    {
      title: "Today Check-ins",
      value: stats.todayCheckIns,
      icon: Calendar,
      description: `${stats.todayCheckOuts} check-outs today`,
      color: "text-purple-500",
      bgColor: "bg-purple-500/10",
    },
    {
      title: "Service Requests",
      value: stats.pendingServiceRequests,
      icon: Wrench,
      description: "Pending requests",
      color: "text-orange-500",
      bgColor: "bg-orange-500/10",
    },
    {
      title: "Total Revenue",
      value: `$${stats.totalRevenue.toLocaleString()}`,
      icon: DollarSign,
      description: "This month",
      color: "text-green-500",
      bgColor: "bg-green-500/10",
    },
    {
      title: "Active Guests",
      value: stats.occupiedRooms * 2, // Assuming average 2 guests per room
      icon: Users,
      description: "Currently checked in",
      color: "text-cyan-500",
      bgColor: "bg-cyan-500/10",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {statCards.map((stat, index) => {
        const Icon = stat.icon
        return (
          <Card
            key={index}
            className="relative overflow-hidden border-0 bg-card/50 backdrop-blur-sm hover:bg-card/80 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
              <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                <Icon className={`h-4 w-4 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent className="pb-4">
              <div className="text-3xl font-bold tracking-tight mb-1">{stat.value}</div>
              <p className="text-sm text-muted-foreground">{stat.description}</p>
            </CardContent>
            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-primary/5 pointer-events-none" />
          </Card>
        )
      })}
    </div>
  )
}
