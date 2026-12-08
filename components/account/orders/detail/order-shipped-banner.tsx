import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"

export function OrderShippedBanner() {
  return (
    <section aria-labelledby="order-shipped-heading">
      <Card>
        <CardContent className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <div className="space-y-1">
            <h2 id="order-shipped-heading" className="text-base font-semibold">
              Order shipped
            </h2>
            <p className="text-sm text-muted-foreground">
              Your order is on its way. Please wait for it to arrive.
            </p>
          </div>
        </CardContent>
      </Card>
    </section>
  )
}
