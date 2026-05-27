import Header from '@/src/components/layout/header';
import Navbar from '@/src/components/layout/navbar';

import StoreProvider from '@/src/store/provider';

export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <StoreProvider>
      <div className="relative min-h-screen bg-background px-5 pt-18 pb-22">
        <Header />
        {children}
        <Navbar />
      </div>
    </StoreProvider>
  );
}
