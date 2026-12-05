"use client";

import { LogIn } from "lucide-react";
import { signIn } from "next-auth/react";
import { Button } from "@/components/ui/button";

/** Google sign-in as a secondary (outline) action. The only client part of the play CTA. */
export function SignInButton({ label, className }: { label: string; className?: string }) {
  return (
    <Button variant="outline" className={className} onClick={() => signIn("google")}>
      <LogIn />
      {label}
    </Button>
  );
}
