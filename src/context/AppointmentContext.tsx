'use client';

import { createContext, useContext, useState } from 'react';

interface AppointmentContextType {
  isOpen: boolean;
  open: () => void;
  close: () => void;
}

const AppointmentContext = createContext<AppointmentContextType>({
  isOpen: false,
  open: () => {},
  close: () => {},
});

export function AppointmentProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <AppointmentContext.Provider value={{ isOpen, open: () => setIsOpen(true), close: () => setIsOpen(false) }}>
      {children}
    </AppointmentContext.Provider>
  );
}

export const useAppointment = () => useContext(AppointmentContext);
