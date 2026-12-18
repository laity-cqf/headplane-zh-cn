import { useState } from "react";
import { data, useFetcher, useLoaderData, type LoaderFunctionArgs } from "react-router";

import Button from "~/components/button";
import Input from "~/components/input";
import Switch from "~/components/switch";
import { useI18n } from "~/i18n/provider";
import { authContext, headscaleConfigContext, headscaleContext } from "~/server/context";
import { Capabilities } from "~/server/web/roles";
import type { ControlSettings } from "~/utils/headscale-settings";

import { createControlAction } from "./control-actions";

export const action = createControlAction(["save"]);

export async function loader({ request, context }: LoaderFunctionArgs) {
  const auth = context.get(authContext);
  const principal = await auth.require(request);
  if (!auth.can(principal, Capabilities.configure_iam)) throw data(null, 403);
  const config = context.get(headscaleConfigContext);
  return {
    settings: config.getControlSettings(),
    readable: config.readable(),
    writable: config.writable(),
    supported: context.get(headscaleContext).capabilities.policySupportsGrants,
  };
}

export default function ControlSettingsPage() {
  const { t } = useI18n();
  const { settings, readable, writable, supported } = useLoaderData<typeof loader>();
  const fetcher = useFetcher<typeof action>();
  const disabled = !writable || !supported || fetcher.state !== "idle";
  return (
    <div className="ui-panel">
      <header className="ui-panel-head">
        <div>
          <h2>{t("control.title")}</h2>
          <p>{t("control.description")}</p>
        </div>
      </header>
      {!supported ? <p role="status">{t("policy29.version")}</p> : null}
      {!readable || !writable ? <p role="status">{t("control.readOnly")}</p> : null}
      <fetcher.Form className="flex flex-col" key={JSON.stringify(settings)} method="post">
        <input name="intent" type="hidden" value="save" />
        <input name="baseline" type="hidden" value={JSON.stringify(settings)} />
        <fieldset className="flex min-w-0 flex-col" disabled={disabled}>
          {(["nodeExpiry", "ephemeralTimeout", "haInterval", "haTimeout"] as const).map((field) => (
            <div className="ui-row ui-control-row" key={field}>
              <div className="ui-setting-main">
                <h3 className="font-semibold">{t(`control.${field}`)}</h3>
                <p className="text-muted mt-1 text-[11.5px]">{t(`control.${field}Description`)}</p>
              </div>
              <Input
                className="w-full min-[821px]:w-60"
                defaultValue={settings[field]}
                label={t(`control.${field}`)}
                labelHidden
                name={field}
                required
              />
            </div>
          ))}
          {(["autoUpdate", "taildrop"] as const).map((field) => (
            <BooleanSetting field={field} key={field} value={settings[field]} />
          ))}
          <p className="text-muted px-4 py-3 text-xs">{t("control.restartNotice")}</p>
          <Button className="m-4" disabled={disabled} type="submit" variant="primary">
            {t("control.save")}
          </Button>
        </fieldset>
      </fetcher.Form>
      {fetcher.data ? (
        <p role={fetcher.data.success ? "status" : "alert"}>
          {fetcher.data.message ?? fetcher.data.error}
        </p>
      ) : null}
    </div>
  );
}

function BooleanSetting({
  field,
  value,
}: {
  field: keyof Pick<ControlSettings, "autoUpdate" | "taildrop">;
  value: boolean;
}) {
  const { t } = useI18n(),
    [checked, setChecked] = useState(value);
  return (
    <label className="ui-row">
      <span className="ui-setting-main">
        <span className="font-semibold">{t(`control.${field}`)}</span>
        <span className="text-muted mt-1 block text-[11.5px]">
          {t(`control.${field}Description`)}
        </span>
      </span>
      <input type="hidden" name={field} value={String(checked)} />
      <Switch label={t(`control.${field}`)} checked={checked} onCheckedChange={setChecked} />
    </label>
  );
}
