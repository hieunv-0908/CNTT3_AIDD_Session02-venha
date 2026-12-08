/**
 * Phần B. Đếm việc quá hạn của từng người phụ trách tại thời điểm now.
 * @param {Array} tasks danh sách việc
 * @param {Date} now thời điểm xem báo cáo
 * @returns {Object} số việc quá hạn theo tên người, ví dụ { Nam: 2, 'Chưa giao': 1 }
 */
function formatLocalDate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function countOverdueByAssignee(tasks, now) {
  if (Object.prototype.toString.call(now) !== '[object Date]' || Number.isNaN(now.getTime())) {
    throw new Error('Thời điểm không hợp lệ');
  }
  const today = formatLocalDate(now);
  const counts = {};
  for (const task of tasks) {
    if (!task || task.done === true) continue;
    const due = typeof task.due === 'string' ? task.due.trim() : '';
    if (!/^\d{4}-\d{2}-\d{2}$/.test(due) || due >= today) continue;
    const rawAssignee = typeof task.assignee === 'string' ? task.assignee.trim() : '';
    const assignee = rawAssignee || 'Chưa giao';
    counts[assignee] = (Object.hasOwn(counts, assignee) ? counts[assignee] : 0) + 1;
  }
  return counts;
}
module.exports = { countOverdueByAssignee };
