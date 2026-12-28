"use client";

import { Button } from "@/components/ui/button";
import { signInWithGoogle } from "@/lib/sign-in";
import { useTranslations } from "next-intl";

export default function LoginButton({
  className = "",
}: {
  className?: string;
}) {
  const t = useTranslations("homepage");
  return (
    <Button className={className} onClick={() => signInWithGoogle("menu")}>
      {t("login")}
    </Button>
  );
}
