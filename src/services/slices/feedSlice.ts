import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { TOrder } from '@utils-types';
import { getFeedsApi } from '../../utils/burger-api';

type TFeedState = {
  orders: TOrder[];
  total: number;
  totalToday: number;
  loading: boolean;
  error: string | null;
};

const initialState: TFeedState = {
  orders: [],
  total: 0,
  totalToday: 0,
  loading: false,
  error: null
};

export const getFeeds = createAsyncThunk<
  { orders: TOrder[]; total: number; totalToday: number },
  void,
  { rejectValue: string }
>('feed/getFeeds', async (_, { rejectWithValue }) => {
  try {
    const response = await getFeedsApi();
    return response;
  } catch (error: any) {
    return rejectWithValue(error.message || 'Ошибка получения ленты заказов');
  }
});

export const feedSlice = createSlice({
  name: 'feed',
  initialState,
  reducers: {
    addOrder: (state, action) => {
      // Добавляем новый заказ в начало списка, если его ещё нет
      const exists = state.orders.find(
        (order) => order._id === action.payload._id
      );
      if (!exists) {
        state.orders.unshift(action.payload);

        // Обновляем статистику
        state.total += 1;
        if (action.payload.status === 'done') {
          state.totalToday += 1;
        }
      }
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(getFeeds.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getFeeds.fulfilled, (state, action) => {
        state.loading = false;
        state.orders = action.payload.orders;
        state.total = action.payload.total;
        state.totalToday = action.payload.totalToday;
      })
      .addCase(getFeeds.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Ошибка получения ленты заказов';
      });
  }
});

export const { addOrder } = feedSlice.actions;

export default feedSlice.reducer;

// Селекторы
export const selectFeedOrders = (state: any) => state.feed?.orders ?? [];
export const selectFeedTotal = (state: any) => state.feed?.total ?? 0;
export const selectFeedTotalToday = (state: any) => state.feed?.totalToday ?? 0;
export const selectFeedLoading = (state: any) => state.feed?.loading ?? false;
export const selectFeedError = (state: any) => state.feed?.error ?? null;
