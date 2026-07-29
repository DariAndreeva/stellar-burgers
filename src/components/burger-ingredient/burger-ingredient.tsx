import { FC, memo } from 'react';
import { useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from '../../services/store';
import {
  addIngredient,
  selectIngredientCount
} from '../../services/slices/burgerConstructorSlice';
import { BurgerIngredientUI } from '@ui';
import { TBurgerIngredientProps } from './type';

export const BurgerIngredient: FC<TBurgerIngredientProps> = memo(
  ({ ingredient }) => {
    const location = useLocation();
    const dispatch = useDispatch();

    // Получаем count из стора
    const count = useSelector((state) =>
      selectIngredientCount(state, ingredient._id)
    );

    const handleAdd = () => {
      dispatch(
        addIngredient({
          ...ingredient,
          id: Math.random().toString()
        })
      );
    };

    return (
      <BurgerIngredientUI
        ingredient={ingredient}
        count={count}
        locationState={{ background: location }}
        handleAdd={handleAdd}
      />
    );
  }
);
