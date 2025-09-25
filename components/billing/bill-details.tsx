"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import type { Bill } from "@/lib/types"
import { format } from "date-fns"
import { Calendar, User, Bed, Phone, Mail, DollarSign, FileText, X, Download } from "lucide-react"

interface BillDetailsProps {
  bill: Bill
  onClose: () => void
  onEdit: () => void
}

export function BillDetails({ bill, onClose, onEdit }: BillDetailsProps) {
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

  const handleDownloadInvoice = () => {
    // In a real application, this would generate and download a PDF invoice
    alert("Invoice download functionality would be implemented here")
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <CardTitle className="text-xl">Bill Details</CardTitle>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Bill Header */}
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">Invoice #{bill.id}</h2>
              <p className="text-muted-foreground">Created {format(bill.createdAt, "PPP")}</p>
            </div>
            <Badge className={getStatusColor(bill.status)}>{bill.status.toUpperCase()}</Badge>
          </div>

          <Separator />

          {/* Guest and Booking Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="font-semibold flex items-center gap-2">
                <User className="h-4 w-4" />
                Guest Information
              </h3>
              <div className="text-sm space-y-2">
                <div>
                  <p className="text-muted-foreground">Name</p>
                  <p className="font-medium">
                    {bill.booking?.guest?.firstName} {bill.booking?.guest?.lastName}
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground">Email</p>
                  <p className="font-medium flex items-center gap-2">
                    <Mail className="h-3 w-3" />
                    {bill.booking?.guest?.email}
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground">Phone</p>
                  <p className="font-medium flex items-center gap-2">
                    <Phone className="h-3 w-3" />
                    {bill.booking?.guest?.phone}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold flex items-center gap-2">
                <Bed className="h-4 w-4" />
                Booking Information
              </h3>
              <div className="text-sm space-y-2">
                <div>
                  <p className="text-muted-foreground">Room</p>
                  <p className="font-medium">Room {bill.booking?.room?.number}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Check-in</p>
                  <p className="font-medium">{bill.booking?.checkInDate && format(bill.booking.checkInDate, "PPP")}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Check-out</p>
                  <p className="font-medium">
                    {bill.booking?.checkOutDate && format(bill.booking.checkOutDate, "PPP")}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <Separator />

          {/* Bill Items */}
          <div className="space-y-4">
            <h3 className="font-semibold flex items-center gap-2">
              <FileText className="h-4 w-4" />
              Bill Items
            </h3>
            <div className="border rounded-lg overflow-hidden">
              <table className="w-full">
                <thead className="bg-muted">
                  <tr>
                    <th className="text-left p-3 font-medium">Description</th>
                    <th className="text-center p-3 font-medium">Qty</th>
                    <th className="text-right p-3 font-medium">Unit Price</th>
                    <th className="text-right p-3 font-medium">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {bill.items.map((item, index) => (
                    <tr key={item.id} className={index % 2 === 0 ? "bg-background" : "bg-muted/50"}>
                      <td className="p-3">{item.description}</td>
                      <td className="p-3 text-center">{item.quantity}</td>
                      <td className="p-3 text-right">${item.unitPrice.toFixed(2)}</td>
                      <td className="p-3 text-right font-medium">${item.total.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <Separator />

          {/* Bill Summary */}
          <div className="space-y-4">
            <h3 className="font-semibold flex items-center gap-2">
              <DollarSign className="h-4 w-4" />
              Payment Summary
            </h3>
            <div className="bg-muted p-4 rounded-lg space-y-2">
              <div className="flex justify-between text-sm">
                <span>Subtotal:</span>
                <span>${bill.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Tax:</span>
                <span>${bill.tax.toFixed(2)}</span>
              </div>
              <Separator />
              <div className="flex justify-between text-lg font-bold">
                <span>Total Amount:</span>
                <span>${bill.total.toFixed(2)}</span>
              </div>
              {bill.status === "paid" && (
                <>
                  <Separator />
                  <div className="text-sm space-y-1">
                    <div className="flex justify-between">
                      <span>Payment Method:</span>
                      <span className="capitalize">{bill.paymentMethod}</span>
                    </div>
                    {bill.paidAt && (
                      <div className="flex justify-between">
                        <span>Paid On:</span>
                        <span>{format(bill.paidAt, "PPP p")}</span>
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>

          <Separator />

          {/* Timeline */}
          <div className="space-y-4">
            <h3 className="font-semibold flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              Timeline
            </h3>
            <div className="text-sm space-y-2">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Bill Created</span>
                <span>{format(bill.createdAt, "PPP p")}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Last Updated</span>
                <span>{format(bill.updatedAt, "PPP p")}</span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-4 pt-4">
            <Button onClick={handleDownloadInvoice} variant="outline" className="flex-1 gap-2 bg-transparent">
              <Download className="h-4 w-4" />
              Download Invoice
            </Button>
            <Button onClick={onEdit} className="flex-1">
              Edit Bill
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
