"use client";

import { useState } from "react";
import { signIn } from "../actions";
import { Input } from "@/shared/components/ui/input";
import { FormError } from "@/shared/components/FormError";
import { SubmitButton } from "@/shared/components/SubmitButton";
import { Eye, EyeOff } from "lucide-react";

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    setError(null);
    const fd = new FormData(e.currentTarget);
    const result = await signIn({
      email: fd.get("email"),
      password: fd.get("password"),
    });
    if (result?.error) {
      setError(result.error);
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-1.5">
        <label className="text-sm font-medium text-foreground">Email</label>
        <Input
          name="email"
          type="email"
          placeholder="recruiter@company.com"
          required
          autoComplete="email"
          className="h-10"
          disabled={loading}
          onChange={() => setError(null)}
        />
      </div>

      <div className="space-y-1.5">
        <label className="text-sm font-medium text-foreground">Password</label>
        <div className="relative">
          <Input
            name="password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            required
            autoComplete="current-password"
            className="h-10 pr-10"
            disabled={loading}
            onChange={() => setError(null)}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            disabled={loading}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors disabled:opacity-50"
          >
            {showPassword ? (
              <EyeOff className="w-4 h-4" />
            ) : (
              <Eye className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {error && <FormError message={error} />}

      <SubmitButton loading={loading} className="w-full h-10">
        Sign In
      </SubmitButton>

      <div className="pt-2 border-t border-border">
        <p className="text-xs text-muted-foreground text-center">
          Use email: <strong>admin@gmail.com </strong>and password:{" "}
          <strong>Admin123</strong> to access Demo
        </p>
      </div>
    </form>
  );
}
