import type { HeadscaleClient } from "~/server/headscale/api";
import type { Principal } from "~/server/web/auth";
import { ownsHeadscaleUser } from "~/server/web/headscale-identity";
import type { PreAuthKey, User } from "~/types";
import log from "~/utils/log";

export async function visibleAuthKeys(
  api: HeadscaleClient,
  principal: Principal,
  allUsers: User[],
  canGenerateAny: boolean,
) {
  // Self-service users only see their own user and its keys.
  const users = canGenerateAny
    ? allUsers
    : allUsers.filter((user) => ownsHeadscaleUser(principal, user));

  let keys: { user: User | null; preAuthKeys: PreAuthKey[] }[];
  let missing: { user: User; error: unknown }[] = [];

  // Try fetching all keys at once (Headscale 0.28+), fall back to per-user
  let allKeys: PreAuthKey[] | null = null;
  let globalListFailed = false;
  if (api.preAuthKeys.listAll && (canGenerateAny || users.length)) {
    try {
      allKeys = await api.preAuthKeys.listAll();
    } catch {
      // Per-user results cannot tell us how many tag-only keys exist.
      globalListFailed = true;
    }
  }

  if (allKeys !== null) {
    const keysByUser = new Map<string | null, PreAuthKey[]>();
    for (const key of allKeys) {
      const userId = key.user?.id ?? null;
      const existing = keysByUser.get(userId) ?? [];
      existing.push(key);
      keysByUser.set(userId, existing);
    }

    keys = [];
    const tagOnly = keysByUser.get(null);
    if (canGenerateAny && tagOnly?.length) {
      keys.push({ preAuthKeys: tagOnly, user: null });
    }
    for (const user of users) {
      const userKeys = keysByUser.get(user.id);
      if (userKeys?.length) {
        keys.push({ preAuthKeys: userKeys, user });
      }
    }
  } else {
    type FetchResult =
      | { success: true; user: User; preAuthKeys: PreAuthKey[] }
      | { success: false; user: User; error: unknown; preAuthKeys: [] };

    const results: FetchResult[] = await Promise.all(
      users
        .filter((u) => u.id?.length > 0)
        .map(async (user) => {
          try {
            const preAuthKeys = await api.preAuthKeys.listForUser(user.id);
            return { preAuthKeys, success: true as const, user };
          } catch (error) {
            log.error("api", "GET /v1/preauthkey for %s: %o", user.name, error);
            return { error, preAuthKeys: [] as const, success: false as const, user };
          }
        }),
    );

    keys = results
      .filter(({ success }) => success)
      .map(({ user, preAuthKeys }) => ({ preAuthKeys, user }));

    missing = results
      .filter((r): r is Extract<FetchResult, { success: false }> => !r.success)
      .map(({ user, error }) => ({ error, user }));
  }

  return {
    users,
    keys,
    missing,
    complete: !missing.length && !(canGenerateAny && globalListFailed),
  };
}
