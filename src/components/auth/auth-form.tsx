
'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/context/auth-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { useRouter, usePathname } from 'next/navigation';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import Link from 'next/link';
import { Eye, EyeOff } from 'lucide-react';

export function AuthForm() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState('customer');
  const [agbAccepted, setAgbAccepted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { signUp, signIn, user } = useAuth();
  const { toast } = useToast();
  const router = useRouter();
  const pathname = usePathname();

  const redirectToDashboard = (userRole: string | undefined) => {
    if (userRole === 'admin') {
      router.push('/admin/dashboard');
    } else {
      router.push('/dashboard');
    }
  };

  useEffect(() => {
    if (user && pathname.startsWith('/auth')) {
      redirectToDashboard(user.role);
    }
  }, [user, router, pathname]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isLogin) {
      if (password !== confirmPassword) {
        toast({ title: "Fehler", description: "Die Passwörter stimmen nicht überein.", variant: 'destructive' });
        return;
      }
      if (!agbAccepted) {
        toast({ title: "Fehler", description: "Bitte akzeptiere die AGB.", variant: 'destructive' });
        return;
      }
    }

    setIsLoading(true);
    try {
      if (isLogin) {
        const loggedInUser = await signIn(email, password);
        toast({ title: "Login erfolgreich", description: "Willkommen zurück!" });
        redirectToDashboard(loggedInUser.role);
      } else {
        await signUp(email, password, role);
        toast({ title: "Registrierung erfolgreich", description: "Willkommen! Lass uns dein Profil einrichten." });
        // After sign-up, the user state will update via the onAuthStateChanged listener,
        // and the useEffect hook will handle the redirection.
        // We can just push to the generic dashboard, and the logic will handle the rest.
        router.push('/dashboard');
      }
    } catch (error: any) {
      toast({
        title: "Fehler",
        description: error.message,
        variant: 'destructive',
      });
    } finally {
        setIsLoading(false);
    }
  };
  
  if (user && pathname.startsWith('/auth')) {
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
          {!isLogin && (
            <div className="space-y-2">
              <Label>Ich bin ein</Label>
              <RadioGroup defaultValue="customer" onValueChange={setRole} className="flex gap-4">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="customer" id="customer" />
                  <Label htmlFor="customer">Kunde</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="salon" id="salon" />
                  <Label htmlFor="salon">Salon</Label>
                </div>
              </RadioGroup>
            </div>
          )}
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
          <div className="space-y-2 relative">
            <Label htmlFor="password">Passwort</Label>
            <Input
              id="password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="pr-10"
            />
             <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute right-1 top-7 h-7 w-7 text-muted-foreground"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                <span className="sr-only">Passwort anzeigen/verbergen</span>
              </Button>
          </div>
          {!isLogin && (
            <>
              <div className="space-y-2 relative">
                <Label htmlFor="confirm-password">Passwort bestätigen</Label>
                <Input
                  id="confirm-password"
                  type={showPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  className="pr-10"
                />
                 <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-1 top-7 h-7 w-7 text-muted-foreground"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                     <span className="sr-only">Passwort anzeigen/verbergen</span>
                  </Button>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="agb" checked={agbAccepted} onCheckedChange={(checked) => setAgbAccepted(!!checked)} />
                <Label htmlFor="agb" className="text-sm font-normal">
                  Ich akzeptiere die <Link href="/terms" className="underline hover:text-primary">AGB</Link>.
                </Label>
              </div>
            </>
          )}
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
