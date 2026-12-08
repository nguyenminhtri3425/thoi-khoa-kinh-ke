/**
 * Nội dung giải nghĩa phải được một vị thầy chứng minh trước khi ra mắt.
 * Chỉ đổi thành `true` sau khi đã có sự chứng minh.
 */
export const CONTENT_REVIEWED = false;

/** Email liên hệ (đặt bằng biến môi trường VITE_CONTACT_EMAIL lúc build). */
export let CONTACT_EMAIL: string = (import.meta.env.VITE_CONTACT_EMAIL ?? '').trim();
export function setContactEmail(email: string): void {
  CONTACT_EMAIL = email.trim();
}

/** Chỗ nhận góp ý khi chưa có email: mục Issues của repo GitHub. */
export const FEEDBACK_URL = 'https://github.com/nguyenminhtri3425/thoi-khoa-kinh-ke/issues';

export const SITE_NAME = '84 ngày cùng Chú Đại Bi';
export const STORAGE_KEY = 'thoikhoa84:v1';

/**
 * Thẻ "Người thực hiện" ở trang Giới thiệu. Điền thông tin của bạn; để trống `name` thì thẻ hiện chỗ trống để nhắc.
 * Email liên hệ lấy từ VITE_CONTACT_EMAIL ở trên.
 */
export const AUTHOR = {
  name: '',
  /** Một hai câu về bạn và lý do làm thời khóa. */
  intro: '',
  /** Trang cá nhân hoặc mạng xã hội, nếu muốn (để trống thì không hiện). */
  link: '',
  linkLabel: '',
};
