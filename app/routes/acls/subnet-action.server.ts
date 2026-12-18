import * as v from "valibot";

import { createTranslator } from "~/i18n/messages";
import { headscaleContext, requestApiContext } from "~/server/context";
import { ActionError, createAction } from "~/server/web/actions";
import { Capabilities } from "~/server/web/roles";
import { list, ok } from "~/utils/form";
import { editApprovers } from "~/utils/subnet-approvers";

import { readPolicyForUpdate } from "./policy-write.server";

const locale = "zh-CN";
const t = createTranslator(locale);
const text = v.pipe(v.string(), v.trim(), v.minLength(1));
const route = v.pipe(
  text,
  v.transform((value) => (value === "exit" ? null : value)),
);

export const subnetAction = createAction({
  locale,
  validationMessage: t("validation.required"),
  capability: Capabilities.write_policy,
  async setup({ request, context }) {
    const { principal, api } = await context.get(requestApiContext)(request);
    return { principal, api, headscale: context.get(headscaleContext) };
  },
  intents: {
    approvers: {
      capability: Capabilities.read_policy,
      fields: {
        revision: text,
        target: route,
        previous: v.optional(route),
        operation: v.picklist(["save", "delete"]),
        approvers: list(text),
      },
      async handler(input, { api, headscale }) {
        const deleting = input.operation === "delete";
        if (
          deleting !== (input.approvers.length === 0) ||
          (deleting && input.previous !== input.target)
        ) {
          throw new ActionError(t("subnetRoutes.editUnsafe"));
        }
        return headscale.withPolicyWrite(async () => {
          const raw = await readPolicyForUpdate(api, input.revision, locale);
          const updated = editApprovers(raw, input.previous, input.target, input.approvers);
          if (updated === null) throw new ActionError(t("subnetRoutes.editUnsafe"));
          await api.policy.set(updated);
          return ok(t("acls.success.saved"));
        });
      },
    },
  },
});
