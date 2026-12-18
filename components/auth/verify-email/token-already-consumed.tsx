import { Button } from "@/components/ui/button";
import { MailX } from "lucide-react";
import Link from "next/link";

export default function TokenAlreadyConsumed() {
  return (
    <div className="text-center">
      <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
        <MailX className="h-8 w-8 text-muted-foreground" aria-hidden="true" />
      </div>
      <p className="mb-2 text-sm font-medium text-muted-foreground">Link already used</p>
      <h2 className="mb-2 text-2xl font-bold text-foreground">This link was already used</h2>
      <p className="mb-8 text-muted-foreground">
        This verification link has already been used. If you have already verified your email, you
        can sign in to your account.
      </p>
      <Button
        size="lg"
        className="w-full"
        nativeButton={false}
        render={<Link href="/login" />}
      >
        Go to sign in
      </Button>
    </div>
  );
}