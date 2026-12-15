/** Định dạng số kiểu Việt Nam: 3.000 / 68,7 */
export function fmtNum(v: number, decimals = 0) {
  const [i, d] = v.toFixed(decimals).split(".");
  return i.replace(/\B(?=(\d{3})+(?!\d))/g, ".") + (d ? "," + d : "");
}
