'use client';

import React from 'react';
import UserManagement from '@/components/UserManagement';
import { ProtectedRoute } from '@/components/ProtectedRoute';

export default function AdminUsersPage() {
  return (
    <ProtectedRoute requireAuth={true} requireAdmin={true}>
      <UserManagement />
    </ProtectedRoute>
  );
}
