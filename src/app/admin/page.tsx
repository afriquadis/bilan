'use client';

import React from 'react';
import AdminDashboard from '@/components/AdminDashboard';
import { ProtectedRoute } from '@/components/ProtectedRoute';

export default function AdminPage() {
  return (
    <ProtectedRoute requireAuth={true} requireAdmin={true}>
      <AdminDashboard />
    </ProtectedRoute>
  );
}