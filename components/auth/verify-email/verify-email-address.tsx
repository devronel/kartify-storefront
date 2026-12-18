"use client"

import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "@/components/ui/toast";
import apiClient, { isAxiosError } from "@/lib/api-client";
import { ApiError } from "@/types/api-error";
import { CircleCheck, MailCheck } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function VerifyEmailAddress({ token }: { token: string }){

  const [isVerified, setIsVerified] = useState<boolean>(false)
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false)


  const verifyEmail = async () => {

    if(isSubmitting) return

    try {

      setIsSubmitting(true)

      await apiClient.post(`/api/verify-email?token=${token}`)

      setIsVerified(true)

    } catch (error: unknown) {

      if(isAxiosError<ApiError>(error)){
        toast.add({
          type: "Error",
          description: error.response?.data.message
        })
        
        return
      }

      toast.add({
        type: "Error",
        description: "Something's wrong."
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      {
        isVerified ? <EmailVerified /> : (
          <div className="text-center">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <MailCheck className="h-8 w-8 text-primary" aria-hidden="true" />
            </div>
            <h1 className="mb-2 text-3xl font-bold text-foreground">Verify your email address</h1>
            <p className="mb-8 text-muted-foreground">
              Your verification link is valid. Click the button below to verify your email address.
            </p>
            <Button onClick={verifyEmail} disabled={isSubmitting} size="lg" className="w-full">
              { isSubmitting && <Spinner /> }
              Verify Email Address
            </Button>
          </div>
        )
      }
    </>
  );
}

const EmailVerified = () => {
  return (
    <div className="text-center">
      <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
        <CircleCheck className="h-8 w-8 text-primary" aria-hidden="true" />
      </div>
      <p className="mb-2 text-sm font-medium text-primary">Email verified</p>
      <h1 className="mb-2 text-3xl font-bold text-foreground">Your email is verified</h1>
      <p className="mb-8 text-muted-foreground">
        Thanks for confirming your email address. Your Kartify account is ready to use.
      </p>
      {/* TODO(logic): redirect to the intended page or dashboard after verification if needed */}
      <Button
        size="lg"
        className="w-full"
        nativeButton={false}
        render={<Link href="/login" />}
      >
        Continue to sign in
      </Button>
    </div>
  );
}