"use client"

import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Spinner } from "@/components/ui/spinner"
import { Textarea } from "@/components/ui/textarea"
import apiClient, { isAxiosError } from "@/lib/api-client"
import { ValidationErrorResponse } from "@/types/api-error"
import { OrderStatus } from "@/types/order"
import { useRouter } from "next/navigation"
import { useState } from "react"


export function CancelOrderDialog({ orderNumber, orderStatus }: { orderNumber: string, orderStatus: OrderStatus }) {
  
  const router = useRouter()
  const [reason, setReason] = useState<string>("")
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)

  const cancel = async () => {
    if(isSubmitting) return
    try {
      setError(null)
      setIsSubmitting(true)
      await apiClient.post(
        `api/orders/${orderNumber}/cancel`,
        { reason: reason.trim() },
        { headers: { "Content-Type" : "application/json" } }
      )
      router.refresh()
    } catch (error) {
      if (isAxiosError<ValidationErrorResponse>(error) && error.response?.status === 422) {
        setError(error.response.data.message)
        return
      }

      setError("Something went wrong.")
    } finally {
      setIsSubmitting(false)
    }
  }
  
  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button variant="destructive">
            Cancel order
          </Button>
        }
      />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Cancel this order?</DialogTitle>
          <DialogDescription>
            The stock will be returned, and any open payment link will be
            closed.
          </DialogDescription>
        </DialogHeader>

        {
          error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )
        }

        <div className="space-y-1.5">
          <Label htmlFor="cancel-reason">
            Reason <span className="text-destructive" aria-hidden="true">*</span>
          </Label>
          <Textarea
            onChange={event => setReason(event.target.value)}
            id="cancel-reason"
            required
            rows={3}
            aria-describedby="cancel-reason-helper"
          />
          <p id="cancel-reason-helper" className="text-xs text-muted-foreground">
            Saved in the order history.
          </p>
        </div>

        {
          (orderStatus === "PAID" || orderStatus === "PROCESSING") && (
            <Alert className="border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-50">
              <AlertDescription>
                This order is already {orderStatus.toLowerCase()}. Cancelling does not refund the customer.
                Refund the payment manually in your Payment provider dashboard.
              </AlertDescription>
            </Alert>
          )
        }

        <DialogFooter>
          <DialogClose render={<Button variant="outline">Keep order</Button>} />
          <Button onClick={cancel} disabled={isSubmitting} variant="destructive">
            { isSubmitting && <Spinner className="size-3" /> }
            Cancel order
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}