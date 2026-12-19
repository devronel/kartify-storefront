import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import { toast } from "@/components/ui/toast"
import apiClient, { isAxiosError } from "@/lib/api-client"
import { ApiError } from "@/types/api-error"
import { useState } from "react"

export default function PayButton({ orderNumber }: { orderNumber: string }) {
  
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false)

  const pay = async () => {

    if(isSubmitting) return

    try {

      setIsSubmitting(true)

      const response = await apiClient.get(`/api/orders/${orderNumber}/pay`);
      window.location.href = response.data
    } catch (error: unknown) {

      let message = "Something went wrong.";
      
      if (isAxiosError<ApiError>(error)) {
        message = error.response?.data?.message ?? message;
      }

      toast.add({
        type: "error",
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