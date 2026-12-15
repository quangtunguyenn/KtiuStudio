export function getHealth() {
  return { status: "ok", time: new Date().toISOString() };
}
