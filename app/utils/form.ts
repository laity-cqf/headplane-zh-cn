import { data } from "react-router";
export type ActionResult =
  | { ok: true; message?: string }
  | { ok: false; errors: Record<string, string> };
export function ok(message?: string): ActionResult {
  return { ok: true, message };
}
export function invalid(errors: Record<string, string>, status = 400) {
  return data<ActionResult>({ ok: false, errors }, { status });
}
