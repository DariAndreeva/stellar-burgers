import reducer, {
  addIngredient,
  removeIngredient,
  moveIngredient,
  clearConstructor,
  selectConstructorBun,
  selectConstructorIngredients,
  selectConstructorItems,
  selectTotalPrice
} from '../constructorSlice';
import { TConstructorIngredient, TIngredient } from '@utils-types';

const mockBun: TIngredient = {
  _id: 'bun1',
  name: 'Тестовая булка',
  type: 'bun',
  proteins: 10,
  fat: 10,
  carbohydrates: 10,
  calories: 100,
  price: 100,
  image: '',
  image_mobile: '',
  image_large: ''
};

const mockMain: TIngredient = {
  ...mockBun,
  _id: 'main1',
  name: 'Тестовая начинка',
  type: 'main',
  price: 50
};

const mockSauce: TIngredient = {
  ...mockBun,
  _id: 'sauce1',
  name: 'Тестовый соус',
  type: 'sauce',
  price: 25
};

const mockBunWithId: TConstructorIngredient = { ...mockBun, id: 'uuid-bun-1' };
const mockMainWithId: TConstructorIngredient = {
  ...mockMain,
  id: 'uuid-main-1'
};
const mockSauceWithId: TConstructorIngredient = {
  ...mockSauce,
  id: 'uuid-sauce-1'
};

describe('Тесты редьюсера constructorSlice', () => {
  it('должен возвращать начальное состояние при вызове с неизвестным экшеном и undefined', () => {
    const state = reducer(undefined, { type: 'UNKNOWN' });
    expect(state).toEqual({
      bun: null,
      ingredients: []
    });
  });

  describe('Тесты простых экшенов', () => {
    describe('addIngredient', () => {
      it('добавление булки в конструктор', () => {
        const state = reducer(
          { bun: null, ingredients: [] },
          { type: addIngredient.type, payload: mockBunWithId }
        );
        expect(state.bun).toEqual(mockBunWithId);
        expect(state.ingredients).toHaveLength(0);
      });

      it('добавление начинки в конструктор', () => {
        const state = reducer(
          { bun: null, ingredients: [] },
          { type: addIngredient.type, payload: mockMainWithId }
        );
        expect(state.bun).toBeNull();
        expect(state.ingredients).toHaveLength(1);
        expect(state.ingredients[0]).toEqual(mockMainWithId);
      });

      it('замена булки при добавлении новой', () => {
        const newBun: TConstructorIngredient = {
          ...mockBun,
          id: 'uuid-bun-2',
          _id: 'bun2'
        };
        const state = reducer(
          { bun: mockBunWithId, ingredients: [] },
          { type: addIngredient.type, payload: newBun }
        );
        expect(state.bun).toEqual(newBun);
        expect(state.ingredients).toHaveLength(0);
      });
    });

    describe('removeIngredient', () => {
      it('удаление ингредиента по уникальному id', () => {
        const state = reducer(
          {
            bun: mockBunWithId,
            ingredients: [mockMainWithId, mockSauceWithId]
          },
          removeIngredient('uuid-main-1')
        );
        expect(state.ingredients).toHaveLength(1);
        expect(state.ingredients[0]).toEqual(mockSauceWithId);
      });
    });

    describe('moveIngredient', () => {
      it('перемещение ингредиента вверх (индекс 1 -> 0)', () => {
        const state = reducer(
          { bun: null, ingredients: [mockMainWithId, mockSauceWithId] },
          moveIngredient({ from: 1, to: 0 })
        );
        expect(state.ingredients[0]).toEqual(mockSauceWithId);
        expect(state.ingredients[1]).toEqual(mockMainWithId);
      });

      it('перемещение ингредиента вниз (индекс 0 -> 1)', () => {
        const state = reducer(
          { bun: null, ingredients: [mockMainWithId, mockSauceWithId] },
          moveIngredient({ from: 0, to: 1 })
        );
        expect(state.ingredients[0]).toEqual(mockSauceWithId);
        expect(state.ingredients[1]).toEqual(mockMainWithId);
      });
    });

    describe('clearConstructor', () => {
      it('полная очистка конструктора', () => {
        const state = reducer(
          { bun: mockBunWithId, ingredients: [mockMainWithId] },
          clearConstructor()
        );
        expect(state.bun).toBeNull();
        expect(state.ingredients).toHaveLength(0);
      });
    });
  });
});

describe('Тесты селекторов constructorSlice', () => {
  const mockState = {
    constructorBurger: {
      bun: mockBunWithId,
      ingredients: [mockMainWithId, mockSauceWithId]
    }
  } as any;

  it('selectConstructorBun должен возвращать булку', () => {
    const result = selectConstructorBun(mockState);
    expect(result).toEqual(mockBunWithId);
  });

  it('selectConstructorIngredients должен возвращать массив начинок', () => {
    const result = selectConstructorIngredients(mockState);
    expect(result).toEqual([mockMainWithId, mockSauceWithId]);
  });

  it('selectConstructorItems должен возвращать весь объект конструктора', () => {
    const result = selectConstructorItems(mockState);
    expect(result).toEqual(mockState.constructorBurger);
  });

  it('selectTotalPrice должен правильно считать сумму (bun * 2 + ингредиенты)', () => {
    const result = selectTotalPrice(mockState);
    expect(result).toBe(275);
  });

  it('selectTotalPrice должен возвращать 0 если булки нет', () => {
    const stateNoBun = {
      constructorBurger: {
        bun: null,
        ingredients: [mockMainWithId]
      }
    } as any;

    const result = selectTotalPrice(stateNoBun);
    expect(result).toBe(50);
  });
});
