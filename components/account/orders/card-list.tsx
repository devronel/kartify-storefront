"use client"

import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "@/components/ui/toast";
import apiClient from "@/lib/api-client";
import { moneyFormat, toReadableDate } from "@/lib/helper";
import { cn } from "@/lib/utils";
import { ApiError } from "@/types/api-error";
import { OrderResponse, OrderStatus, orderStatusBadgeClasses, orderStatusLabel } from "@/types/order";
import { Paginate } from "@/types/paginate";
import { isAxiosError } from "axios";
import Link from "next/link";
import { useState } from "react";

type CardListProps = {
  orders: Paginate<OrderResponse>
}

export default function CardList({ orders }: CardListProps){

  return (
    <>
      <ul className="space-y-4">
        {
          orders.payload.map(order => {
            return (
              <li key={order.orderNumber}>
                <article className="bg-card text-sm text-card-foreground shadow-xs ring-1 ring-foreground/10">
                  <div className="flex flex-col gap-5 p-4 sm:p-6 md:flex-row md:items-center md:justify-between">
                    <div className="min-w-0 flex-1 space-y-4">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="min-w-0">
                          <Link
                            href={`orders/${order.orderNumber}`}
                            className="font-medium text-foreground hover:underline"
                          >
                            { order.orderNumber }
                          </Link>
                          <p className="mt-0.5 text-xs text-muted-foreground">
                            {toReadableDate(order.createdAt)}
                          </p>
                        </div>
                        <Badge className={`${orderStatusBadgeClasses[order.status]}`}>
                          {orderStatusLabel[order.status]}
                        </Badge>
                      </div>

                      <ul className="space-y-2.5">
                        {
                          order.orderItems.map(orderItem => {
                            return (
                              <li key={orderItem.id} className="flex items-center gap-3">
                                <div className="flex size-10 shrink-0 items-center justify-center rounded-md bg-muted">
                                  <img src={orderItem.productImage} alt={orderItem.productName} />
                                </div>
                                <span className="truncate text-foreground">
                                  { orderItem.productName }
                                </span>
                              </li>
                            )
                          })
                        }
                        {
                          order.itemCount > 3 ? (
                            <li className="pl-13 text-xs text-muted-foreground">
                              +{ order.itemCount - 3 } more item{ order.itemCount - 3 > 1 ? "s" : "" }
                            </li>
                          ) : null
                        }
                      </ul>

                    </div>

                    <div className="flex flex-col gap-3 border-t pt-4 md:w-56 md:shrink-0 md:border-t-0 md:border-l md:pt-0 md:pl-6">
                      <div className="flex items-center justify-between gap-3 md:flex-col md:items-end md:gap-1">
                        <span className="text-xs text-muted-foreground">
                          { order.itemCount } item
                        </span>
                        <span className="text-base font-semibold text-foreground">
                          &#8369;{moneyFormat.format(order.total)}
                        </span>
                      </div>
                      <div className="flex flex-col gap-2">
                        <PayButton orderNumber={order.orderNumber} />
                        {/* {
                          order.isPayable && (
                          )
                        } */}
                        {
                          order.paymentAction === "RETRY" && (
                            <RetryPayment 
                              orderNumber={order.orderNumber}
                            />
                          )
                        }
                        <Link href={`/account/orders/${order.orderNumber}`} className={cn(buttonVariants({ variant: "outline" }), "w-full")}>
                          View order
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              </li>
            )
          })
        }
      </ul>
      
      {/* TODO(logic): pagination */}
      
    </>
  )
}


// Retry payment button
const RetryPayment = ({ orderNumber }: { orderNumber: string }) => {
  
  const [isRetrying, setIsRetrying] = useState<boolean>(false)

   // Retry Payment
  const retry = async () => {

    if(isRetrying) return

    try {
      
      setIsRetrying(true)
      
      const response = await apiClient.post(`/api/checkout/retry/${orderNumber}`)

      const payload = response.data

      if(payload.checkoutUrl){
        window.location.replace(response.data.checkoutUrl)
      }
      
    } catch (error: unknown) {

      if (!isAxiosError<ApiError>(error) || !error.response) {
        toast.add({
          type: "Something wen't wrong",
          description: "We couldn't reach the server. If an order was placed, you'll find it in My orders.",
          priority: "high",
        })
        return;
      }

      const { data } = error.response

      toast.add({
        type: "Error",
        description: data.message ?? data.error,
        priority: "high",
      })

    } finally {
      setIsRetrying(false)
    }
  }

  return <Button onClick={retry} disabled={isRetrying}>Try again</Button>
}


// Pay button
const PayButton = ({ orderNumber }: { orderNumber: string }) => {
  
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false)

  const pay = async () => {

    if(isSubmitting) return

    try {

      setIsSubmitting(true)

      const response = await apiClient.get(`/api/orders/${orderNumber}/pay`);
      window.location.href = response.data
    } catch (error) {
      let message = "Something went wrong.";

      if (isAxiosError(error)) {
        message = error.response?.data?.message ?? message;
      }

      toast.add({
        type: "Error",
        description: message
      });
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Button onClick={pay}>
      { isSubmitting && <Spinner className="size-3"/> }
      Pay now
    </Button>
  )
}