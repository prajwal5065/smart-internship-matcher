import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';

interface UserChoiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  userType: 'student' | 'employer';
}

const UserChoiceModal = ({ isOpen, onClose, userType }: UserChoiceModalProps) => {
  const navigate = useNavigate();
  const { user, clearMockState } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  const handleDummyAccount = async () => {
    setIsLoading(true);
    // Since useAuth already provides mock user, just navigate to dashboard
    if (userType === 'student') {
      navigate('/student/dashboard');
    } else {
      navigate('/industry/dashboard');
    }
    onClose();
    setIsLoading(false);
  };

  const handleRegisterSignIn = () => {
    // Clear mock state before navigating to auth pages
    clearMockState();
    if (userType === 'student') {
      navigate('/student/auth');
    } else {
      navigate('/industry/auth');
    }
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {userType === 'student' ? 'Student Portal' : 'Employer Portal'}
          </DialogTitle>
          <DialogDescription>
            Choose how you'd like to proceed with your {userType === 'student' ? 'student' : 'employer'} account.
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-4">
          <Button
            onClick={handleDummyAccount}
            disabled={isLoading}
            className="w-full"
            size="lg"
          >
            {isLoading ? 'Loading...' : 'Go to Dummy Account'}
            <span className="block text-sm font-normal opacity-75">
              Quick demo/testing account
            </span>
          </Button>
          <Button
            onClick={handleRegisterSignIn}
            variant="outline"
            className="w-full"
            size="lg"
          >
            Register/Sign In
            <span className="block text-sm font-normal opacity-75">
              Create a real account or log in
            </span>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default UserChoiceModal;
