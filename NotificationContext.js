// NotificationContext.js
import { createContext } from 'react';

export const NotificationContext = createContext({
  scheduleLocalNotification: async () => {},
});
