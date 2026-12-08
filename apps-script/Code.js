/**
 * Thời khóa 84 ngày cùng Chú Đại Bi, bản chạy trên Google Apps Script.
 *
 * Cách đăng trang (một lần):
 *   1. Tạo dự án Apps Script, có 2 file: Code.gs (dán file này) và index.html (dán file index.html).
 *   2. Bấm Triển khai → Tùy chọn triển khai mới → Loại: Ứng dụng web.
 *      Thực thi với tư cách: Tôi. Ai có quyền truy cập: Bất kỳ ai.
 *   3. Cấp quyền khi được hỏi (chỉ để đọc Google Sheet cấu hình), rồi mở đường dẫn /exec.
 *
 * Thông tin người thực hiện và các câu tạm ẩn được đọc từ Google Sheet bên dưới.
 * Sửa Sheet rồi tải lại trang là có hiệu lực, không cần triển khai lại.
 */

/** ID của Google Sheet "Thời khóa 84 ngày - Cấu hình". */
var SHEET_ID = '1voBAnnuwbyPMY4gHs10jbhpUxQowVw8sxk3I36B4azg';

function doGet() {
  return HtmlService.createHtmlOutputFromFile('index')
    .setTitle('84 ngày cùng Chú Đại Bi')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/** Trang gọi hàm này lúc mở để lấy thông tin từ Sheet. */
function layThongTin() {
  var cache = CacheService.getScriptCache();
  var saved = cache.get('thong-tin');
  if (saved) return JSON.parse(saved);

  var rows = SpreadsheetApp.openById(SHEET_ID).getSheets()[0].getDataRange().getDisplayValues();
  var get = function (label) {
    for (var i = 0; i < rows.length; i++) {
      if (String(rows[i][0]).trim().toLowerCase() === label.toLowerCase()) return String(rows[i][1] || '').trim();
    }
    return '';
  };
  var cauAn = get('Câu tạm ẩn')
    .split(/[^0-9]+/)
    .map(function (x) { return parseInt(x, 10); })
    .filter(function (n) { return n >= 1 && n <= 84; });

  var info = {
    ten: get('Tên người thực hiện'),
    gioiThieu: get('Giới thiệu'),
    email: get('Email liên hệ'),
    link: get('Trang cá nhân'),
    tenLink: get('Tên hiển thị của đường dẫn'),
    cauAn: cauAn,
  };
  cache.put('thong-tin', JSON.stringify(info), 60); // giữ 1 phút cho trang mở nhanh
  return info;
}
