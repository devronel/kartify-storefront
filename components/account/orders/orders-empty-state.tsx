import { Button } from "@/components/ui/button";
import { PackageOpen } from "lucide-react";
import Link from "next/link";

export default function OrdersEmptyState() {
  return (
    <div className="flex min-h-64 flex-col items-center justify-center border border-dashed p-8 text-center">
      <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-muted">
        <PackageOpen
          className="size-6 text-muted-foreground"
          aria-hidden="true"
        />
      </div>
      <h2 className="text-lg font-semibold">No orders yet</h2>
      <p className="mt-1 max-w-sm text-sm text-muted-foreground">
        Orders you place will show up here.
      </p>
      <Button
        className="mt-4"
        nativeButton={false}
        render={<Link href="/shop" />}
      >
        Start shopping
      </Button>
    </div>
  )
}