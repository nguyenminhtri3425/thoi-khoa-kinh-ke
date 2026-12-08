import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import About from './pages/About';
import FullRecite from './pages/FullRecite';
import Home from './pages/Home';
import Learn from './pages/Learn';
import LineDetail from './pages/LineDetail';
import NotFound from './pages/NotFound';
import Overview from './pages/Overview';
import StageReview from './pages/StageReview';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="hoc/:n" element={<Learn />} />
        <Route path="cau/:n" element={<LineDetail />} />
        <Route path="on-chang/:id" element={<StageReview />} />
        <Route path="tung-tron-bai" element={<FullRecite />} />
        <Route path="ve-chu-dai-bi" element={<Overview />} />
        <Route path="gioi-thieu" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
