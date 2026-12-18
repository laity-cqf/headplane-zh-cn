import { data } from "react-router";

import { getLocale } from "~/i18n/locale.server";
import { translate } from "~/i18n/messages";

import type { AuthService } from "./auth";
import type { Capabilities } from "./roles";
export async function requireCapability(
  auth: AuthService,
  request: Request,
  capability: Capabilities,
) {
  const principal = await auth.require(request);
  if (!auth.can(principal, capability))
    throw data(translate(await getLocale(request), "action.forbidden"), { status: 403 });
  return principal;
}
