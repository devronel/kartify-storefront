import { Button } from "@/components/ui/button";
import { AlertCircle } from "lucide-react";

export default function OrdersErrorState() {
  return (
    <div className="flex min-h-64 flex-col items-center justify-center rounded-xl border border-dashed p-8 text-center">
      <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-muted">
        <AlertCircle
          className="size-6 text-destructive"
          aria-hidden="true"
        />
      </div>
      <h2 className="text-lg font-semibold">
        We couldn&apos;t load your orders.
      </h2>
      <p className="mt-1 max-w-sm text-sm text-muted-foreground">
        Check your connection and try again.
      </p>
      <Button variant="outline" className="mt-4">
        Try again
      </Button>
    </div>
  )
}