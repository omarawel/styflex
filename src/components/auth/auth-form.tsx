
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
  const { t } = useLanguage();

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
  
  if (user && user.emailVerified && pathname.startsWith('/auth')) {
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
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4">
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
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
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
    </Card>
  );
}
