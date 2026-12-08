import { apiServer } from "@/lib/api-server"
import { AlertCircle, PackageOpen, PackageSearch } from "lucide-react"
import { Button } from "@/components/ui/button"
import CardList from "@/components/account/orders/card-list"
import { OrderResponse, OrderStatus } from "@/types/order"
import { Paginate } from "@/types/paginate"
import KartifyPagination from "@/components/shared/kartify-pagination"
import StatusFilter from "@/components/account/orders/status-filter"
import OrdersEmptyState from "@/components/account/orders/orders-empty-state"
import OrdersFilteredEmptyState from "@/components/account/orders/orders-filtered-empty-state"
import OrdersErrorState from "@/components/account/orders/orders-error-state"

export const metadata = {
  title: "Kartify - My Orders",
}

type Props = {
  searchParams: Promise<{
    page?: number
    status?: OrderStatus
  }>;
}

export default async function OrdersPage({ searchParams }: Props) {

  try {

    const queryParams = new URLSearchParams();
    const params = await searchParams;

    if(params){

      if(params.page){
        queryParams.set("page", String(params.page))
      }
  
      if(params.status){
        queryParams.set("status", String(params.status))
      }
      
    }

    const response = await apiServer(`/api/orders?${queryParams.toString()}`)

    const payload: Paginate<OrderResponse> = response.data

    return (
      <div className="mx-auto w-full max-w-4xl space-y-6">
        
        <div>
          <h1 className="text-xl font-semibold">My orders</h1>
          <p className="text-sm text-muted-foreground">
            Track and review the orders you have placed with Kartify.
          </p>
        </div>
  
        {/* Status Filter Buttons */}
        <StatusFilter />

        {/* Order list */}
        {
          payload.totalItems > 0 ? (
            <CardList orders={response.data} />
          ) : (
            params.status ? <OrdersFilteredEmptyState /> : <OrdersEmptyState />
          )
        }


        {/* Pagination */}
        {
          payload.totalItems > payload.pageSize && (
            <KartifyPagination
              currentPage={params.page ?? 1}
              totalPages={payload.totalPages}
              visiblePages={3}
              hasPrevious={payload.hasPrevious}
              hasNext={payload.hasNext}
            />
          )
        }
        
      </div>
    )

  } catch (error: unknown) {
    return <OrdersErrorState />
  }

}
