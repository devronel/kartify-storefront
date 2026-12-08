import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"

export function OrderPaidBanner() {
  return (
    <section aria-labelledby="order-paid-heading">
      <Card>
        <CardContent className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <div className="space-y-1">
            <h2 id="order-paid-heading" className="text-base font-semibold">
              Payment successful
            </h2>
            <p className="text-sm text-muted-foreground">
              Your payment has been received. We're preparing your order.
            </p>
          </div>
        </CardContent>
      </Card>
    </section>
  )
}
