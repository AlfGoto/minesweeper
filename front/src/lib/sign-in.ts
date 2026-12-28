import { signIn } from "next-auth/react";
import { track, type SignInPlacement } from "@/lib/analytics";

/** Starts the Google sign-in and records which button was used. */
export function signInWithGoogle(placement: SignInPlacement) {
  track("sign_in_clicked", { placement }, { leavingPage: true });
  return signIn("google");
}
