import { FC } from 'react';
import { useDispatch, useSelector } from '../../services/store';
import {
  selectConstructorItems,
  selectTotalPrice,
  removeIngredient,
  moveIngredient,
  clearConstructor
} from '../../services/slices/constructorSlice';
import {
  selectOrderModalData,
  selectOrderRequest,
  orderBurger,
  clearOrderModal
} from '../../services/slices/orderSlice';
import { selectUser } from '../../services/slices/userSlice';
import { useNavigate } from 'react-router-dom';
import { BurgerConstructorUI } from '@ui';

export const BurgerConstructor: FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const constructorItems = useSelector(selectConstructorItems);
  const orderRequest = useSelector(selectOrderRequest);
  const orderModalData = useSelector(selectOrderModalData);
  const user = useSelector(selectUser);
  const price = useSelector(selectTotalPrice);

  const onOrderClick = () => {
    if (!constructorItems.bun || orderRequest) return;

    if (!user) {
      navigate('/login');
      return;
    }

    const ingredientsId = [
      constructorItems.bun._id,
      ...constructorItems.ingredients.map((item) => item._id),
      constructorItems.bun._id
    ];

    dispatch(orderBurger(ingredientsId))
      .unwrap()
      .then(() => {
        dispatch(clearConstructor());
      })
      .catch(() => {});
  };

  const closeOrderModal = () => {
    dispatch(clearOrderModal());
  };

  const handleDelete = (id: string) => {
    dispatch(removeIngredient(id));
  };

  const handleMoveUp = (index: number) => {
    dispatch(moveIngredient({ from: index, to: index - 1 }));
  };

  const handleMoveDown = (index: number) => {
    dispatch(moveIngredient({ from: index, to: index + 1 }));
  };

  return (
    <BurgerConstructorUI
      price={price}
      orderRequest={orderRequest}
      constructorItems={constructorItems}
      orderModalData={orderModalData}
      onOrderClick={onOrderClick}
      closeOrderModal={closeOrderModal}
      handleDelete={handleDelete}
      handleMoveUp={handleMoveUp}
      handleMoveDown={handleMoveDown}
    />
  );
};
