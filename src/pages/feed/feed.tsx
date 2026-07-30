import { FC, useEffect, useRef } from 'react';
import { Preloader } from '@ui';
import { FeedUI } from '@ui-pages';
import { useDispatch, useSelector } from '../../services/store';
import {
  getFeeds,
  selectFeedOrders,
  selectFeedLoading,
  addOrder
} from '../../services/slices/feedSlice';
import { TOrder } from '@utils-types';

export const Feed: FC = () => {
  const dispatch = useDispatch();
  const orders = useSelector(selectFeedOrders);
  const loading = useSelector(selectFeedLoading);
  const wsRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    // 1. Получаем начальный список заказов
    dispatch(getFeeds());

    // 2. Подключаемся к WebSocket
    const wsUrl = 'wss://norma.nomoreparties.space/orders/all';
    const ws = new WebSocket(wsUrl);
    wsRef.current = ws;

    ws.onopen = () => {
      console.log('WebSocket connected');
    };

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.success && data.orders) {
        // Если пришел массив заказов (первичная загрузка или обновление)
        // Можно обновить весь список, но для новых заказов лучше использовать addOrder
        // В данном API приходит полный список, поэтому фильтруем новые
        data.orders.forEach((order: TOrder) => {
          dispatch(addOrder(order));
        });
      } else if (data.order) {
        // Если пришел один новый заказ
        dispatch(addOrder(data.order));
      }
    };

    ws.onerror = (error) => {
      console.error('WebSocket error:', error);
    };

    // 3. Отключаемся при размонтировании компонента
    return () => {
      if (wsRef.current) {
        wsRef.current.close();
        wsRef.current = null;
      }
    };
  }, [dispatch]);

  if (loading) {
    return <Preloader />;
  }

  return <FeedUI orders={orders} handleGetFeeds={() => dispatch(getFeeds())} />;
};
