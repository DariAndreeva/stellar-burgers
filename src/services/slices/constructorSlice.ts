import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { TConstructorIngredient, TIngredient } from '@utils-types';
import { v4 as uuidv4 } from 'uuid';
import { RootState } from '../store';

export const constructorSlice = createSlice({
  name: 'constructorBurger',
  initialState: {
    bun: null as TConstructorIngredient | null,
    ingredients: [] as TConstructorIngredient[]
  },
  reducers: {
    addIngredient: {
      reducer: (state, action: PayloadAction<TConstructorIngredient>) => {
        if (action.payload.type === 'bun') {
          state.bun = action.payload;
        } else {
          state.ingredients.push(action.payload);
        }
      },
      prepare: (ingredient: TIngredient) => ({
        payload: { ...ingredient, id: uuidv4() }
      })
    },
    removeIngredient: (state, action: PayloadAction<string>) => {
      state.ingredients = state.ingredients.filter(
        (item) => item.id !== action.payload
      );
    },
    moveIngredient: (
      state,
      action: PayloadAction<{ from: number; to: number }>
    ) => {
      const { from, to } = action.payload;
      const [moved] = state.ingredients.splice(from, 1);
      state.ingredients.splice(to, 0, moved);
    },
    clearConstructor: (state) => {
      state.bun = null;
      state.ingredients = [];
    }
  }
});

export const {
  addIngredient,
  removeIngredient,
  moveIngredient,
  clearConstructor
} = constructorSlice.actions;

export const selectConstructorBun = (state: RootState) =>
  state.constructorBurger.bun;
export const selectConstructorIngredients = (state: RootState) =>
  state.constructorBurger.ingredients;
export const selectConstructorItems = (state: RootState) =>
  state.constructorBurger;

export const selectTotalPrice = (state: RootState) => {
  const bun = state.constructorBurger.bun;
  const ingredients = state.constructorBurger.ingredients;
  return (
    (bun ? bun.price * 2 : 0) +
    ingredients.reduce((sum, item) => sum + item.price, 0)
  );
};

export default constructorSlice.reducer;
