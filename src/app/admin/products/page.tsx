'use client';

import React from 'react';
import ProductManagement from '@/components/ProductManagement';
import { ProtectedRoute } from '@/components/ProtectedRoute';

export default function AdminProductsPage() {
  return (
    <ProtectedRoute requireAuth={true} requireAdmin={true}>
      <ProductManagement />
    </ProtectedRoute>
  );
}
