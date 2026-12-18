import type { ActionFunctionArgs } from "react-router";

import { getLocale } from "~/i18n/locale.server";
import { createTranslator } from "~/i18n/messages";
import { authContext, headscaleContext, requestApiContext } from "~/server/context";
import { headscaleErrorMessage } from "~/server/headscale/api/error-client";
import { ActionError } from "~/server/web/actions";
import { Capabilities } from "~/server/web/roles";
import { invalid, ok } from "~/utils/form";
import { editApprovers } from "~/utils/subnet-approvers";

import { readPolicyForUpdate } from "./policy-write.server";

export async function subnetAction({ request, context }: ActionFunctionArgs) {
  const locale = await getLocale(request);
  const t = createTranslator(locale);
  const auth = context.get(authContext);
  const { principal, api } = await context.get(requestApiContext)(request);
  if (!auth.can(principal, Capabilities.read_policy | Capabilities.write_policy))
    return invalid({ form: t("action.forbidden") }, 403);
  try {
    const form = await request.formData();
    const single = (name: string, optional = false) => {
      const value = form.get(name);
      if (optional && value === null) return undefined;
      if (form.getAll(name).length !== 1 || typeof value !== "string" || !value.trim())
        throw new ActionError(t("subnetRoutes.editUnsafe"));
      return value.trim();
    };
    if (single("intent") !== "approvers") throw new ActionError(t("subnetRoutes.editUnsafe"));
    const revision = single("revision")!;
    const rawTarget = single("target")!;
    const rawPrevious = single("previous", true);
    const operation = single("operation");
    const target = rawTarget === "exit" ? null : rawTarget;
    const previous = rawPrevious === "exit" ? null : rawPrevious;
    const users = form.getAll("approvers").map((value) => {
      if (typeof value !== "string" || !value.trim())
        throw new ActionError(t("subnetRoutes.editUnsafe"));
      return value.trim();
    });
    const deleting = operation === "delete";
    if (
      (operation !== "save" && !deleting) ||
      deleting !== (users.length === 0) ||
      (deleting && previous !== target)
    )
      throw new ActionError(t("subnetRoutes.editUnsafe"));
    return await context.get(headscaleContext).withPolicyWrite(async () => {
      const raw = await readPolicyForUpdate(api, revision, locale);
      const updated = editApprovers(raw, previous, target, users);
      if (updated === null) throw new ActionError(t("subnetRoutes.editUnsafe"));
      await api.policy.set(updated);
      return ok(t("acls.success.saved"));
    });
  } catch (error) {
    if (error instanceof ActionError) return invalid({ form: error.message }, error.status);
    const message = headscaleErrorMessage(error);
    if (message) return invalid({ form: message });
    throw error;
  }
}
