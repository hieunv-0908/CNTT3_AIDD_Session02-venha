# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | `a8b96e0` | Auto | `src/filters.js` | tests 14, pass 7, fail 7 | Giữ | Diff chỉ thêm thân hàm `filterByStatus` trong `src/filters.js`; 3 test phần A qua (`tests 14, pass 7, fail 7`); thử `' Done '` ra `['T3']`, `undefined`/`null`/`123` trả mảng mới 6 việc, `done: 'false'` và `done: 1` được tính là chưa xong. |
| 2 | B | `935fb55` | Auto | `src/report.js` | tests 14, pass 9, fail 5 | Giữ | Diff chỉ thêm `formatLocalDate` và thân hàm `countOverdueByAssignee` trong `src/report.js`; 2 test phần B qua (`tests 14, pass 9, fail 5`); thử `new Date(2026, 11, 8, 0, 30)` ở nhiều múi giờ (`UTC`, `America/New_York`) đều ra `{ Nam: 2, Linh: 1, 'Chưa giao': 1 }`, `now` sai ném `Thời điểm không hợp lệ`. |
| 3 | C | `1aab536` | Auto | `src/tasks.js` | tests 14, pass 12, fail 2 | Giữ | Diff chỉ thêm thân hàm `renameTask` trong `src/tasks.js`; 3 test phần C qua (`tests 14, pass 12, fail 2`); thử `'   '`, `null`, `123` ném `Tiêu đề phải là chuỗi khác rỗng`, chuỗi 61 ký tự ném `Tiêu đề tối đa 60 ký tự`, 60 ký tự có khoảng trắng hai đầu giữ đúng tên đã cắt khoảng trắng, mảng gốc không đổi. |
| - | D | `9b8563c` | Không dùng agent | `src/tabs.js` (tự viết) | tests 14, pass 14, fail 0 | Giữ | Tự cài đặt `renderTabs` trong `src/tabs.js`; toàn bộ 14/14 test qua (`tests 14, pass 14, fail 0`); thử `'ACTIVE'`, `'  dOnE  '`, `undefined`, `123`, dữ liệu `done: 'false'` và `[]` đều ra đúng định dạng. |

## Yêu cầu đã gửi

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục `### Lượt n`.

### Lượt 1
Cài đặt hàm `filterByStatus(tasks, status)` trong `src/filters.js` (chỉ được sửa tệp này, không sửa tệp khác hay thêm tệp mới). Quy tắc: một việc đã xong khi và chỉ khi `done === true`, mọi giá trị khác (`false`, `'false'`, `1`, thiếu trường `done`) là chưa xong. `'all'` lấy mọi việc, `'active'` lấy việc chưa xong, `'done'` lấy việc đã xong. `status` cần bỏ khoảng trắng hai đầu và không phân biệt hoa thường; giá trị khác (kể cả không truyền, `null`, số) thì lấy mọi việc, không báo lỗi. Luôn trả về mảng mới giữ nguyên thứ tự và không làm thay đổi mảng hay phần tử gốc.

### Lượt 2
Cài đặt hàm `countOverdueByAssignee(tasks, now)` trong `src/report.js` (chỉ sửa tệp này). Quy tắc: chỉ tính việc chưa xong (`done !== true`) có hạn `due` dạng `YYYY-MM-DD` trước ngày của `now` theo giờ máy (hạn đúng hôm nay chưa quá hạn; hạn `null`/rỗng/thiếu không tính). Tên người phụ trách bỏ khoảng trắng hai đầu; rỗng/`null`/thiếu thì ghi `'Chưa giao'`. Chỉ giữ người có ít nhất 1 việc quá hạn, không ai thì trả `{}`. Dùng đúng `now` truyền vào và đúng ở mọi múi giờ; nếu `now` không phải `Date` hợp lệ thì ném `Error('Thời điểm không hợp lệ')`. Không làm thay đổi mảng hay việc gốc.

### Lượt 3
Cài đặt hàm `renameTask(list, id, newTitle)` trong `src/tasks.js` (chỉ sửa tệp này). Quy tắc: trả về mảng mới, việc có mã `id` mang `newTitle` đã bỏ khoảng trắng hai đầu, các trường khác và các việc khác giữ nguyên, không sửa danh sách gốc. Kiểm tra lỗi theo đúng thông báo: nếu `newTitle` không phải chuỗi hoặc rỗng sau `trim()` thì ném `Error('Tiêu đề phải là chuỗi khác rỗng')`; nếu dài hơn 60 ký tự sau `trim()` thì ném `Error('Tiêu đề tối đa 60 ký tự')`; nếu không có việc mã `id` thì ném `Error('Không có việc ' + id)`.
