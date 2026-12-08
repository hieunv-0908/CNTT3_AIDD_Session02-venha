# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | `a8b96e0` | Auto | `src/filters.js` | tests 14, pass 7, fail 7 | Giữ | Diff chỉ thêm thân hàm `filterByStatus` trong `src/filters.js`; 3 test phần A qua (`tests 14, pass 7, fail 7`); thử `' Done '` ra `['T3']`, `undefined`/`null`/`123` trả mảng mới 6 việc, `done: 'false'` và `done: 1` được tính là chưa xong. |

## Yêu cầu đã gửi

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục `### Lượt n`.

### Lượt 1
Cài đặt hàm `filterByStatus(tasks, status)` trong `src/filters.js` (chỉ được sửa tệp này, không sửa tệp khác hay thêm tệp mới). Quy tắc: một việc đã xong khi và chỉ khi `done === true`, mọi giá trị khác (`false`, `'false'`, `1`, thiếu trường `done`) là chưa xong. `'all'` lấy mọi việc, `'active'` lấy việc chưa xong, `'done'` lấy việc đã xong. `status` cần bỏ khoảng trắng hai đầu và không phân biệt hoa thường; giá trị khác (kể cả không truyền, `null`, số) thì lấy mọi việc, không báo lỗi. Luôn trả về mảng mới giữ nguyên thứ tự và không làm thay đổi mảng hay phần tử gốc.
