import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"

export function OrderDeliveredBanner() {
  return (
    <section aria-labelledby="order-delivered-heading">
      <Card>
        <CardContent className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <div className="space-y-1">
            <h2 id="order-delivered-heading" className="text-base font-semibold">
              Order delivered
            </h2>
            <p className="text-sm text-muted-foreground">
              Your order has been delivered. We hope you enjoy your purchase!
            </p>
          </div>

          <Button
            variant="outline"
            className="w-full sm:w-auto"
            nativeButton={false}
            render={<Link href="/shop" />}
          >
            Continue shopping
          </Button>
        </CardContent>
      </Card>
    </section>
  )
}
