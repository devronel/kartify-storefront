import { Button } from "@/components/ui/button";
import { CircleCheck, MailCheck } from "lucide-react";
import Link from "next/link";

export default function VerifyEmailAddress(){
  return (
    <div className="text-center">
      <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
        <MailCheck className="h-8 w-8 text-primary" aria-hidden="true" />
      </div>
      <h1 className="mb-2 text-3xl font-bold text-foreground">Verify your email address</h1>
      <p className="mb-8 text-muted-foreground">
        Your verification link is valid. Click the button below to verify your email address.
      </p>
      <Button size="lg" className="w-full">
        Verify Email Address
      </Button>
    </div>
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