import { createSlice, PayloadAction, createAsyncThunk } from '@reduxjs/toolkit';
import { TConstructorIngredient } from '@utils-types';
import { orderBurgerApi } from '../../utils/burger-api';

// Тип ответа от API при успешном заказе
type TOrderSuccess = {
  name: string;
  order: {
    _id: string;
    status: string;
    name: string;
    owner: {
      name: string;
      email: string;
      createdAt: string;
      updatedAt: string;
    };
    createdAt: string;
    updatedAt: string;
    number: number;
    price: number;
  };
};

export const sendOrder = createAsyncThunk<
  TOrderSuccess,
  string[],
  { rejectValue: string }
>('order/sendOrder', async (ingredientsIds, { rejectWithValue }) => {
  try {
    const response = await orderBurgerApi(ingredientsIds);
    return response;
  } catch (error: any) {
    return rejectWithValue(error.message || 'Ошибка оформления заказа');
  }
});

type TBurgerConstructorState = {
  bun: TConstructorIngredient | null;
  ingredients: TConstructorIngredient[];
  orderRequest: boolean;
  orderModalData: TOrderSuccess['order'] | null;
  error: string | null;
};

const initialState: TBurgerConstructorState = {
  bun: null,
  ingredients: [],
  orderRequest: false,
  orderModalData: null,
  error: null
};

export const burgerConstructorSlice = createSlice({
  name: 'burgerConstructor',
  initialState,
  reducers: {
    addIngredient(state, action: PayloadAction<TConstructorIngredient>) {
      if (action.payload.type === 'bun') {
        state.bun = action.payload;
      } else {
        state.ingredients.push(action.payload);
      }
    },
    removeIngredient(state, action: PayloadAction<string>) {
      state.ingredients = state.ingredients.filter(
        (item) => item.id !== action.payload
      );
    },
    moveIngredientUp(state, action: PayloadAction<number>) {
      const index = action.payload;
      if (index > 0) {
        const item = state.ingredients[index];
        state.ingredients.splice(index, 1);
        state.ingredients.splice(index - 1, 0, item);
      }
    },
    moveIngredientDown(state, action: PayloadAction<number>) {
      const index = action.payload;
      if (index < state.ingredients.length - 1) {
        const item = state.ingredients[index];
        state.ingredients.splice(index, 1);
        state.ingredients.splice(index + 1, 0, item);
      }
    },
    clearConstructor(state) {
      state.bun = null;
      state.ingredients = [];
      state.orderModalData = null;
      state.error = null;
    },
    resetOrderState(state) {
      state.orderRequest = false;
      state.orderModalData = null;
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(sendOrder.pending, (state) => {
        state.orderRequest = true;
        state.error = null;
      })
      .addCase(sendOrder.fulfilled, (state, action) => {
        state.orderRequest = false;
        state.orderModalData = action.payload.order;
      })
      .addCase(sendOrder.rejected, (state, action) => {
        state.orderRequest = false;
        state.error =
          action.payload || 'Произошла ошибка при оформлении заказа';
      });
  }
});

export const {
  addIngredient,
  removeIngredient,
  moveIngredientUp,
  moveIngredientDown,
  clearConstructor,
  resetOrderState
} = burgerConstructorSlice.actions;

export default burgerConstructorSlice.reducer;

// Селекторы
export const selectConstructorBun = (state: any) =>
  state.burgerConstructor?.bun ?? null;
export const selectConstructorIngredients = (state: any) =>
  state.burgerConstructor?.ingredients ?? [];
export const selectIngredientCount = (state: any, ingredientId: string) => {
  const ingredients = state.burgerConstructor?.ingredients ?? [];
  return ingredients.filter(
    (item: TConstructorIngredient) => item._id === ingredientId
  ).length;
};
export const selectOrderRequest = (state: any) =>
  state.burgerConstructor?.orderRequest ?? false;
export const selectOrderModalData = (state: any) =>
  state.burgerConstructor?.orderModalData ?? null;
export const selectOrderError = (state: any) =>
  state.burgerConstructor?.error ?? null;
