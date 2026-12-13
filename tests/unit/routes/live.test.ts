import { RouterContextProvider } from "react-router";
import { expect, test } from "vitest";

import { loader } from "~/routes/util/live";
import { headscaleLiveStoreContext, requestApiContext } from "~/server/context";

test("expired sessions receive 401 instead of an SSE server error", async () => {
  const context = new RouterContextProvider();
  context.set(headscaleLiveStoreContext, {} as never);
  context.set(requestApiContext, async () => {
    throw new Error("Session expired");
  });

  await expect(
    loader({ request: new Request("http://headplane.test/events/live"), context } as never),
  ).rejects.toMatchObject({ init: { status: 401 } });
});
