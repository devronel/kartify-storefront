import { PackageSearch } from "lucide-react";

export default function OrdersFilteredEmptyState() {
  return (
    <div className="flex min-h-64 flex-col items-center justify-center border border-dashed p-8 text-center">
      <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-muted">
        <PackageSearch
          className="size-6 text-muted-foreground"
          aria-hidden="true"
        />
      </div>
      <h2 className="text-lg font-semibold">No orders with this status</h2>
      <p className="mt-1 max-w-sm text-sm text-muted-foreground">
        Try a different status to see more orders.
      </p>
    </div>
  )
}