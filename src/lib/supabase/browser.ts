// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
"use client";
import { createBrowserClient } from "@supabase/ssr";

export function browserClient() {
  return createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    cookieOptions: { sameSite: "none", secure: true, path: "/" },
  });
}
