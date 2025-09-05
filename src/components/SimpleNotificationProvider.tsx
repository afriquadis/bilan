'use client';

import React from 'react';

const SimpleNotificationProvider: React.FC<{ children: React.ReactNode; position?: string; maxNotifications?: number }> = ({ children }) => {
  return <>{children}</>;
};

export default SimpleNotificationProvider;
