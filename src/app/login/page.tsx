"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { Lock, ArrowRight, AlertCircle, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FormField, FormLabel, FormMessage } from "@/components/forms/form-field";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { loginSchema, LoginFormData } from "@/features/auth/schemas/auth.schema";

export default function LoginPage() {
  const { login, isLoggingIn } = useAuth();
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    setErrorMsg(null);
    try {
      await login(data);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setErrorMsg(err.message || "Invalid email or password.");
      } else {
        setErrorMsg("Failed to sign in. Please check your credentials.");
      }
    }
  };

  return (
    <div className="min-h-screen bg-[var(--color-cream)] flex flex-col justify-between p-4 sm:p-6 lg:p-8">
      {/* Top Brand Nav */}
      <div className="max-w-6xl w-full mx-auto flex items-center justify-between">
        <Link href="/" className="inline-flex items-center gap-2 group">
          <ArrowLeft className="h-4 w-4 text-[var(--color-muted)] group-hover:text-[var(--color-rose-deep)] transition-colors" />
          <span className="font-serif text-xl font-bold tracking-tight text-[var(--color-ink)]">
            Glamup <span className="text-xs uppercase tracking-widest text-[var(--color-muted)] font-sans">with Rumsha</span>
          </span>
        </Link>
      </div>

      {/* Main Login Card */}
      <div className="mx-auto max-w-md w-full my-auto space-y-6">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-sand)] bg-[var(--color-surface)] px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-[var(--color-rose-deep)] shadow-sm">
            <Lock className="h-3 w-3 text-[var(--color-rose)]" />
            <span>Artist Workspace</span>
          </div>
          <h1 className="font-serif text-3xl font-bold text-[var(--color-ink)]">
            Artist Portal Login
          </h1>
          <p className="text-xs text-[var(--color-muted)]">
            Authorized access for Rumsha to manage inquiries, quotes, and calendar.
          </p>
        </div>

        <div className="rounded-3xl border border-[var(--color-line)] bg-[var(--color-surface)] p-8 shadow-[var(--shadow-card)] space-y-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {errorMsg && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 flex items-start gap-3 text-xs text-rose-800">
                <AlertCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
                <p>{errorMsg}</p>
              </div>
            )}

            <FormField>
              <FormLabel required>Artist Email</FormLabel>
              <Input
                type="email"
                placeholder="rumsha@glamup.com"
                {...register("email")}
                error={!!errors.email}
              />
              <FormMessage>{errors.email?.message}</FormMessage>
            </FormField>

            <FormField>
              <FormLabel required>Password</FormLabel>
              <Input
                type="password"
                placeholder="••••••••"
                {...register("password")}
                error={!!errors.password}
              />
              <FormMessage>{errors.password?.message}</FormMessage>
            </FormField>

            <div className="pt-2">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                isLoading={isLoggingIn}
                className="w-full gap-2 shadow-md"
              >
                Sign In to Dashboard
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </form>

          <div className="pt-4 border-t border-[var(--color-line)] text-center text-xs text-[var(--color-muted)]">
            <span>Customer looking for your booking? </span>
            <Link href="/booking-access" className="font-semibold text-[var(--color-rose-deep)] hover:underline">
              Track your booking here
            </Link>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center text-xs text-[var(--color-muted)] py-4">
        © 2026 Glamup With Rumsha. Secure artist operations.
      </div>
    </div>
  );
}
