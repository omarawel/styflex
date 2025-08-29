
'use client';

import { useState } from 'react';
import { useAuth } from '@/context/auth-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

export function AuthForm() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { signUp, signIn, user } = useAuth();
  const { toast } = useToast();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      if (isLogin) {
        await signIn(email, password);
        toast({ title: "Login erfolgreich", description: "Willkommen zurück!" });
        router.push('/dashboard');
      } else {
        await signUp(email, password);
        toast({ title: "Registrierung erfolgreich", description: "Dein Account wurde erstellt." });
        router.push('/dashboard');
      }
    } catch (error: any) {
      toast({
        title: "Fehler",
        description: error.message,
        variant: 'destructive',
      });
    }
    setIsLoading(false);
  };
  
  if (user) {
    router.push('/dashboard');
    return null;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{isLogin ? 'Login' : 'Registrieren'}</CardTitle>
        <CardDescription>
          {isLogin ? 'Melde dich bei deinem Konto an.' : 'Erstelle einen neuen Account.'}
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="deine@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Passwort</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? 'Wird geladen...' : isLogin ? 'Login' : 'Registrieren'}
          </Button>
          <Button
            type="button"
            variant="link"
            onClick={() => setIsLogin(!isLogin)}
          >
            {isLogin ? 'Noch keinen Account? Registrieren' : 'Bereits einen Account? Login'}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
