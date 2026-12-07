import Link from "next/link"
import { ChevronLeft } from "lucide-react"
import { toReadableDate } from "@/lib/helper"
import { OrderStatus, orderStatusBadgeClasses, orderStatusLabel } from "@/types/order"
import { Badge } from "@/components/ui/badge"

type OrderDetailHeaderProps = {
  orderNumber: string,
  createdAt: string,
  orderStatus: OrderStatus
}

export function OrderDetailHeader({ orderNumber, createdAt, orderStatus }: OrderDetailHeaderProps) {
  return (
    <header className="space-y-4">
      <Link
        href="/account/orders"
        className="-ml-1 inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ChevronLeft className="size-4" aria-hidden="true" />
        My orders
      </Link>

      <div className="space-y-1">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-xl font-semibold">
            Order { orderNumber }
          </h1>
          <Badge className={`${orderStatusBadgeClasses[orderStatus]}`}>
            {orderStatusLabel[orderStatus]}
          </Badge>
        </div>

        <p className="text-sm text-muted-foreground">Placed { toReadableDate(createdAt) }</p>
      </div>
    </header>
  )
}
