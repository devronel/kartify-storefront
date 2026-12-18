import { Button } from "@/components/ui/button";
import { Clock } from "lucide-react";
import Link from "next/link";

export default function TokenExpired() {
  return (
    <div className="text-center">
      <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10">
        <Clock className="h-8 w-8 text-destructive" aria-hidden="true" />
      </div>
      <p className="mb-2 text-sm font-medium text-destructive">Link expired</p>
      <h2 className="mb-2 text-2xl font-bold text-foreground">This verification link has expired</h2>
      <p className="mb-8 text-muted-foreground">
        Verification links expire after a short time for your security. Request a new link to verify
        your email address.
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