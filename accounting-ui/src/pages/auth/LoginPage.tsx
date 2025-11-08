import { LoginForm } from '@/features/auth/components/LoginForm';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-md space-y-4">
        <LoginForm />
        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            Don't have an account?{' '}
            <Link to="/signup">
              <Button variant="link" className="p-0 h-auto">
                Sign up
              </Button>
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

