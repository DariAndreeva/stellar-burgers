import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { TOrder } from '@utils-types';
import { getOrdersApi, orderBurgerApi } from '@api';
import { RootState } from '../store';

export const getOrders = createAsyncThunk('orders/getAll', getOrdersApi);
export const orderBurger = createAsyncThunk('orders/create', orderBurgerApi);

const orderSlice = createSlice({
  name: 'orders',
  initialState: {
    orders: [] as TOrder[],
    orderRequest: false,
    orderModalData: null as TOrder | null
  },
  reducers: {
    clearOrderModal: (state) => {
      state.orderModalData = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(getOrders.fulfilled, (state, action) => {
        state.orders = action.payload;
      })
      .addCase(orderBurger.pending, (state) => {
        state.orderRequest = true;
      })
      .addCase(orderBurger.fulfilled, (state, action) => {
        state.orderRequest = false;
        state.orderModalData = {
          ...action.payload.order,
          ingredients: []
        };
      })
      .addCase(orderBurger.rejected, (state) => {
        state.orderRequest = false;
      });
  }
});

export const { clearOrderModal } = orderSlice.actions;
export const selectOrders = (state: RootState) => state.orders.orders;
export const selectOrderModalData = (state: RootState) =>
  state.orders.orderModalData;
export const selectOrderRequest = (state: RootState) =>
  state.orders.orderRequest;

export default orderSlice.reducer;
