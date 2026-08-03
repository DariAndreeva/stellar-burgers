import { FC, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useSelector } from '../../services/store';
import {
  selectUser,
  selectIsAuthChecked
} from '../../services/slices/userSlice';

type TProtectedRouteProps = {
  children: React.ReactElement;
  onlyUnAuth?: boolean;
};

export const ProtectedRoute: FC<TProtectedRouteProps> = ({
  children,
  onlyUnAuth
}) => {
  const location = useLocation();
  const navigate = useNavigate();
  const user = useSelector(selectUser);
  const isAuthChecked = useSelector(selectIsAuthChecked);

  useEffect(() => {
    if (!isAuthChecked) return;

    if (onlyUnAuth && user) {
      const from = location.state?.from || { pathname: '/' };
      navigate(from, { replace: true });
    } else if (!onlyUnAuth && !user) {
      navigate('/login', { state: { from: location }, replace: true });
    }
  }, [isAuthChecked, onlyUnAuth, user, location, navigate]);

  if (!isAuthChecked) {
    return null;
  }

  if (onlyUnAuth && user) {
    return null;
  }

  if (!onlyUnAuth && !user) {
    return null;
  }

  return children;
};
