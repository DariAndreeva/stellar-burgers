import { useEffect } from 'react';
import { Routes, Route, Location, useLocation } from 'react-router-dom';
import {
  ConstructorPage,
  Feed,
  Login,
  Register,
  ForgotPassword,
  ResetPassword,
  Profile,
  ProfileOrders,
  NotFound404
} from '@pages';
import { Modal, IngredientDetails, OrderInfo, AppHeader } from '@components';
import { ProtectedRoute } from '../protected-route/protected-route';
import {
  fetchIngredientsApi,
  selectIngredients,
  selectIsIngredientsLoading,
  selectIngredientsError
} from '../../services/slices/ingredientsSlice';
import { Preloader } from '@ui';
import { useDispatch, useSelector } from '../../services/store';
import styles from './app.module.css';

const BackgroundModal = ({
  children,
  title
}: {
  children: React.ReactNode;
  title?: string;
}) => (
  <Modal title={title || ''} onClose={() => window.history.back()}>
    {children}
  </Modal>
);

const App = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const background = location.state?.background as Location | undefined;

  const ingredients = useSelector(selectIngredients);
  const isIngredientsLoading = useSelector(selectIsIngredientsLoading);
  const error = useSelector(selectIngredientsError);

  useEffect(() => {
    dispatch(fetchIngredientsApi());
  }, [dispatch]);

  return (
    <div className={styles.app}>
      <AppHeader />

      <Routes location={background || location}>
        <Route path='/' element={<ConstructorPage />} />
        <Route path='/feed' element={<Feed />} />

        <Route
          path='/login'
          element={
            <ProtectedRoute onlyUnAuth>
              <Login />
            </ProtectedRoute>
          }
        />
        <Route
          path='/register'
          element={
            <ProtectedRoute onlyUnAuth>
              <Register />
            </ProtectedRoute>
          }
        />
        <Route
          path='/forgot-password'
          element={
            <ProtectedRoute onlyUnAuth>
              <ForgotPassword />
            </ProtectedRoute>
          }
        />
        <Route
          path='/reset-password'
          element={
            <ProtectedRoute onlyUnAuth>
              <ResetPassword />
            </ProtectedRoute>
          }
        />

        <Route
          path='/profile'
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route
          path='/profile/orders'
          element={
            <ProtectedRoute>
              <ProfileOrders />
            </ProtectedRoute>
          }
        />

        <Route path='*' element={<NotFound404 />} />
      </Routes>

      {background && (
        <Routes>
          <Route
            path='/ingredients/:id'
            element={
              <BackgroundModal title='Детали ингредиента'>
                <IngredientDetails />
              </BackgroundModal>
            }
          />
          <Route
            path='/feed/:number'
            element={
              <BackgroundModal title='Информация о заказе'>
                <OrderInfo />
              </BackgroundModal>
            }
          />
          <Route
            path='/profile/orders/:number'
            element={
              <BackgroundModal title='Информация о заказе'>
                <OrderInfo />
              </BackgroundModal>
            }
          />
        </Routes>
      )}

      {isIngredientsLoading && !background && (
        <div className={styles.preloaderOverlay}>
          <Preloader />
        </div>
      )}
      {error && !background && (
        <div className={`${styles.error} text text_type_main-medium pt-4`}>
          {error}
        </div>
      )}
    </div>
  );
};

export default App;
