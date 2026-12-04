"use client";

import { useEffect, useId, useRef, useState } from "react";

type Props = {
  id: string;
  labelId: string;
  name: string;
  value: string;
  options: readonly string[];
  placeholder?: string;
  invalid?: boolean;
  describedBy?: string;
  onChange: (value: string) => void;
  onBlur: () => void;
};

/**
 * A dropdown styled to match the site. The browser's built-in <select> menu
 * can't be styled, so this rebuilds it as a button + listbox with full
 * keyboard and screen-reader support.
 */
export function CustomSelect({
  id,
  labelId,
  name,
  value,
  options,
  placeholder = "Select an option",
  invalid,
  describedBy,
  onChange,
  onBlur,
}: Props) {
  const listId = useId();
  const wrapRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const typeahead = useRef({ text: "", at: 0 });

  const optionId = (i: number) => `${listId}-opt-${i}`;

  function openList(index?: number) {
    const selected = options.indexOf(value);
    setActive(index ?? (selected >= 0 ? selected : 0));
    setOpen(true);
  }

  function close(refocus: boolean) {
    setOpen(false);
    if (refocus) buttonRef.current?.focus();
  }

  function choose(i: number) {
    onChange(options[i]);
    close(true);
  }

  // Focus the list when it opens, and keep the active option in view.
  useEffect(() => {
    if (open) listRef.current?.focus();
  }, [open]);
  useEffect(() => {
    if (!open) return;
    document.getElementById(optionId(active))?.scrollIntoView({ block: "nearest" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, active]);

  // Close on a click anywhere else.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  function onButtonKey(e: React.KeyboardEvent) {
    if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
      e.preventDefault();
      const selected = options.indexOf(value);
      if (e.key === "ArrowUp" && selected < 0) openList(options.length - 1);
      else openList();
    }
  }

  function onListKey(e: React.KeyboardEvent) {
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setActive((a) => Math.min(options.length - 1, a + 1));
        break;
      case "ArrowUp":
        e.preventDefault();
        setActive((a) => Math.max(0, a - 1));
        break;
      case "Home":
        e.preventDefault();
        setActive(0);
        break;
      case "End":
        e.preventDefault();
        setActive(options.length - 1);
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        choose(active);
        break;
      case "Escape":
        e.preventDefault();
        close(true);
        break;
      case "Tab":
        setOpen(false);
        break;
      default:
        if (e.key.length === 1 && !e.metaKey && !e.ctrlKey && !e.altKey) {
          const now = Date.now();
          const t = typeahead.current;
          t.text = now - t.at > 700 ? e.key.toLowerCase() : t.text + e.key.toLowerCase();
          t.at = now;
          const match = options.findIndex((o) => o.toLowerCase().startsWith(t.text));
          if (match >= 0) setActive(match);
        }
    }
  }

  // Validate once focus leaves the whole control (button and list).
  function onWrapBlur(e: React.FocusEvent) {
    if (wrapRef.current?.contains(e.relatedTarget as Node)) return;
    setOpen(false);
    onBlur();
  }

  return (
    <div ref={wrapRef} className={`select${open ? " is-open" : ""}`} onBlur={onWrapBlur}>
      <button
        ref={buttonRef}
        type="button"
        id={id}
        name={name}
        className={`select__button${value ? "" : " is-placeholder"}`}
        aria-labelledby={`${labelId} ${id}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        onClick={() => (open ? close(true) : openList())}
        onKeyDown={onButtonKey}
      >
        <span>{value || placeholder}</span>
        <span className="select__chevron" aria-hidden="true" />
      </button>

      {open ? (
        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          tabIndex={-1}
          aria-labelledby={labelId}
          aria-activedescendant={optionId(active)}
          className="select__list"
          onKeyDown={onListKey}
        >
          {options.map((o, i) => (
            <li
              key={o}
              id={optionId(i)}
              role="option"
              aria-selected={o === value}
              className={`select__option${i === active ? " is-active" : ""}${o === value ? " is-selected" : ""}`}
              onMouseEnter={() => setActive(i)}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => choose(i)}
            >
              {o}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
