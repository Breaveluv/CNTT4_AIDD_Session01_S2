# S2. Nhật ký giao việc qua ba điểm dừng

## 1. Trước khi giao

- **Việc đã chọn:** Thêm hàm `countDone(tasks)` vào `src/filters.js` để đếm số việc đã hoàn thành trong danh sách.
- **Định nghĩa:** Số việc đã xong là tổng số phần tử trong `tasks` có thuộc tính `done === true`; không làm thay đổi mảng `tasks` đầu vào; mảng rỗng trả về `0`.
- **Tiêu chí "xong":**
  1. `src/filters.js` xuất thêm `countDone` (CommonJS, dùng `===`, thụt lề 2 khoảng trắng, không đụng vào `todayLocal` và `overdue`).
  2. Không sửa 3 tệp test cũ (`test/filters.test.js`, `test/render.test.js`, `test/tasks.test.js`).
  3. Có 1 tệp test mới `test/count_done.test.js` kiểm tra danh sách `T1–T3` (kết quả `1`), mảng rỗng (kết quả `0`), sau khi `markDone(tasks, 'T2')` (kết quả `2`) và đảm bảo không đổi danh sách gốc.
  4. `npm test` chạy đạt toàn bộ (từ `# tests 4, # fail 0` tăng lên `# tests 5, # fail 0`).
- **Chuẩn bị trước khi mở công cụ:**
  - Mở terminal đúng thư mục `S2/todo-app`.
  - Chạy `npm test` trước khi giao: `# tests 4`, `# pass 4`, `# fail 0`.
  - Khởi tạo git và commit bản gốc để có mốc hoàn tác:
    - `git init`
    - `git add .`
    - `git commit -m "chore: initial todo-app before delegating task"` (commit `fe7214d`).
  - Mở công cụ đúng thư mục `S2/todo-app`, bật **Plan mode** (chế độ duyệt thủ công từng bước), số lượt gửi dự kiến: 1 lượt (tối đa 3 lượt).
- **Yêu cầu gửi ở Plan mode (lượt 1):**
  > Thêm hàm `countDone(tasks)` trong `src/filters.js` trả về số việc có `done === true` (không đổi mảng `tasks`, mảng rỗng trả về `0`) và xuất trong `module.exports`. Thêm 1 test mới ở `test/count_done.test.js` kiểm tra `T1–T3`, mảng rỗng, sau `markDone(tasks, 'T2')` và không đổi mảng gốc. Không sửa 3 tệp test cũ. Lập kế hoạch trước khi sửa.

---

## 2. Kế hoạch (Điểm dừng 1)

- **Đọc thấy:** Agent đề xuất kế hoạch gồm 3 bước gọn gàng, đúng phạm vi:
  1. Đọc `src/filters.js` và `src/tasks.js` để khớp quy ước CommonJS.
  2. Thêm `countDone(tasks)` vào `src/filters.js` và xuất trong `module.exports`; tạo tệp mới `test/count_done.test.js`, giữ nguyên `test/filters.test.js`, `test/render.test.js`, `test/tasks.test.js`.
  3. Chạy `npm test` để xác nhận cả 4 test cũ và 1 test mới đều đạt.
- **Quyết định:** Đồng ý cho thực hiện kế hoạch (không có bước thừa, không đụng tệp ngoài phạm vi, không sửa 3 tệp test cũ).

---

## 3. Diff (Điểm dừng 2)

- **Đọc thấy:**
  - Tệp `src/filters.js` chỉ thêm 4 dòng và đổi dòng `module.exports`:
    ```diff
    -module.exports = { todayLocal, overdue };
    +function countDone(tasks) {
    +  return tasks.filter(t => t.done === true).length;
    +}
    +module.exports = { todayLocal, overdue, countDone };
    ```
  - Tệp mới `test/count_done.test.js`: kiểm tra `countDone(tasks) === 1`, `countDone([]) === 0`, `countDone(markDone(tasks, 'T2')) === 2`, và `JSON.stringify(tasks)` không thay đổi.
  - Ba tệp test cũ (`test/filters.test.js`, `test/render.test.js`, `test/tasks.test.js`) và `src/tasks.js`, `src/render.js`, `src/app.js` không bị chỉnh sửa.
- **Quyết định:** Đồng ý áp dụng diff vì đúng định nghĩa, dùng `===`, không đổi mảng `tasks`, không dùng UTC, giữ nguyên toàn bộ mã nền và 3 tệp test cũ.

---

## 4. Lệnh (Điểm dừng 3)

- **Đọc thấy:** Agent xin chạy lệnh `npm test` (chạy `node --test`, chỉ đọc và chạy test, không xóa hay sửa tệp, không kết nối mạng).
- **Quyết định:** Đồng ý chạy lệnh.
- **Kết quả kiểm chứng thực tế:**
  - Trước khi giao: `# tests 4`, `# pass 4`, `# fail 0`.
  - Sau khi áp dụng: `# tests 5`, `# pass 5`, `# fail 0` (4 test cũ giữ nguyên + 1 test mới `đếm việc đã xong: T1-T3 có 1 việc xong, mảng rỗng là 0, không đổi danh sách gốc`).

### Bảng tóm tắt ba điểm dừng

| Điểm dừng | Đọc thấy | Quyết định |
|---|---|---|
| Kế hoạch | Sửa `src/filters.js`, thêm `test/count_done.test.js`, không sửa 3 tệp test cũ, chạy `npm test` | Đồng ý chuyển sang bước thực hiện |
| Diff | `src/filters.js` thêm `countDone` (+4/-1 dòng, dùng `===`, không đổi `tasks`); tạo `test/count_done.test.js`; 3 tệp test cũ nguyên vẹn | Đồng ý áp dụng thay đổi |
| Lệnh | `npm test`, chỉ chạy `node --test` | Đồng ý; trước: `# tests 4, # fail 0` → sau: `# tests 5, # fail 0` |

---

## 5. Sau khi duyệt

- **Tự kiểm chứng bằng Git:**
  - Chạy `git status`: chỉ có `src/filters.js` (modified), `test/count_done.test.js` (untracked) và `nhat_ky.md` (untracked).
  - Chạy `git diff`: xác nhận chỉ thay đổi đúng hàm `countDone` và `module.exports` trong `src/filters.js`; 3 tệp test cũ không có diff.
  - Chạy lại `npm test`: `# tests 5`, `# pass 5`, `# fail 0`.
- **Commit kết quả:**
  - `git add src/filters.js test/count_done.test.js nhat_ky.md`
  - `git commit -m "up"`
- **Tổng lượt gửi:** 1/3 lượt. Không có khóa hay thông tin tài khoản trong repo.
