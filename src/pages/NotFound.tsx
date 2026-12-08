import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="narrow stack">
      <h1 className="h2-lg">Không tìm thấy trang</h1>
      <p className="muted">Đường dẫn này không có trong thời khóa.</p>
      <div>
        <Link to="/" className="btn btn-primary">
          Về trang chủ
        </Link>
      </div>
    </div>
  );
}
