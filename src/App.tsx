import { Navigate, Route, Routes, useParams } from 'react-router-dom';
import Layout from './components/Layout';
import { COURSES } from './data';
import About from './pages/About';
import Chooser from './pages/Chooser';
import FullRecite from './pages/FullRecite';
import Home from './pages/Home';
import Learn from './pages/Learn';
import LineDetail from './pages/LineDetail';
import NotFound from './pages/NotFound';
import Overview from './pages/Overview';
import StageReview from './pages/StageReview';

/** Đường dẫn cũ (trước khi có nhiều bài) chuyển sang Chú Đại Bi. */
function Legacy({ to }: { to: string }) {
  const params = useParams();
  const path = to.replace(/:(\w+)/g, (_, k: string) => params[k] ?? '');
  return <Navigate to={path} replace />;
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Chooser />} />
        {COURSES.map((c) => (
          <Route key={c.id} path={c.base.slice(1)}>
            <Route index element={<Home key={c.id} />} />
            <Route path="hoc/:n" element={<Learn key={c.id} />} />
            <Route path="cau/:n" element={<LineDetail key={c.id} />} />
            <Route path="on-chang/:id" element={<StageReview key={c.id} />} />
            <Route path="tung-tron-bai" element={<FullRecite key={c.id} />} />
            <Route path={c.overview.path.split('/').pop()} element={<Overview key={c.id} />} />
          </Route>
        ))}
        <Route path="gioi-thieu" element={<About />} />
        <Route path="hoc/:n" element={<Legacy to="/dai-bi/hoc/:n" />} />
        <Route path="cau/:n" element={<Legacy to="/dai-bi/cau/:n" />} />
        <Route path="on-chang/:id" element={<Legacy to="/dai-bi/on-chang/:id" />} />
        <Route path="tung-tron-bai" element={<Legacy to="/dai-bi/tung-tron-bai" />} />
        <Route path="ve-chu-dai-bi" element={<Legacy to="/dai-bi/ve-chu-dai-bi" />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
