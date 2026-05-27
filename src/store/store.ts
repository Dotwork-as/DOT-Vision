import { configureStore } from '@reduxjs/toolkit';

import previewReducer from './preview/preview.slice';

export const store = configureStore({
  reducer: {
    preview: previewReducer,
  },
});

export type RootState = ReturnType<
  typeof store.getState
>;

export type AppDispatch =
  typeof store.dispatch;