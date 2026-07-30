import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { TOrder } from '@utils-types';
import { getOrdersApi } from '../../utils/burger-api';

type TOrdersState = {
  orders: TOrder[];
  loading: boolean;
  error: string | null;
};

const initialState: TOrdersState = {
  orders: [],
  loading: false,
  error: null
};

export const getOrders = createAsyncThunk<
  TOrder[],
  void,
  { rejectValue: string }
>('orders/getOrders', async (_, { rejectWithValue }) => {
  try {
    const response = await getOrdersApi();
    return response;
  } catch (error: any) {
    return rejectWithValue(error.message || 'Ошибка получения заказов');
  }
});

export const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getOrders.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.orders = action.payload;
      })
      .addCase(getOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Ошибка получения заказов';
      });
  }
});

export default ordersSlice.reducer;

// Селекторы с явной типизацией
export const selectOrders = (state: { orders: TOrdersState }): TOrder[] =>
  state.orders.orders;

export const selectOrdersLoading = (state: { orders: TOrdersState }): boolean =>
  state.orders.loading;

export const selectOrdersError = (state: {
  orders: TOrdersState;
}): string | null => state.orders.error;
