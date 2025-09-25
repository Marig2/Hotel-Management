"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts"
import type { ServiceRequest } from "@/lib/types"

interface ServiceRequestsChartProps {
  serviceRequests: ServiceRequest[]
}

export function ServiceRequestsChart({ serviceRequests }: ServiceRequestsChartProps) {
  // Generate service request data by type and status
  const generateServiceData = () => {
    const types = ["housekeeping", "maintenance", "room-service", "concierge"]

    return types.map((type) => {
      const typeRequests = serviceRequests.filter((req) => req.type === type)
      return {
        type: type.charAt(0).toUpperCase() + type.slice(1).replace("-", " "),
        pending: typeRequests.filter((req) => req.status === "pending").length,
        inProgress: typeRequests.filter((req) => req.status === "in-progress").length,
        completed: typeRequests.filter((req) => req.status === "completed").length,
        total: typeRequests.length,
      }
    })
  }

  const data = generateServiceData()

  return (
    <div className="h-80">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
          <XAxis dataKey="type" className="text-xs fill-muted-foreground" tick={{ fontSize: 12 }} />
          <YAxis className="text-xs fill-muted-foreground" tick={{ fontSize: 12 }} />
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(var(--card))",
              border: "1px solid hsl(var(--border))",
              borderRadius: "6px",
            }}
          />
          <Legend />
          <Bar dataKey="pending" stackId="a" fill="hsl(var(--muted))" name="Pending" />
          <Bar dataKey="inProgress" stackId="a" fill="hsl(var(--primary))" name="In Progress" />
          <Bar dataKey="completed" stackId="a" fill="hsl(var(--primary))" opacity={0.6} name="Completed" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
