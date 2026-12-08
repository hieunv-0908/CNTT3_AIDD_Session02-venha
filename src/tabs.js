/**
 * Phần D. Dòng ba thẻ lọc của màn hình; thẻ đang chọn đặt trong ngoặc vuông.
 * @param {Array} tasks danh sách việc
 * @param {string} current thẻ đang chọn: 'all', 'active' hoặc 'done'
 * @returns {string} ví dụ '[Tất cả (6)] · Đang làm (5) · Đã xong (1)'
 */
function renderTabs(tasks, current) {
  const normalized = typeof current === 'string' ? current.trim().toLowerCase() : 'all';
  const selected = normalized === 'active' || normalized === 'done' ? normalized : 'all';
  const total = tasks.length;
  const done = tasks.filter(t => t?.done === true).length;
  const active = total - done;
  const tabs = [
    { key: 'all', label: `Tất cả (${total})` },
    { key: 'active', label: `Đang làm (${active})` },
    { key: 'done', label: `Đã xong (${done})` },
  ];
  return tabs.map(tab => (tab.key === selected ? `[${tab.label}]` : tab.label)).join(' · ');
}
module.exports = { renderTabs };
