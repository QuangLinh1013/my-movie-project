import React from 'react';
import { useAuth } from '@/components/admin/sigin/AuthContext.jsx';
import { useNavigate } from 'react-router-dom';

export default function ProtectedButton({ children, onClick, className, ...props }) {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handle = (e) => {
    if (!user) {
      e?.preventDefault();
      // redirect to login modal route
      navigate('/');
      return;
    }
    if (onClick) onClick(e);
  };

  return (
    <button onClick={handle} className={className} {...props}>
      {children}
    </button>
  );
}
