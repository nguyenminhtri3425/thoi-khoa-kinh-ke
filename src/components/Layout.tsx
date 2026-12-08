import { useEffect } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { SITE_NAME } from '../config';
import { COURSES, DAI_BI, courseFromPath } from '../data';
import { CourseContext } from '../data/course';
import { todayLine, useProgress } from '../lib/progress';
import BackgroundMusic from './BackgroundMusic';
import { LotusIcon } from './Icons';
import OmGlyph from './OmGlyph';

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
  const { pathname } = useLocation();
  const course = courseFromPath(pathname);
  const c = course ?? DAI_BI;
  const { learned } = useProgress(c);
  const today = todayLine(c, learned);
  return (
    <CourseContext.Provider value={c}>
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
            <div className="brand-row">
              <Link to={course ? course.base : '/'} className="brand">
                <LotusIcon />
                <span>{course ? course.siteName : SITE_NAME}</span>
              </Link>
              {course && (
                <Link to="/" className="nav-switch" aria-label="Chọn bài khác" title="Chọn bài khác">
                  <OmGlyph />
                </Link>
              )}
            </div>
            <nav aria-label="Chính" className="nav">
              {course ? (
                <>
                  <NavLink to={`${c.base}/${today ? `hoc/${today}` : 'tung-tron-bai'}`}>Hôm nay</NavLink>
                  <Link to={`${c.base}#${c.grid.id}`}>{c.grid.nav}</Link>
                  <Link to={`${c.base}#trang-hat`}>Tràng hạt</Link>
                  <Link to={c.overview.path}>Tìm hiểu sâu</Link>
                </>
              ) : (
                <>
                  {COURSES.map((x) => (
                    <Link key={x.id} to={x.base}>
                      {x.num}. {x.name}
                    </Link>
                  ))}
                  <Link to="/gioi-thieu">Giới thiệu</Link>
                </>
              )}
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
              <Link to="/">Chọn bài</Link>
              {course && <Link to={`${c.base}/tung-tron-bai`}>Tụng trọn bài</Link>}
              <Link to="/gioi-thieu">Giới thiệu và miễn trừ trách nhiệm</Link>
            </nav>
          </div>
        </footer>
        <BackgroundMusic />
      </div>
    </CourseContext.Provider>
  );
}
