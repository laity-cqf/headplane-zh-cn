import { Check, TriangleAlert } from "lucide-react";
import type React from "react";
import { redirect } from "react-router";

import MemberGuide from "~/components/member-guide";
import { Message, useI18n } from "~/i18n/provider";
import {
  appConfigContext,
  authContext,
  headscaleConfigContext,
  headscaleLiveStoreContext,
  requestApiContext,
} from "~/server/context";
import { usersResource } from "~/server/headscale/live-store";
import { isUserPrincipal } from "~/server/web/auth";
import { autoLink } from "~/server/web/link";
import { Capabilities } from "~/server/web/roles";

import type { Route } from "./+types/home";
import { SignedIn } from "./auth/login/shell";

export async function loader({ request, context }: Route.LoaderArgs) {
  const auth = context.get(authContext);
  const config = context.get(appConfigContext);
  const headscaleConfig = context.get(headscaleConfigContext);

  let principal: Awaited<ReturnType<typeof auth.require>>;
  try {
    principal = await auth.require(request);
  } catch {
    return redirect("/login");
  }

  // API key sessions always have dashboard access.
  if (!isUserPrincipal(principal)) {
    return redirect("/machines");
  }

  // Retried on every load, so the page links itself once the account's
  // Headscale user appears, like after a device's first SSO sign-in.
  const isLinked = Boolean(principal.user.headscaleUserId);
  if (!isLinked && (await autoLink({ request, context }, principal))) {
    return redirect("/");
  }

  if (auth.can(principal, Capabilities.ui_access)) {
    return redirect("/machines");
  }

  let linkedName: string | undefined;
  if (isLinked) {
    try {
      const { api } = await context.get(requestApiContext)(request);
      const users = await context.get(headscaleLiveStoreContext).get(usersResource, api);
      linkedName = users.data.find((u) => u.id === principal.user.headscaleUserId)?.name;
    } catch {
      // Headscale is unreachable, so show the link without a name
    }
  }

  return {
    email: principal.profile.email ?? principal.profile.name,
    hasHeadscaleSso: headscaleConfig.readable() ? headscaleConfig.hasOIDCConfig() : undefined,
    isLinked,
    linkedName,
    server: config.headscale.public_url ?? config.headscale.url,
  };
}

export default function Home({ loaderData }: Route.ComponentProps) {
  const { email, server } = loaderData;

  return (
    <MemberGuide server={server} standalone>
      <LinkStatus {...loaderData} />
      <SignedIn name={email} />
    </MemberGuide>
  );
}

interface LinkStatusProps {
  hasHeadscaleSso?: boolean;
  isLinked: boolean;
  linkedName?: string;
}

function LinkStatus({ hasHeadscaleSso, isLinked, linkedName }: LinkStatusProps) {
  const { t } = useI18n();
  if (isLinked) {
    return (
      <Status icon={<Check className="text-ok size-4" />}>
        {linkedName ? (
          <Message
            id="users.home.linkedAs"
            values={{ name: <span className="font-medium">{linkedName}</span> }}
          />
        ) : (
          t("users.home.linked")
        )}
        {hasHeadscaleSso === false && <Detail>{t("users.home.approval")}</Detail>}
      </Status>
    );
  }

  if (hasHeadscaleSso) {
    return (
      <Status
        icon={
          <span className="relative flex size-2">
            <span className="bg-accent absolute inset-0 animate-ping rounded-full opacity-60 motion-reduce:animate-none" />
            <span className="bg-accent relative size-2 rounded-full" />
          </span>
        }
      >
        {t("users.home.waiting")}
        <Detail>{t("users.home.waitingHint")}</Detail>
      </Status>
    );
  }

  return (
    <Status icon={<TriangleAlert className="text-warn size-4" />}>
      {t("users.home.askAdmin")}
      {hasHeadscaleSso === false && <Detail>{t("users.home.alsoApprove")}</Detail>}
    </Status>
  );
}

function Status({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div
      aria-live="polite"
      className="bg-subtle mt-6 grid grid-cols-[1.25rem_minmax(0,1fr)] gap-x-3 rounded-md p-3 text-sm"
    >
      <span className="flex h-5 items-center justify-center">{icon}</span>
      <div>{children}</div>
    </div>
  );
}

function Detail({ children }: { children: React.ReactNode }) {
  return <p className="text-muted mt-0.5">{children}</p>;
}
