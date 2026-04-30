import { Outlet } from 'react-router-dom';

export const PublicLayout = () => {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      {/* Insert Global Navbar here if needed */}
      <main className="flex-1">
        <Outlet />
      </main>
      {/* Insert Global Footer here if needed */}
    </div>
  );
};
