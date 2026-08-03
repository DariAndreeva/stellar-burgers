import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { TOrder, TOrdersData } from '@utils-types';
import { getFeedsApi, getOrderByNumberApi } from '@api';
import { RootState } from '../store';

export const getFeeds = createAsyncThunk('feed/getAll', getFeedsApi);

export const getOrderByNumber = createAsyncThunk(
  'feed/getByNumber',
  async (number: number) => {
    const response = await getOrderByNumberApi(number);
    return response.orders[0];
  }
);

const feedSlice = createSlice({
  name: 'feed',
  initialState: {
    orders: [] as TOrder[],
    total: 0,
    totalToday: 0,
    currentOrder: null as TOrder | null,
    loading: false
  } as TOrdersData & { currentOrder: TOrder | null; loading: boolean },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getFeeds.pending, (state) => {
        state.loading = true;
      })
      .addCase(getFeeds.fulfilled, (state, action) => {
        state.orders = action.payload.orders;
        state.total = action.payload.total;
        state.totalToday = action.payload.totalToday;
        state.loading = false;
      })
      .addCase(getFeeds.rejected, (state) => {
        state.loading = false;
      })
      .addCase(getOrderByNumber.fulfilled, (state, action) => {
        state.currentOrder = action.payload;
      });
  }
});

export const selectFeedOrders = (state: RootState) => state.feed.orders;
export const selectFeedTotal = (state: RootState) => state.feed.total;
export const selectFeedTotalToday = (state: RootState) => state.feed.totalToday;
export const selectCurrentOrder = (state: RootState) => state.feed.currentOrder;
export const selectFeedLoading = (state: RootState) => state.feed.loading;

export default feedSlice.reducer;
