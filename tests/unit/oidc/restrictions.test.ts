import { describe, expect, test } from "vitest";

import {
  hasRestrictions,
  parseEmailVerifiedClaim,
  parseGroupsClaim,
  signInRefusal,
  type SignInRestrictions,
} from "~/server/oidc/restrictions";

const empty: SignInRestrictions = {
  allowedDomains: [],
  allowedGroups: [],
  allowedUsers: [],
  requireVerifiedEmail: true,
};

describe("Headscale OIDC sign-in restrictions", () => {
  test("empty lists do not restrict sign-in", () => {
    expect(hasRestrictions(empty)).toBe(false);
    expect(
      signInRefusal(empty, { email: undefined, emailVerified: false, groups: [] }),
    ).toBeUndefined();
  });

  test("domain and user restrictions match complete email values", () => {
    expect(
      signInRefusal(
        { ...empty, allowedDomains: ["example.com"] },
        { email: "alice@example.com", emailVerified: true, groups: [] },
      ),
    ).toBeUndefined();
    expect(
      signInRefusal(
        { ...empty, allowedDomains: ["example.com"] },
        { email: "alice@sub.example.com", emailVerified: true, groups: [] },
      ),
    ).toContain("allowed_domains");
    expect(
      signInRefusal(
        { ...empty, allowedUsers: ["alice@example.com"] },
        { email: "Alice@example.com", emailVerified: true, groups: [] },
      ),
    ).toContain("allowed_users");
  });

  test("group restrictions require an exact group match", () => {
    const restrictions = { ...empty, allowedGroups: ["staff", "admins"] };
    expect(
      signInRefusal(restrictions, {
        email: "alice@example.com",
        emailVerified: false,
        groups: ["staff"],
      }),
    ).toBeUndefined();
    expect(
      signInRefusal(restrictions, {
        email: "alice@example.com",
        emailVerified: true,
        groups: ["Staff"],
      }),
    ).toContain("allowed_groups");
  });

  test("verified email is required only for email-based restrictions", () => {
    expect(
      signInRefusal(
        { ...empty, allowedDomains: ["example.com"] },
        { email: "alice@example.com", emailVerified: false, groups: [] },
      ),
    ).toContain("verified");
    expect(
      signInRefusal(
        { ...empty, allowedDomains: ["example.com"], requireVerifiedEmail: false },
        { email: "alice@example.com", emailVerified: false, groups: [] },
      ),
    ).toBeUndefined();
  });

  test("parses common provider group and verified-email claim shapes", () => {
    expect(parseGroupsClaim("staff")).toEqual(["staff"]);
    expect(parseGroupsClaim(["staff", 4, null])).toEqual(["staff"]);
    expect(parseGroupsClaim({ staff: true })).toBeUndefined();
    expect(parseEmailVerifiedClaim(true)).toBe(true);
    expect(parseEmailVerifiedClaim("True")).toBe(true);
    expect(parseEmailVerifiedClaim("yes")).toBe(false);
    expect(parseEmailVerifiedClaim(undefined)).toBe(false);
  });
});
