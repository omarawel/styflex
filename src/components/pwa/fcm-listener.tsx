'use client';

import useFcm from '@/hooks/use-fcm';
import { useAuth } from '@/context/auth-context';

const FcmListener = () => {
  const { user } = useAuth();
  // The hook is called here, which will initialize the FCM logic
  // as soon as a user is logged in.
  useFcm();

  // This component doesn't render anything visible.
  return null;
};

export default FcmListener;
