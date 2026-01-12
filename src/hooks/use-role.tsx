
"use client";

import React, { createContext, useContext, useState, useMemo } from 'react';

type Role = 'admin' | 'coordinator';
interface RoleContextType {
  role: Role;
  center: string | null;
  setRole: (role: Role) => void;
  setCenter: (center: string | null) => void;
}

const RoleContext = createContext<RoleContextType | undefined>(undefined);

export function RoleProvider({ children }: { children: React.ReactNode }) {
  const [role, setRole] = useState<Role>('admin');
  const [center, setCenter] = useState<string | null>(null);

  const value = useMemo(() => ({ role, center, setRole, setCenter }), [role, center]);

  return (
    <RoleContext.Provider value={value}>
      {children}
    </RoleContext.Provider>
  );
}

export function useRole() {
  const context = useContext(RoleContext);
  if (context === undefined) {
    throw new Error('useRole must be used within a RoleProvider');
  }
  return context;
}
