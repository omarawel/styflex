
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
import { useLanguage } from '@/context/language-context';
import { Separator } from '../ui/separator';

const GoogleIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.85 3.18-1.73 4.1-1.02 1.02-2.36 1.84-4.48 1.84-5.4 0-9.75-4.35-9.75-9.75s4.35-9.75 9.75-9.75c3.03 0 5.11 1.22 6.36 2.36l2.12-2.12C18.42 1.52 15.66 0 12.48 0 5.6 0 0 5.6 0 12.5S5.6 25 12.48 25c7.02 0 12.02-4.92 12.02-12.02 0-.8-.08-1.58-.2-2.36h-12z" />
    </svg>
);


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
  const { signUp, signIn, signInWithGoogle, sendPasswordReset, user } = useAuth();
  const { toast } = useToast();
  const router = useRouter();
  const pathname = usePathname();
  const { t } = useLanguage();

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

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    try {
        const loggedInUser = await signInWithGoogle();
        toast({ title: t('authLoginSuccessTitle'), description: t('authLoginSuccessDescription') });
        redirectToDashboard(loggedInUser.role);
    } catch (error: any) {
         toast({
            title: t('error'),
            description: error.message,
            variant: 'destructive',
        });
    } finally {
        setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
        if (authFlow === 'login') {
            const loggedInUser = await signIn(email, password);
            toast({ title: t('authLoginSuccessTitle'), description: t('authLoginSuccessDescription') });
            redirectToDashboard(loggedInUser.role);
        } else if (authFlow === 'register') {
            if (password !== confirmPassword) {
                toast({ title: t('error'), description: t('authPasswordMismatch'), variant: 'destructive' });
                setIsLoading(false);
                return;
            }
            if (!agbAccepted) {
                toast({ title: t('error'), description: t('authAcceptTerms'), variant: 'destructive' });
                setIsLoading(false);
                return;
            }
            await signUp(email, password, role, name);
            toast({ 
                title: t('authRegisterSuccessTitle'), 
                description: t('authRegisterSuccessDescription'),
                duration: 8000,
            });
            setAuthFlow('login'); // Switch to login view
        } else if (authFlow === 'forgotPassword') {
            await sendPasswordReset(email);
            toast({ 
                title: t('authResetEmailSentTitle'), 
                description: t('authResetEmailSentDescription'),
                duration: 8000,
            });
            setAuthFlow('login');
        }
    } catch (error: any) {
      toast({
        title: t('error'),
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

  const getTitle = () => {
    if (authFlow === 'register') return t('authRegisterTitle');
    if (authFlow === 'forgotPassword') return t('authForgotPasswordTitle');
    return t('authLoginTitle');
  }
  
  const getDescription = () => {
    if (authFlow === 'register') return t('authRegisterDescription');
    if (authFlow === 'forgotPassword') return t('authForgotPasswordDescription');
    return t('authLoginDescription');
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{getTitle()}</CardTitle>
        <CardDescription>
          {getDescription()}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
          <Button variant="outline" className="w-full" onClick={handleGoogleSignIn} disabled={isLoading}>
            <GoogleIcon className="mr-2 h-4 w-4" />
            Mit Google anmelden
          </Button>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">
                Oder fahre fort mit
              </span>
            </div>
          </div>
          
        <form onSubmit={handleSubmit} className="space-y-4">
          {authFlow === 'register' && (
            <>
                <div className="space-y-2">
                <Label>{t('authIAm')}</Label>
                <RadioGroup defaultValue="customer" onValueChange={setRole} className="flex gap-4">
                    <div className="flex items-center space-x-2">
                    <RadioGroupItem value="customer" id="customer" />
                    <Label htmlFor="customer">{t('customer')}</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                    <RadioGroupItem value="salon" id="salon" />
                    <Label htmlFor="salon">{t('salon')}</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                    <RadioGroupItem value="admin" id="admin" />
                    <Label htmlFor="admin">{t('admin')}</Label>
                    </div>
                </RadioGroup>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="name">{t('name')}</Label>
                    <Input
                    id="name"
                    type="text"
                    placeholder={t('authYourNamePlaceholder')}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    />
                </div>
            </>
          )}
          <div className="space-y-2">
            <Label htmlFor="email">{t('email')}</Label>
            <Input
              id="email"
              type="email"
              placeholder={t('authEmailPlaceholder')}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          {authFlow !== 'forgotPassword' && (
            <div className="space-y-2 relative">
                <Label htmlFor="password">{t('password')}</Label>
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
                    <span className="sr-only">{t('authShowHidePassword')}</span>
                </Button>
            </div>
          )}

          {authFlow === 'register' && (
            <>
              <div className="space-y-2 relative">
                <Label htmlFor="confirm-password">{t('authConfirmPassword')}</Label>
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
                     <span className="sr-only">{t('authShowHidePassword')}</span>
                  </Button>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="agb" checked={agbAccepted} onCheckedChange={(checked) => setAgbAccepted(!!checked)} />
                <Label htmlFor="agb" className="text-sm font-normal">
                  {t('authAccept')} <Link href="/terms" className="underline hover:text-primary">{t('terms')}</Link>.
                </Label>
              </div>
            </>
          )}

          {authFlow === 'login' && (
              <div className="text-right">
                  <Button type="button" variant="link" size="sm" className="p-0 h-auto" onClick={() => setAuthFlow('forgotPassword')}>
                      {t('authForgotPasswordLink')}
                  </Button>
              </div>
          )}
           <CardFooter className="flex flex-col gap-4 px-0 pb-0">
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? t('authLoading') : getTitle()}
              </Button>
              {authFlow === 'login' && (
                <Button
                    type="button"
                    variant="link"
                    onClick={() => setAuthFlow('register')}
                >
                    {t('authNoAccountLink')}
                </Button>
              )}
               {authFlow === 'register' && (
                <Button
                    type="button"
                    variant="link"
                    onClick={() => setAuthFlow('login')}
                >
                    {t('authHaveAccountLink')}
                </Button>
              )}
               {authFlow === 'forgotPassword' && (
                <Button
                    type="button"
                    variant="link"
                    onClick={() => setAuthFlow('login')}
                >
                    {t('authBackToLogin')}
                </Button>
              )}
            </CardFooter>
        </form>
      </CardContent>
    </Card>
  );
}
