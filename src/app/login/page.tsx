import Image from "next/image";
import { LoginForm } from "@/features/auth/components/LoginForm";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-slate-50 via-blue-50/30 to-slate-100 px-4">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-blue-400/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-indigo-400/8 blur-3xl" />
      </div>

      <div className="relative w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-15 h-15 rounded-2xl bg-blue-900 shadow-lg shadow-primary/25 mb-4">
            <Image
              src="/images/inovtek-logo.png"
              alt="inovtek logo"
              height="50"
              width="50"
            />
          </div>
          <h1 className="text-2xl font-bold text-foreground">
            Inovtek Cipta Digital
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Sign in to your recruitment portal
          </p>
        </div>

        {/* Card */}
        <div className="bg-white/80 backdrop-blur-sm border border-white shadow-xl shadow-slate-200/50 rounded-2xl p-8">
          <LoginForm />
        </div>

        <p className="text-center text-xs text-muted-foreground mt-6">
          Secured by Supabase Auth
        </p>
      </div>
    </div>
  );
}
