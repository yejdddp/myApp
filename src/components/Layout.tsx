import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';

// [조건-컴포넌트] 공통 레이아웃 컴포넌트입니다.
const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="app-shell">
      <header className="site-header">
        <Link to="/" className="brand">Ticket Platform</Link>
        <span className="header-subtitle">Baseball Reservation System</span>
      </header>
      <main className="page-container">{children}</main>
    </div>
  );
};

export default Layout;
