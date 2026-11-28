"use client";

import { useState } from "react";
import Link from "next/link";
import { MARKETPLACE_NAME } from "@/lib/constants";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <main className="bg-[#F5F7FB] pt-28 pb-24 sm:pt-36 sm:pb-32">
      <div className="container-width">
        <div className="mx-auto max-w-md">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-10">
            <div className="mx-auto max-w-md text-center">
              <h1 className="font-display text-3xl font-bold tracking-tight text-navy-900">
                Welcome back
              </h1>
              <p className="mt-2 text-sm text-slate-600">
                Sign in to your {MARKETPLACE_NAME} account to continue to your
                dashboard.
              </p>
            </div>

            <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
              <Input
                id="email"
                label="Email address"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@zu.ac.zw"
              />
              <Input
                id="password"
                label="Password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
              />
              <Button
                type="submit"
                size="lg"
                fullWidth
                className="mt-2"
              >
                Sign In
              </Button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-600">
              New to {MARKETPLACE_NAME}?{" "}
              <Link href="/" className="font-bold text-[#123F83] hover:underline">
                Create an account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
