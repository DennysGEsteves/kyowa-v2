"use client";

import { SealNumberTag } from "@/components/SealNumberTag";
import { getFormikFieldError } from "../formikField";
import { FormField } from "../FormField";
import { getFieldClassName } from "../FieldStyles";
import { useFormikContext } from "formik";
import { X } from "lucide-react";
import { useCallback, useMemo, useState, type KeyboardEvent } from "react";

function normalizeTag(raw: string): string | null {
  const trimmed = raw.trim().replace(/\s+/g, " ");
  return trimmed.length > 0 ? trimmed : null;
}

function tagsAreEqual(a: string, b: string): boolean {
  return a.localeCompare(b, "pt-BR", { sensitivity: "accent" }) === 0;
}

type FormTextTagsProps = {
  name: string;
  label: string;
  id?: string;
  placeholder?: string;
  className?: string;
};

export function FormTextTags({
  name,
  label,
  id,
  placeholder = "Digite e pressione Enter, Tab ou vírgula",
  className,
}: FormTextTagsProps) {
  const { values, errors, touched, setFieldValue, setFieldTouched } =
    useFormikContext<Record<string, unknown>>();

  const fieldId = id ?? name;
  const errorMessage = getFormikFieldError(touched, errors, name);
  const fieldError = Boolean(errorMessage);

  const fieldTags = values[name] as string[] | undefined;
  const tags = useMemo(() => fieldTags ?? [], [fieldTags]);
  const [draft, setDraft] = useState("");
  const [inputHint, setInputHint] = useState<string | null>(null);

  const addTag = useCallback(
    (raw: string) => {
      const normalized = normalizeTag(raw);
      if (!normalized) {
        return false;
      }

      if (tags.some((tag) => tagsAreEqual(tag, normalized))) {
        setInputHint("Esta aplicação já foi adicionada.");
        return false;
      }

      void setFieldValue(name, [...tags, normalized]);
      void setFieldTouched(name, true, false);
      setInputHint(null);
      return true;
    },
    [name, setFieldTouched, setFieldValue, tags],
  );

  const commitDraft = useCallback(() => {
    const added = addTag(draft);
    if (added || !draft.trim()) {
      setDraft("");
    }
    return added;
  }, [addTag, draft]);

  const removeTag = useCallback(
    (value: string) => {
      void setFieldValue(
        name,
        tags.filter((tag) => !tagsAreEqual(tag, value)),
      );
      void setFieldTouched(name, true, false);
    },
    [name, setFieldTouched, setFieldValue, tags],
  );

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === ",") {
      event.preventDefault();
      commitDraft();
      return;
    }

    if (event.key === "Enter" || event.key === "Tab") {
      if (draft.trim()) {
        event.preventDefault();
        commitDraft();
      }
      return;
    }

    if (event.key === "Backspace" && draft === "" && tags.length > 0) {
      event.preventDefault();
      removeTag(tags[tags.length - 1]);
    }
  }

  return (
    <FormField
      label={label}
      htmlFor={fieldId}
      error={errorMessage}
      className={className}
    >
      <div
        className={getFieldClassName(
          fieldError,
          "flex min-h-11 flex-wrap items-center gap-2 px-2 py-1.5",
        )}
      >
        {tags.map((tag) => (
          <SealNumberTag key={tag} className="gap-1">
            {tag}
            <button
              type="button"
              className="inline-flex rounded p-0.5 text-kyowa-muted transition hover:text-kyowa-ink"
              onClick={() => removeTag(tag)}
              aria-label={`Remover aplicação ${tag}`}
            >
              <X className="h-3.5 w-3.5" strokeWidth={2} />
            </button>
          </SealNumberTag>
        ))}
        <input
          id={fieldId}
          type="text"
          aria-describedby={inputHint ? `${fieldId}-hint` : undefined}
          className="min-w-32 flex-1 border-0 bg-transparent px-1 py-1 text-sm outline-none"
          value={draft}
          placeholder={tags.length === 0 ? placeholder : ""}
          onChange={(event) => {
            const next = event.target.value;
            if (next.includes(",")) {
              const parts = next.split(",");
              const tail = parts.pop() ?? "";
              for (const part of parts) {
                addTag(part);
              }
              setDraft(tail);
              setInputHint(null);
              return;
            }
            setDraft(next);
            setInputHint(null);
          }}
          onKeyDown={handleKeyDown}
          onBlur={() => {
            if (draft.trim()) {
              commitDraft();
            }
          }}
        />
      </div>
      {inputHint ? (
        <p id={`${fieldId}-hint`} className="mt-1 text-xs text-red-600">
          {inputHint}
        </p>
      ) : null}
    </FormField>
  );
}