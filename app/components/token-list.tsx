import { useId, useMemo, useState } from "react";

import { useI18n } from "~/i18n/provider";

interface TokenListProps {
  label: string;
  description?: string;
  values: string[];
  onChange: (values: string[]) => void;
  suggestions?: string[];
  placeholder?: string;
  emptyText: string;
  isDisabled?: boolean;
  validate?: (value: string) => boolean;
  // Rewrites a value before it is added, e.g. appending a default port.
  normalize?: (value: string) => string;
}

// A small chip editor shared by the ACL and user dialogs, modelled on the
// machine tag dialog: current values, a field to add one, and suggestions.
export default function TokenList({
  label,
  description,
  values,
  onChange,
  suggestions,
  placeholder,
  emptyText,
  isDisabled,
  validate,
  normalize,
}: TokenListProps) {
  const { t } = useI18n();
  const inputId = useId();
  const [draft, setDraft] = useState("");

  const prepare = useMemo(
    () => (value: string) => (normalize ? normalize(value.trim()) : value.trim()),
    [normalize],
  );

  // Suggestions are compared in their normalized form, otherwise picking
  // `tag:web` after it was added as `tag:web:*` would duplicate it.
  const available = useMemo(
    () => (suggestions ?? []).filter((suggestion) => !values.includes(prepare(suggestion))),
    [suggestions, values, prepare],
  );

  const draftIsInvalid = useMemo(() => {
    const prepared = prepare(draft);
    if (prepared.length === 0) return true;
    if (values.includes(prepared)) return true;
    return validate ? !validate(prepared) : false;
  }, [draft, values, validate, prepare]);

  function add(value: string) {
    const prepared = prepare(value);
    if (prepared.length === 0 || values.includes(prepared)) {
      return;
    }
    onChange([...values, prepared]);
    setDraft("");
  }

  return (
    <div className="ui-token-field">
      <label htmlFor={inputId} className="text-[12.5px] font-semibold">
        {label}
      </label>
      {description && <p className="text-muted text-[11.5px] leading-relaxed">{description}</p>}
      <div className="ui-token-box">
        {values.map((value) => (
          <span className="ui-token" key={value}>
            {value}
            <button
              type="button"
              aria-label={t("common.removeNamed", { name: value })}
              disabled={isDisabled}
              onClick={() => onChange(values.filter((entry) => entry !== value))}
            >
              ×
            </button>
          </span>
        ))}
        <input
          id={inputId}
          aria-label={t("common.addTo", { name: label })}
          disabled={isDisabled}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={placeholder}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              if (!draftIsInvalid) add(draft);
            }
          }}
        />
        <button
          className="ui-token-add"
          type="button"
          aria-label={t("common.addTo", { name: label })}
          disabled={isDisabled || draftIsInvalid}
          onClick={() => add(draft)}
        >
          ＋
        </button>
      </div>
      {values.length === 0 && <span className="sr-only">{emptyText}</span>}
      {available.length > 0 && (
        <div className="ui-suggestions">
          {available.map((suggestion) => (
            <button
              className="focus-ring"
              type="button"
              key={suggestion}
              disabled={isDisabled}
              onClick={() => add(suggestion)}
            >
              {suggestion}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
