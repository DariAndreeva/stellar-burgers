import { FC, memo } from 'react';
import { useSelector } from '../../services/store';
import { selectIngredientCount } from '../../services/slices/burgerConstructorSlice';
import { BurgerIngredient } from '../burger-ingredient/burger-ingredient';
import { TIngredient } from '@utils-types';

type TBurgerIngredientWithCountProps = {
  ingredient: TIngredient;
};

export const BurgerIngredientWithCount: FC<TBurgerIngredientWithCountProps> =
  memo(({ ingredient }) => {
    const count = useSelector((state) =>
      selectIngredientCount(state, ingredient._id)
    );

    return <BurgerIngredient ingredient={ingredient} count={count} />;
  });
