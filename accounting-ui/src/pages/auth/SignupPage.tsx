import { SignupForm } from '@/features/auth/components/SignupForm';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export function SignupPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-2xl space-y-4">
        <SignupForm />
        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            Already have an account?{' '}
            <Link to="/login">
              <Button variant="link" className="p-0 h-auto">
                Login
              </Button>
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

