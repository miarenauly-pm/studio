"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PhoneFrame } from "@/components/app/phone-frame";
import { getFirebase, googleProvider } from "@/lib/firebase";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";
import { upsertUserProfile } from "@/lib/auth";

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleEmailSignIn(e: React.FormEvent) {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    try {
      const { auth } = getFirebase();
      try {
        const cred = await signInWithEmailAndPassword(auth, email, password);
        await upsertUserProfile(cred.user);
      } catch (err: any) {
        if (err?.code === "auth/user-not-found") {
          const cred = await createUserWithEmailAndPassword(auth, email, password);
          await upsertUserProfile(cred.user);
        } else {
          throw err;
        }
      }
      window.location.href = "/properties";
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleGoogleSignIn() {
    setIsSubmitting(true);
    setError(null);
    try {
      const { auth } = getFirebase();
      const cred = await signInWithPopup(auth, googleProvider);
      await upsertUserProfile(cred.user);
      window.location.href = "/properties";
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <PhoneFrame>
      <div className="flex h-full flex-col bg-card">
        <div className="flex-1 overflow-y-auto p-5 pt-8">
          <h1 className="text-center font-headline text-3xl font-bold text-foreground">Sign In</h1>
          <p className="mt-2 text-center text-sm text-muted-foreground">
            Welcome back to TerraForge
          </p>

          <Card className="mx-auto mt-6 w-full max-w-sm">
            <CardHeader>
              <CardTitle className="text-lg">Continue with email</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleEmailSignIn} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
                {error ? (
                  <p className="text-sm text-red-600">{error}</p>
                ) : null}
                <Button type="submit" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? "Signing in..." : "Sign in with Email"}
                </Button>
              </form>

              <div className="my-4 text-center text-xs uppercase text-muted-foreground">
                or
              </div>

              <Button
                type="button"
                variant="secondary"
                className="w-full"
                onClick={handleGoogleSignIn}
                disabled={isSubmitting}
              >
                {isSubmitting ? "Connecting..." : "Continue with Google"}
              </Button>

              <p className="mt-4 text-center text-sm text-muted-foreground">
                New here? {""}
                <Link href="/register" className="underline">
                  Create an account
                </Link>
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </PhoneFrame>
  );
}


