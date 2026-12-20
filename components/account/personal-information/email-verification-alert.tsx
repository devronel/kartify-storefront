"use client"

import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "@/components/ui/toast";
import { useAuth } from "@/context/AuthContext";
import apiClient, { isAxiosError } from "@/lib/api-client";
import { ApiError } from "@/types/api-error";
import { AlertTriangleIcon } from "lucide-react";
import { useState } from "react";

export default function EmailVerificationAlert(){

  const { user } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false)


  const resend = async () => {

    if(isSubmitting) return

    if(!user?.email){
      toast.add({
        type: "error",
        description: "Email is required."
      })

      return
    }

    try {

      setIsSubmitting(true)

      await apiClient.post(`/api/verify-email/resend?email=${encodeURIComponent(user.email)}`)

      toast.add({
        title: "Verification email sent",
        description: "Please check your inbox and follow the link to verify your email address.",
      })

    } catch (error: unknown) {

      if(isAxiosError<ApiError>(error)){

        toast.add({
          type: "error",
          description: error.response?.data.message
        })

        return
      }

      toast.add({
        type: "error",
        description: "Something's wrong."
      })

    } finally {
      setIsSubmitting(false)
    }
  }

  if(user && !user.isEmailVerified){
    return (
      <Alert className="w-full border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-50">
        <AlertTriangleIcon />
        <AlertTitle>Verify your email address</AlertTitle>
        <AlertDescription className="max-w-md">
          Your email address hasn't been verified yet. Check your inbox for a
          verification link, or request a new one if you haven't received it.
        </AlertDescription>
        <AlertAction>
          <Button onClick={resend} disabled={isSubmitting} size="xs" variant="default">
            { isSubmitting && <Spinner className="size-3" /> }
            Resend verification email
          </Button>
        </AlertAction>
      </Alert>
    )
  }

  return null

}