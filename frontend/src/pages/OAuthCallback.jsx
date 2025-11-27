import React, { useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';

export default function OAuthCallback() {
  const [params] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    const token = params.get('token');
    if (token) {
      localStorage.setItem('token', token);  // Save JWT
      navigate('/tasks');                     // Redirect to tasks/dashboard
    } else {
      navigate('/login');                     // If no token, go to login
    }
  }, [params, navigate]);

  return <div>Signing you in...</div>;
}
