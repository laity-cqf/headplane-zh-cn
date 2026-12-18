import { Toast } from "@base-ui/react/toast";

export async function toastClientAction({
  serverAction,
}: {
  serverAction: () => Promise<unknown>;
}) {
  const result = await serverAction();
  if (result && typeof result === "object") {
    if ("ok" in result && result.ok && "message" in result && typeof result.message === "string")
      toast(result.message);
  }
  return result;
}

export const toastManager = Toast.createToastManager();

export default function toast(content: string, duration = 3000) {
  return toastManager.add({ description: content, timeout: duration });
}
