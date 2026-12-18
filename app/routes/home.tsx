import { useRouteLoaderData } from "react-router";
import { redirect } from "react-router";

import MemberGuide from "~/components/member-guide";
import { getLocale } from "~/i18n/locale.server";
import { useI18n, Message } from "~/i18n/provider";
import type { loader as appLoader } from "~/layout/app";
import LinkAccount from "~/layout/link-account";
import {
  authContext,
  headscaleConfigContext,
  headscaleLiveStoreContext,
  requestApiContext,
} from "~/server/context";
import { usersResource } from "~/server/headscale/live-store";
import { isUserPrincipal } from "~/server/web/auth";
import { Capabilities } from "~/server/web/roles";
import { getUserDisplayName, sortUsersByDisplayName } from "~/utils/user";

import type { Route } from "./+types/home";

export async function loader({ request, context }: Route.LoaderArgs) {
  const locale = await getLocale(request);
  const auth = context.get(authContext);
  const getRequestApi = context.get(requestApiContext);
  const headscaleConfig = context.get(headscaleConfigContext);
  const headscaleLiveStore = context.get(headscaleLiveStoreContext);

  const principal = await auth.require(request);

  // If the signed-in Headplane user has no linked Headscale user,
  // check for unclaimed users they can pick from before anything else.
  let unlinked = false;
  if (isUserPrincipal(principal) && !principal.user.headscaleUserId) {
    const { api } = await getRequestApi(request);

    let headscaleUsers: { id: string; name: string }[] = [];
    try {
      const [usersSnap, claimed] = await Promise.all([
        headscaleLiveStore.get(usersResource, api),
        auth.claimedHeadscaleUserIds(),
      ]);

      const apiUsers = usersSnap.data;
      headscaleUsers = sortUsersByDisplayName(apiUsers.filter((u) => !claimed.has(u.id))).map(
        (u) => ({ id: u.id, name: getUserDisplayName(u, locale) }),
      );
    } catch {
      // API unavailable, skip the link picker
    }

    if (headscaleUsers.length > 0) {
      return { headscaleUsers, status: "needs_link" as const };
    }

    // No unclaimed users, fall through to no-access page.
    // Only warn if Headscale isn't using OIDC — if it is, the user
    // Just needs to connect a device and Headscale will auto-create
    // Their account, at which point auto-link will pick it up.
    if (!headscaleConfig.hasOIDCConfig()) {
      unlinked = true;
    }
  }

  if (auth.can(principal, Capabilities.ui_access)) {
    return redirect("/machines");
  }

  // No UI access — show the download/connect page
  const { api } = await getRequestApi(request);

  let linkedUserName: string | undefined;
  if (isUserPrincipal(principal) && principal.user.headscaleUserId) {
    try {
      const usersSnap = await headscaleLiveStore.get(usersResource, api);
      const hsUser = usersSnap.data.find((u) => u.id === principal.user.headscaleUserId);
      linkedUserName = hsUser?.name;
    } catch {
      // API unavailable, skip linked user resolution
    }
  }

  return { linkedUserName, status: "no_access" as const, unlinked };
}

export async function action({ request, context }: Route.ActionArgs) {
  const auth = context.get(authContext);

  const principal = await auth.require(request);
  if (!isUserPrincipal(principal)) {
    return redirect("/");
  }

  const formData = await request.formData();
  const headscaleUserId = formData.get("headscale_user_id")?.toString();

  if (headscaleUserId) {
    await auth.linkHeadscaleUser(principal.user.id, headscaleUserId);
  }

  return redirect("/");
}

export default function Home({ loaderData }: Route.ComponentProps) {
  const { t } = useI18n();
  const app = useRouteLoaderData<typeof appLoader>("layout/app");
  if (loaderData.status === "needs_link") {
    return <LinkAccount headscaleUsers={loaderData.headscaleUsers} />;
  }

  return (
    <MemberGuide server={app?.baseUrl ?? ""}>
      <div className="ui-callout bg-subtle mt-5">
        {loaderData.linkedUserName ? (
          <Message
            id="users.home.linkedAs"
            values={{ name: <strong>{loaderData.linkedUserName}</strong> }}
          />
        ) : (
          t("users.home.askAdmin")
        )}
      </div>
    </MemberGuide>
  );
}
