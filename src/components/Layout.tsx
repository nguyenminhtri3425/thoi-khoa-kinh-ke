import { useEffect } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { SITE_NAME } from '../config';
import { todayLine, useProgress } from '../lib/progress';
import BackgroundMusic from './BackgroundMusic';
import { LotusIcon } from './Icons';

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) {
        el.scrollIntoView({ block: 'start' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function Layout() {
  const { learned } = useProgress();
  const today = todayLine(learned);
  return (
    <div className="app">
      <a
        className="skip"
        href="#noi-dung"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('noi-dung')?.focus();
        }}
      >
        Bỏ qua, đến nội dung
      </a>
      <ScrollManager />
      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="brand">
            <LotusIcon />
            <span>{SITE_NAME}</span>
          </Link>
          <nav aria-label="Chính" className="nav">
            <NavLink to={today ? `/hoc/${today}` : '/tung-tron-bai'}>Hôm nay</NavLink>
            <Link to="/#84-vi">84 vị</Link>
            <Link to="/#trang-hat">Tràng hạt</Link>
            <Link to="/ve-chu-dai-bi">Tìm hiểu sâu</Link>
          </nav>
        </div>
      </header>
      <main id="noi-dung" tabIndex={-1} className="container main">
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="container footer-inner">
          <p>Miễn phí · không quảng cáo · không thu thập dữ liệu. Tiến độ chỉ lưu trên máy của bạn.</p>
          <nav aria-label="Chân trang" className="footer-nav">
            <Link to="/gioi-thieu">Giới thiệu và miễn trừ trách nhiệm</Link>
            <Link to="/tung-tron-bai">Tụng trọn bài</Link>
          </nav>
        </div>
      </footer>
      <BackgroundMusic />
    </div>
  );
}
