// วางในแท็บ Console ของ DevTools แล้วกด Enter
// แสดงองค์ประกอบที่ "เริ่ม" ล้นจอ (ตัวมันล้น แต่กล่องแม่ไม่ล้น)
const w = document.documentElement.clientWidth;
document.querySelectorAll('body *').forEach(el => {
  const right = el.getBoundingClientRect().right;
  const parentRight = el.parentElement.getBoundingClientRect().right;
  if (right > w && parentRight <= w) {
    console.log(el, 'ขอบขวา', Math.round(right), 'px เกินจอ', Math.round(right - w), 'px');
  }
});
