"use client"

import Link from "next/link";
import { MailCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import apiClient, { isAxiosError } from "@/lib/api-client";
import { ApiError } from "@/types/api-error";
import { toast } from "@/components/ui/toast";
import { useState } from "react";
import { Spinner } from "@/components/ui/spinner";

export function RegisterComplete({ email }: { email: string }) {

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false)

  const resend = async () => {

    if(isSubmitting) return

    if(!email){
      toast.add({
        type: "error",
        description: "Email is required."
      })

      return
    }

    try {

      setIsSubmitting(true)

      await apiClient.post(`/api/verify-email/resend?email=${encodeURIComponent(email)}`)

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

  return (
    <div className="mx-auto w-full max-w-md text-center">
      <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
        <MailCheck className="h-8 w-8 text-primary" aria-hidden="true" />
      </div>

      <p className="mb-2 text-sm font-medium text-primary">Registration complete</p>
      <h1 className="mb-3 text-3xl font-bold text-foreground">Check your email</h1>

      <p className="text-muted-foreground">
        Your account has been created successfully.
      </p>
      <p className="mt-3 text-muted-foreground">
        A verification email has already been sent to{" "}
        <span className="font-medium text-foreground">{email}</span>.
        Please check your inbox and spam folder to verify your account.
      </p>

      <Button onClick={resend} disabled={isSubmitting} size="lg" className="mt-8 w-full">
        { isSubmitting && <Spinner /> }        
        Resend verification email
      </Button>

      <p className="mt-6 text-sm text-muted-foreground">
        Already verified?{" "}
        <Link href="/login" className="font-medium text-foreground underline underline-offset-4">
          Sign in
        </Link>
      </p>
    </div>
  );
}
