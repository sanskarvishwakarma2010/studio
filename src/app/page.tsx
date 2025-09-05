'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Icons } from '@/components/icons';
import { useEffect, useState } from 'react';

function LoginForm() {
  return (
    <>
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" placeholder="m@example.com" />
      </div>
      <div className="space-y-2">
        <div className="flex items-center">
          <Label htmlFor="password">Password</Label>
          <Link
            href="#"
            className="ml-auto inline-block text-sm text-primary/80 hover:text-primary hover:underline"
          >
            Forgot your password?
          </Link>
        </div>
        <Input id="password" type="password" />
      </div>
      <Button type="submit" className="w-full !mt-6" asChild>
        <Link href="/dashboard">Login</Link>
      </Button>
      <div className="mt-4 text-center text-sm">
        Don&apos;t have an account?{' '}
        <Link href="#" className="text-primary/80 hover:text-primary hover:underline">
          Sign up
        </Link>
      </div>
    </>
  );
}

export default function LoginPage() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <div className="flex min-h-screen items-center justify-center bg-secondary p-4">
      <Card className="w-full max-w-md shadow-2xl">
        <CardHeader className="space-y-1 text-center">
          <div className="flex items-center justify-center gap-2">
            <Icons.logo className="h-8 w-8 text-primary" />
            <CardTitle className="font-headline text-3xl">
              MarketSight AI
            </CardTitle>
          </div>
          <CardDescription>
            Enter your credentials to access your dashboard
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {isClient ? <LoginForm /> : null}
        </CardContent>
      </Card>
    </div>
  );
}
