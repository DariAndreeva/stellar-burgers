import { FC } from 'react';
import { useLocation } from 'react-router-dom';
import { useSelector } from '../../services/store';
import { selectUser } from '../../services/slices/userSlice';
import { AppHeaderUI } from '@ui';

export const AppHeader: FC = () => {
  const user = useSelector(selectUser);
  const location = useLocation();

  // Определяем активную ссылку
  let activeLink = 'constructor';
  if (location.pathname === '/feed') activeLink = 'feed';
  if (location.pathname.startsWith('/profile')) activeLink = 'profile';

  return <AppHeaderUI userName={user?.name || ''} activeLink={activeLink} />;
};
