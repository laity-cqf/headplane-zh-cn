import { applyEdits, format, parse, printParseErrorCode, type ParseError } from "jsonc-parser";

import { defaultLocale, type Locale } from "~/i18n/locale";
import { createTranslator } from "~/i18n/messages";

// Format the original text, rather than serializing the visual policy model:
// unknown fields, comments, trailing commas and values must all survive.
export function formatPolicySource(
  raw: string,
  locale: Locale = defaultLocale,
): { ok: true; value: string } | { ok: false; error: string } {
  const t = createTranslator(locale);
  const errors: ParseError[] = [];
  const value = parse(raw, errors, { allowTrailingComma: true, disallowComments: false });
  if (errors.length)
    return {
      ok: false,
      error: t("features.policy.syntax", {
        offset: errors[0].offset + 1,
        reason: printParseErrorCode(errors[0].error),
      }),
    };
  if (value === null || typeof value !== "object" || Array.isArray(value)) {
    return { ok: false, error: t("acls.parse.object") };
  }
  return {
    ok: true,
    value: applyEdits(
      raw,
      format(raw, undefined, {
        tabSize: 2,
        insertSpaces: true,
        eol: "\n",
        insertFinalNewline: true,
        keepLines: true,
      }),
    ),
  };
}
