"use client";

import { LogIn } from "lucide-react";
import { signInWithGoogle } from "@/lib/sign-in";
import type { SignInPlacement } from "@/lib/analytics";
import { Button } from "@/components/ui/button";

/** Google sign-in as a secondary (outline) action. The only client part of the play CTA. */
export function SignInButton({
  label,
  placement,
  className,
}: {
  label: string;
  placement: SignInPlacement;
  className?: string;
}) {
  return (
    <Button variant="outline" className={className} onClick={() => signInWithGoogle(placement)}>
      <LogIn />
      {label}
    </Button>
  );
}
