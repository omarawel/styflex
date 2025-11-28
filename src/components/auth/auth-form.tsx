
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
  const [authFlow, setAuthFlow] = useState<'login' | 'register' | 'forgotPassword'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState('customer');
  const [agbAccepted, setAgbAccepted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { signUp, signIn, sendPasswordReset, user } = useAuth();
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
    if (user && user.emailVerified && pathname.startsWith('/auth')) {
      redirectToDashboard(user.role);
    }
  }, [user, router, pathname]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
        if (authFlow === 'login') {
            const loggedInUser = await signIn(email, password);
            toast({ title: "Login erfolgreich", description: "Willkommen zurück!" });
            redirectToDashboard(loggedInUser.role);
        } else if (authFlow === 'register') {
            if (password !== confirmPassword) {
                toast({ title: "Fehler", description: "Die Passwörter stimmen nicht überein.", variant: 'destructive' });
                setIsLoading(false);
                return;
            }
            if (!agbAccepted) {
                toast({ title: "Fehler", description: "Bitte akzeptiere die AGB.", variant: 'destructive' });
                setIsLoading(false);
                return;
            }
            await signUp(email, password, role, name);
            toast({ 
                title: "Registrierung erfolgreich!", 
                description: "Wir haben Ihnen eine Bestätigungs-E-Mail gesendet. Bitte überprüfen Sie Ihr Postfach (und den Spam-Ordner), um Ihr Konto zu aktivieren.",
                duration: 8000,
            });
            setAuthFlow('login'); // Switch to login view
        } else if (authFlow === 'forgotPassword') {
            await sendPasswordReset(email);
            toast({ 
                title: "E-Mail zum Zurücksetzen gesendet", 
                description: "Bitte überprüfen Sie Ihr Postfach und auch Ihren Spam-Ordner.",
                duration: 8000,
            });
            setAuthFlow('login');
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
  
  if (user && user.emailVerified && pathname.startsWith('/auth')) {
    return null;
  }

  const getTitle = () => {
    if (authFlow === 'register') return 'Registrieren';
    if (authFlow === 'forgotPassword') return 'Passwort zurücksetzen';
    return 'Login';
  }
  
  const getDescription = () => {
    if (authFlow === 'register') return 'Erstelle einen neuen Account.';
    if (authFlow === 'forgotPassword') return 'Geben Sie Ihre E-Mail-Adresse ein, um einen Link zum Zurücksetzen zu erhalten.';
    return 'Melde dich bei deinem Konto an.';
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{getTitle()}</CardTitle>
        <CardDescription>
          {getDescription()}
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4">
          {authFlow === 'register' && (
            <>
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
                    <div className="flex items-center space-x-2">
                    <RadioGroupItem value="admin" id="admin" />
                    <Label htmlFor="admin">Admin</Label>
                    </div>
                </RadioGroup>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input
                    id="name"
                    type="text"
                    placeholder="Dein Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    />
                </div>
            </>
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
          {authFlow !== 'forgotPassword' && (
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
          )}

          {authFlow === 'register' && (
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

          {authFlow === 'login' && (
              <div className="text-right">
                  <Button type="button" variant="link" size="sm" className="p-0 h-auto" onClick={() => setAuthFlow('forgotPassword')}>
                      Passwort vergessen?
                  </Button>
              </div>
          )}
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading && 'Wird geladen...'}
            {!isLoading && authFlow === 'login' && 'Login'}
            {!isLoading && authFlow === 'register' && 'Registrieren'}
            {!isLoading && authFlow === 'forgotPassword' && 'Link zum Zurücksetzen senden'}
          </Button>
          {authFlow === 'login' && (
            <Button
                type="button"
                variant="link"
                onClick={() => setAuthFlow('register')}
            >
                Noch keinen Account? Registrieren
            </Button>
          )}
           {authFlow === 'register' && (
            <Button
                type="button"
                variant="link"
                onClick={() => setAuthFlow('login')}
            >
                Bereits einen Account? Login
            </Button>
          )}
           {authFlow === 'forgotPassword' && (
            <Button
                type="button"
                variant="link"
                onClick={() => setAuthFlow('login')}
            >
                Zurück zum Login
            </Button>
          )}
        </CardFooter>
      </form>
    </Card>
  );
}

    