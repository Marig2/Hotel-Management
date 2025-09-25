"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { Bill } from "@/lib/types"
import { Search, Plus, Eye, Edit, Trash2, DollarSign, User, Bed, Calendar } from "lucide-react"
import { format } from "date-fns"

interface BillListProps {
  bills: Bill[]
  onViewBill: (bill: Bill) => void
  onEditBill: (bill: Bill) => void
  onDeleteBill: (billId: string) => void
  onCreateBill: () => void
  onMarkPaid: (billId: string) => void
}

export function BillList({ bills, onViewBill, onEditBill, onDeleteBill, onCreateBill, onMarkPaid }: BillListProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")

  const filteredBills = bills.filter((bill) => {
    const matchesSearch =
      bill.booking?.guest?.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bill.booking?.guest?.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bill.booking?.room?.number.includes(searchTerm) ||
      bill.id.includes(searchTerm)

    const matchesStatus = statusFilter === "all" || bill.status === statusFilter

    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
      case "paid":
        return "bg-green-500/10 text-green-500 border-green-500/20"
      case "overdue":
        return "bg-red-500/10 text-red-500 border-red-500/20"
      default:
        return "bg-gray-500/10 text-gray-500 border-gray-500/20"
    }
  }

  const totalRevenue = filteredBills.filter((bill) => bill.status === "paid").reduce((sum, bill) => sum + bill.total, 0)

  const pendingAmount = filteredBills
    .filter((bill) => bill.status === "pending")
    .reduce((sum, bill) => sum + bill.total, 0)

  const overdueAmount = filteredBills
    .filter((bill) => bill.status === "overdue")
    .reduce((sum, bill) => sum + bill.total, 0)

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">${totalRevenue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">From paid bills</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Pending Amount</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">${pendingAmount.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Awaiting payment</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Overdue Amount</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">${overdueAmount.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Past due date</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Actions */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex flex-col sm:flex-row gap-4 flex-1">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search bills..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="paid">Paid</SelectItem>
              <SelectItem value="overdue">Overdue</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button onClick={onCreateBill} className="gap-2">
          <Plus className="h-4 w-4" />
          New Bill
        </Button>
      </div>

      {/* Bills List */}
      <div className="grid gap-4">
        {filteredBills.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <p className="text-muted-foreground">No bills found</p>
            </CardContent>
          </Card>
        ) : (
          filteredBills.map((bill) => (
            <Card key={bill.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex-1 space-y-3">
                    <div className="flex items-center gap-4 flex-wrap">
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">
                          {bill.booking?.guest?.firstName} {bill.booking?.guest?.lastName}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Bed className="h-4 w-4 text-muted-foreground" />
                        <span>Room {bill.booking?.room?.number}</span>
                      </div>
                      <Badge className={getStatusColor(bill.status)}>{bill.status}</Badge>
                    </div>

                    <div className="flex items-center gap-6 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <span>Created {format(bill.createdAt, "MMM dd, yyyy")}</span>
                      </div>
                      {bill.paidAt && (
                        <div className="flex items-center gap-2">
                          <DollarSign className="h-4 w-4" />
                          <span>Paid {format(bill.paidAt, "MMM dd, yyyy")}</span>
                        </div>
                      )}
                      {bill.paymentMethod && (
                        <div>
                          <span className="font-medium text-foreground">Payment:</span> {bill.paymentMethod}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="text-sm">
                        <span className="text-muted-foreground">Subtotal:</span> ${bill.subtotal}
                      </div>
                      <div className="text-sm">
                        <span className="text-muted-foreground">Tax:</span> ${bill.tax}
                      </div>
                      <div className="text-lg font-bold text-primary">Total: ${bill.total}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {bill.status === "pending" && (
                      <Button variant="default" size="sm" onClick={() => onMarkPaid(bill.id)} className="gap-2">
                        <DollarSign className="h-4 w-4" />
                        Mark Paid
                      </Button>
                    )}
                    <Button variant="outline" size="sm" onClick={() => onViewBill(bill)} className="gap-2">
                      <Eye className="h-4 w-4" />
                      View
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => onEditBill(bill)} className="gap-2">
                      <Edit className="h-4 w-4" />
                      Edit
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onDeleteBill(bill.id)}
                      className="gap-2 text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                      Delete
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
