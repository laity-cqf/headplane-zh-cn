import { data, redirect } from "react-router";

import { authContext } from "~/server/context";
import { Capabilities } from "~/server/web/roles";

import type { Route } from "./+types/overview";
export async function loader({ request, context }: Route.LoaderArgs) {
  const auth = context.get(authContext),
    principal = await auth.require(request);
  if (!auth.can(principal, Capabilities.ui_access)) throw data(null, 403);
  return redirect(
    auth.can(principal, Capabilities.configure_iam) ? "/settings/headscale" : "/settings/agent",
  );
}
