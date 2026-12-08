import { CancelOrderDialog } from "@/components/account/orders/detail/cancel-order-dialog"
import { OrderCancelledBanner } from "@/components/account/orders/detail/order-cancelled-banner"
import { OrderDeliveredBanner } from "@/components/account/orders/detail/order-delivered-banner"
import { OrderDetailAddressCard } from "@/components/account/orders/detail/order-detail-address-card"
import { OrderDetailBanner } from "@/components/account/orders/detail/order-detail-banner"
import { OrderDetailHeader } from "@/components/account/orders/detail/order-detail-header"
import { OrderDetailItemsCard } from "@/components/account/orders/detail/order-detail-items-card"
import { OrderDetailPaymentCard } from "@/components/account/orders/detail/order-detail-payment-card"
import { OrderDetailSummaryCard } from "@/components/account/orders/detail/order-detail-summary-card"
import { OrderDetailTimeline } from "@/components/account/orders/detail/order-detail-timeline"
import { OrderNotFound } from "@/components/account/orders/detail/order-not-found"
import { OrderPaidBanner } from "@/components/account/orders/detail/order-paid-banner"
import { OrderProcessingBanner } from "@/components/account/orders/detail/order-processing-banner"
import { OrderShippedBanner } from "@/components/account/orders/detail/order-shipped-banner"
import { apiServer } from "@/lib/api-server"
import { OrderDetailsResponse, OrderStatus, PaymentAction } from "@/types/order"

export const metadata = {
  title: "Kartify - Order details",
}

type Props = {
  params: Promise<{ order_number: string }>;
}

export default async function OrderDetailPage({ params }: Props) {

  const { order_number } = await params;

  try {
    
    const response = await apiServer(`api/orders/${order_number}`)

    const payload: OrderDetailsResponse = response.data

    return (
      <div className="mx-auto w-full max-w-4xl space-y-6">
        
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <OrderDetailHeader
            orderNumber={payload.orderNumber} 
            createdAt={payload.createdAt} 
            orderStatus={payload.status}
          />
          {
            payload.isCancellable && (
              <div className="w-full md:w-auto md:shrink-0">
                <CancelOrderDialog 
                  orderNumber={payload.orderNumber}
                  orderStatus={payload.status}
                />
              </div>
            )
          }
        </div>

        {
          payload.paymentAction !== "NONE" && (
            <OrderDetailBanner
              paymentAction={payload.paymentAction}
              orderNumber={payload.orderNumber}
            />
          )
        }

        {payload.paymentAction === "NONE" && <OrderBanner status={payload.status} />}
  
        <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_18rem] md:items-start">
          <div className="contents md:flex md:flex-col md:gap-6">
            <div className="order-1">
              <OrderDetailItemsCard 
                items={payload.orderItems}
              />
            </div>
            <div className="order-5 md:order-0">
              <OrderDetailTimeline 
                timelines={payload.timeline}
              />
            </div>
          </div>
  
          <div className="contents md:flex md:flex-col md:gap-6">
            <div className="order-2 md:order-0">
              <OrderDetailSummaryCard 
                subtotal={payload.subtotal}
                total={payload.total}
              />
            </div>
            <div className="order-3 md:order-0">
              <OrderDetailPaymentCard 
                paymentMethod={payload.payment.paymentMethod}
                paymentStatus={payload.payment.status}
              />
            </div>
            <div className="order-4 md:order-0">
              <OrderDetailAddressCard 
                shippingRecipientName={payload.shippingRecipientName}
                shippingPhone={payload.shippingPhone}
                shippingAddressLine1={payload.shippingAddressLine1}
                shippingBarangay={payload.shippingBarangay}
                shippingCity={payload.shippingCity}
                shippingProvince={payload.shippingProvince}
                shippingPostalCode={payload.shippingPostalCode}
                shippingCountry={payload.shippingCountry}
              />
            </div>
          </div>
        </div>
      </div>
    )

  } catch (error) {
    return <OrderNotFound />
  }

}


const OrderBanner = ({status }: { status: OrderStatus }) => {
  
  if(status == "CANCELLED"){
    return <OrderCancelledBanner />
  }

  if(status == "SHIPPED") {
    return <OrderShippedBanner />
  }

  if(status == "PROCESSING"){
    return <OrderProcessingBanner />
  }

  if(status == "DELIVERED"){
    return <OrderDeliveredBanner />
  }

  return <OrderPaidBanner />

}