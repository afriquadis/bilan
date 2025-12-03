'use client';

import React from 'react';
import OrderManagement from '@/components/OrderManagement';
import { ProtectedRoute } from '@/components/ProtectedRoute';

export default function AdminOrdersPage() {
  return (
    <ProtectedRoute requireAuth={true} requireAdmin={true}>
      <OrderManagement />
    </ProtectedRoute>
  );
}
