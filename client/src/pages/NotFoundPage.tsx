import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Home } from 'lucide-react';
import { Button } from '../components/common/Button';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-4">
      <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-bold text-2xl mb-6">
        404
      </div>
      <h1 className="text-3xl sm:text-4xl font-extrabold text-foreground mb-3">
        Page Not Found
      </h1>
      <p className="text-muted text-sm sm:text-base max-w-md mb-8">
        The page you are looking for doesn't exist or has been moved. Explore the portfolio from the home page.
      </p>
      <Link to="/">
        <Button variant="primary" leftIcon={<Home className="w-4 h-4" />}>
          Back to Portfolio
        </Button>
      </Link>
    </div>
  );
};
