export function ok<T>(data: T, status = 200) {
  return Response.json({ ok: true, data }, { status });
}

export function fail(error: string, status = 400) {
  return Response.json({ ok: false, error }, { status });
}
