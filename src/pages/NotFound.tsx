import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, AlertCircle } from 'lucide-react';
import { Button } from '../components/Button';

const NotFound: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="text-center space-y-6">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-red-500/20 border border-red-500/30">
          <AlertCircle className="w-10 h-10 text-red-400" />
        </div>
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">404</h1>
          <p className="text-xl text-gray-400 mb-4">Page not found</p>
          <p className="text-gray-500 max-w-md mx-auto">
            The page you're looking for doesn't exist or has been moved.
          </p>
        </div>
        <Button
          variant="primary"
          onClick={() => navigate('/')}
          icon={<Home className="w-4 h-4" />}
        >
          Go Home
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
