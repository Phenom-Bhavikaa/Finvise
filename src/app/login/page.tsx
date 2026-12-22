import { Suspense } from "react";
import { LoginForm } from "@/app/login/LoginForm";

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="arcade-panel mx-auto mt-8 max-w-md p-8 text-center text-lg text-[#2de2e6]">
          LOADING PLAYER ACCESS...
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
