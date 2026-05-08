import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type Severity = 'success' | 'error' | 'info' | 'warning';

interface NotificationsState {
  open: boolean;
  message: string;
  severity: Severity;
}

const initialState: NotificationsState = {
  open: false,
  message: '',
  severity: 'success',
};

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    showNotification(state, action: PayloadAction<{ message: string; severity?: Severity }>) {
      state.open = true;
      state.message = action.payload.message;
      state.severity = action.payload.severity ?? 'success';
    },
    hideNotification(state) {
      state.open = false;
    },
  },
});

export const { showNotification, hideNotification } = notificationsSlice.actions;
export default notificationsSlice.reducer;