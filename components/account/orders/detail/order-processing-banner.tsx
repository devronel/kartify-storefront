import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"

export function OrderProcessingBanner() {
  return (
    <section aria-labelledby="order-processing-heading">
      <Card>
        <CardContent className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <div className="space-y-1">
            <h2 id="order-processing-heading" className="text-base font-semibold">
              Preparing your order
            </h2>
            <p className="text-sm text-muted-foreground">
              Your order is being prepared. We'll update you when it's ready to ship.
            </p>
          </div>
        </CardContent>
      </Card>
    </section>
  )
}
