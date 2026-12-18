import { createHash } from "node:crypto";

import type { Locale } from "~/i18n/locale";
import { translate } from "~/i18n/messages";
import type { HeadscaleClient } from "~/server/headscale/api";
import { isDataWithApiError } from "~/server/headscale/api/error-client";
import { ActionError } from "~/server/web/actions";

export function policyRevision(raw: string) {
  return createHash("sha256").update(raw).digest("hex");
}

// Headscale has no conditional PUT. Check the original text under the
// application's write queue, including changes to comments and whitespace.
export async function readPolicyForUpdate(api: HeadscaleClient, revision: string, locale: Locale) {
  let current;
  try {
    current = await api.policy.get();
  } catch (error) {
    if (!isDataWithApiError(error) || !error.data.rawData.includes("acl policy not found"))
      throw error;
    // A database with no policy yet is represented by an empty editor.
    current = { policy: "", updatedAt: undefined };
  }
  if (current.updatedAt === null)
    throw new ActionError(translate(locale, "acls.error.readOnly"), 403);
  if (policyRevision(current.policy) !== revision)
    throw new ActionError(translate(locale, "acls.policyChanged"), 409);
  return current.policy;
}
