import { FC, useEffect } from 'react';
import { useSelector, useDispatch } from '../../services/store';
import {
  selectIsIngredientsLoading,
  selectIngredientsError,
  selectIngredients,
  fetchIngredients
} from '../../services/slices/ingredientsSlice';

import styles from './constructor-page.module.css';

import { BurgerIngredients } from '../../components';
import { BurgerConstructor } from '../../components';
import { Preloader } from '../../components/ui';

export const ConstructorPage: FC = () => {
  const dispatch = useDispatch();
  const isLoading = useSelector(selectIsIngredientsLoading);
  const error = useSelector(selectIngredientsError);
  const ingredients = useSelector(selectIngredients);

  useEffect(() => {
    dispatch(fetchIngredients());
  }, [dispatch]);

  if (isLoading) {
    return (
      <main className={styles.containerMain}>
        <Preloader />
      </main>
    );
  }

  if (error) {
    return (
      <main className={styles.containerMain}>
        <p className={`text text_type_main-medium ${styles.error}`}>
          Ошибка загрузки ингредиентов: {error}
        </p>
      </main>
    );
  }

  return (
    <main className={styles.containerMain}>
      <h1
        className={`${styles.title} text text_type_main-large mt-10 mb-5 pl-5`}
      >
        Соберите бургер
      </h1>
      <div className={`${styles.main} pl-5 pr-5`}>
        <BurgerIngredients />
        <BurgerConstructor />
      </div>
    </main>
  );
};
