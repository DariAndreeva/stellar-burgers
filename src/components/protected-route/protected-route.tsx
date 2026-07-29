import { FC } from 'react';
import { Navigate, useLocation } from 'react-router-dom';

type TProtectedRouteProps = {
  children: JSX.Element;
  onlyUnAuth?: boolean;
};

export const ProtectedRoute: FC<TProtectedRouteProps> = ({
  children,
  onlyUnAuth
}) => {
  const location = useLocation();

  // TODO: На Шаге 2 здесь будет проверка isAuthChecked и user
  // Пока просто возвращаем children или заглушку, если нужно

  if (!onlyUnAuth) {
    return children;
  }

  // Если onlyUnAuth=true, а пользователь уже "авторизован" (пока заглушка),
  // можно редиректить на главную. Но пока оставляем как есть для каркаса.
  return children;
};
