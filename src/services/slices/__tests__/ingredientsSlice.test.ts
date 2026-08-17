import reducer, { fetchIngredients } from '../ingredientsSlice';
import { TIngredient } from '@utils-types';

const mockIngredients: TIngredient[] = [
  {
    _id: '1',
    name: 'Краторная булка N-200i',
    type: 'bun',
    proteins: 80,
    fat: 60,
    carbohydrates: 80,
    calories: 400,
    price: 1255,
    image: 'https://code.s3.yandex.net/react_code/bun-02.png',
    image_mobile: 'https://code.s3.yandex.net/react_code/bun-02-mobile.png',
    image_large: 'https://code.s3.yandex.net/react_code/bun-02-large.gif'
  },
  {
    _id: '2',
    name: 'Соус фирменный Space Sauce',
    type: 'sauce',
    proteins: 50,
    fat: 22,
    carbohydrates: 11,
    calories: 14,
    price: 80,
    image: 'https://code.s3.yandex.net/react_code/sauce-04.png',
    image_mobile: 'https://code.s3.yandex.net/react_code/sauce-04-mobile.png',
    image_large: 'https://code.s3.yandex.net/react_code/sauce-04-large.png'
  }
];

describe('Тесты редьюсера ingredientsSlice', () => {
  it('должен возвращать начальное состояние при вызове с неизвестным экшеном и undefined', () => {
    const state = reducer(undefined, { type: 'UNKNOWN' });
    expect(state).toEqual({
      ingredients: [],
      loading: false,
      error: null
    });
  });

  describe('Тесты асинхронных экшенов fetchIngredients', () => {
    it('обработка fetchIngredients.pending: установка флага загрузки', () => {
      const initialState = {
        ingredients: [],
        loading: false,
        error: null
      };

      const state = reducer(initialState, {
        type: fetchIngredients.pending.type
      });

      expect(state.loading).toBe(true);
    });

    it('обработка fetchIngredients.fulfilled: сохранение ингредиентов и сброс флага загрузки', () => {
      const stateBeforeFulfilled = {
        ingredients: [],
        loading: true,
        error: null
      };

      const action = {
        type: fetchIngredients.fulfilled.type,
        payload: mockIngredients
      };

      const state = reducer(stateBeforeFulfilled, action);

      expect(state.loading).toBe(false);
      expect(state.ingredients).toEqual(mockIngredients);
      expect(state.error).toBeNull();
    });

    it('обработка fetchIngredients.rejected: сброс флага загрузки при ошибке', () => {
      const stateBeforeRejected = {
        ingredients: [],
        loading: true,
        error: null
      };

      const action = {
        type: fetchIngredients.rejected.type,
        error: { message: 'Network Error' }
      };

      const state = reducer(stateBeforeRejected, action);

      expect(state.loading).toBe(false);
      expect(state.error).toBeNull();
    });
  });
});
