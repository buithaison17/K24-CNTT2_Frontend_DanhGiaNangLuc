# BÀI LÀM – ĐÁNH GIÁ NĂNG LỰC FRONTEND (K24)

- **Mã đề:** 02
- **Họ tên:**
- **Lớp:**
- **Link repository:**
- **Hệ điều hành (Windows/macOS):**
- **Mã commit P2 đã nộp trước phút 90 (gõ `git log --oneline -1`):**
- **Phiên bản Node.js (gõ `node -v`):**

## 4.1. Giao diện danh sách sản phẩm

> Pha 1 – mức AI-0 (không dùng AI).

> Chấm trực tiếp trên mã nguồn thư mục booknest_admin. Đánh dấu `[x]` vào các mục đã làm để tự kiểm tra.

- [ ] 4.1.1. Bố cục trang
- [ ] 4.1.2. Bảng sản phẩm
- [ ] 4.1.3. Định dạng dữ liệu
- [ ] 4.1.4. Hiển thị trên điện thoại

## 4.2. Thêm, sửa, xoá sản phẩm qua API

> Pha 1 – mức AI-0 (không dùng AI).

> Chấm trực tiếp trên mã nguồn thư mục booknest_admin.

- [ ] 4.2.1. Tải danh sách
- [ ] 4.2.2. Form thêm sản phẩm
- [ ] 4.2.3. Gửi form
- [ ] 4.2.4. Sửa sản phẩm
- [x] 4.2.5. Xoá sản phẩm

## 4.3. Tìm kiếm, lọc và phân trang

> Pha 2 – mức AI-2 (được dùng AI, ghi nhật ký ở Mục 4.3.5).

> Mục 4.3.1 đến 4.3.3 và ý c của Mục 4.3.4 chấm trực tiếp trên mã nguồn.

- [x] 4.3.1. Tìm kiếm và lọc
- [x] 4.3.2. Phân trang
- [x] 4.3.3. Đồng bộ URL

### 4.3.4. Phản biện mã do AI sinh

#### a) Thao tác làm danh sách hiển thị sai

Các bước thao tác:

```text
1. Chạy API ở chế độ chậm: `npm run api:cham` (request có `q` bắt đầu bằng "tieu" bị trễ 2,5 giây; các request khác trễ 0,1 giây).
2. Mở trang `/products`, gõ "tieu" vào ô tìm kiếm (`search-input`) và đợi 500 ms để request `GET /api/products?q=tieu&page=1&limit=8` được gửi đi.
3. Ngay sau đó (khi request "tieu" chưa trả về, khoảng 600 ms sau), xoá ô tìm kiếm và gõ "truyen" rồi đợi 500 ms để request `GET /api/products?q=truyen&page=1&limit=8` được gửi đi.
```

Kết quả hiển thị:

```text
Ban đầu danh sách hiển thị các sản phẩm khớp với "truyen" (ví dụ: "Truyện tranh Biển Xanh Pro") sau khoảng 0,1 giây. Nhưng đến khoảng giây thứ 2,5, danh sách tự động bị ghi đè thành các sản phẩm khớp với "tieu" (ví dụ: "Tiểu thuyết Hoa Sữa Pro"), trong khi ô tìm kiếm vẫn đang chứa từ khoá "truyen".
```

Kết quả đúng:

```text
Danh sách phải hiển thị các sản phẩm khớp với từ khoá mới nhất là "truyen" ("Truyện tranh...") và không được bị kết quả cũ của "tieu" ghi đè lên.
```

#### b) Vì sao hook hiển thị sai

Hook `useProductSearch_ai.js` không huỷ request cũ hoặc kiểm tra tính hợp lệ của response khi `params` thay đổi, nên xảy ra hiện tượng tranh chấp thứ tự phản hồi (race condition). Request gửi trước (`q=tieu`) mất 2,5 giây mới trả về, chậm hơn request gửi sau (`q=truyen`, 0,1 giây), dẫn đến `setData` của request cũ chạy sau và ghi đè lên dữ liệu mới nhất.

#### c) Hook đã sửa

> Chấm trực tiếp trên file src/hooks/useProductSearch.js và trang danh sách.

### 4.3.5. Nhật ký dùng AI (giữ – sửa – loại bỏ)

> Ghi ít nhất 2 lần dùng AI có ảnh hưởng đến mã nộp. Không dùng AI trong Pha 2 thì xoá bảng và ghi "Không sử dụng AI trong Pha 2".

| Lần | Câu lệnh chính gửi cho AI | Đoạn mã hoặc ý AI đưa ra (file) | Quyết định (giữ/sửa/loại bỏ) | Lý do | Bằng chứng kiểm chứng (chạy thử gì, kết quả) |
|---|---|---|---|---|---|
| 1 | Viết custom hook `useProductSearch` dùng `AbortController` để huỷ request cũ khi tham số tìm kiếm/lọc/trang đổi | `src/hooks/useProductSearch.js`: tạo `AbortController` trong `useEffect`, truyền `signal` vào `api.get`, bỏ qua lỗi `CanceledError`/`AbortError` | Giữ và sửa thêm `refetch` + kiểm tra `controller.signal.aborted` | Cần giữ `loading = true` cho request mới khi request cũ bị huỷ, đồng thời cần `refetch` để tải lại sau khi xoá hoặc bấm "Thử lại" | Chạy thử với `node mock-api/server.js --mode cham`: request `q=tieu` bị huỷ (`AbortError`), chỉ request `q=truyen` cập nhật danh sách; `npm run tu-kiem-tra` đạt 3/3 |
| 2 | Đồng bộ từ khoá tìm kiếm (debounce 500 ms), bộ lọc danh mục/trạng thái và số trang với URL qua `useSearchParams` | `src/pages/HomePage.jsx`: đồng bộ `searchInput` với `urlQ`, cập nhật `searchParams` khi đổi filter/search và reset `page=1` | Sửa điều kiện debounce (`trimmed !== urlQ.trim()`) | Tránh ghi đè `page=2` về `page=1` khi mở thẳng URL `/products?q=truyen&page=2` hoặc bấm Back/Forward trình duyệt | Chạy `npx vite build` thành công không lỗi; kiểm tra luồng mở URL có `page=2` và gõ tìm kiếm giữ nguyên logic debounce 500 ms |

## Ghi chú (không tính điểm)

- Từ khoá chỉ có khoảng trắng (`"   "`): được `.trim()` trước khi gửi API và đồng bộ URL.
- Tham số `page` không hợp lệ (ví dụ `page=-3`, `page=abc`): tự động quy về trang `1`.
- Xoá sản phẩm cuối cùng trên trang > 1: tự động lùi về trang trước (`urlPage - 1`) để tránh hiển thị trang trống.
- Tồn kho bằng `0` trong form thêm/sửa (`AddProduct.jsx`): sửa lỗi kiểm tra `!Number(stock)` khiến giá trị `0` bị báo lỗi sai.
