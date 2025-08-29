
import { AuthForm } from '@/components/auth/auth-form';

export default function AuthPage() {
  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-10rem)] p-4">
      <div className="w-full max-w-md">
        <AuthForm />
      </div>
    </div>
  );
}
