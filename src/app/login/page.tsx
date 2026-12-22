import { Suspense } from "react";
import { LoginForm } from "@/app/login/LoginForm";

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="surface-card mx-auto w-full max-w-md rounded-[28px] px-6 py-12 text-center text-[#0a1f5c]">
          Loading sign in…
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
