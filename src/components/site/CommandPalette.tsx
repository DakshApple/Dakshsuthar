"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CMD_ITEMS } from "@/lib/site";

export type CmdItem = { href: string; icon: string; name: string; sub: string };

/** Quiet ⌘K command palette (no floating corner pills). */
export function CommandPalette({ extra = [] }: { extra?: CmdItem[] }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const items = useMemo(() => [...CMD_ITEMS, ...extra], [extra]);
  const visible = useMemo(() => {
    const s = q.trim().toLowerCase();
    return s ? items.filter((i) => i.name.toLowerCase().includes(s)) : items;
  }, [items, q]);

  const show = useCallback(() => {
    setQ("");
    setSel(0);
    setOpen(true);
    setTimeout(() => inputRef.current?.focus(), 50);
  }, []);

  const go = useCallback(
    (item?: CmdItem) => {
      if (!item) return;
      setOpen(false);
      if (item.href.startsWith("mailto:") || item.href.startsWith("http")) window.location.href = item.href;
      else router.push(item.href);
    },
    [router],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) setOpen(false);
        else show();
        return;
      }
      if (!open) return;
      if (e.key === "Escape") setOpen(false);
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSel((s) => (visible.length ? (s + 1) % visible.length : 0));
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setSel((s) => (visible.length ? (s - 1 + visible.length) % visible.length : 0));
      }
      if (e.key === "Enter") go(visible[sel]);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, visible, sel, go, show]);

  useEffect(() => {
    listRef.current?.querySelector(".cmd__item.on")?.scrollIntoView({ block: "nearest" });
  }, [sel]);

  if (!open) return null;

  return (
    <div className="cmd open" id="cmd" onClick={(e) => e.target === e.currentTarget && setOpen(false)}>
      <div className="cmd__box">
        <input
          ref={inputRef}
          className="cmd__input"
          placeholder="Search or jump to…"
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setSel(0);
          }}
        />
        <div className="cmd__list" ref={listRef}>
          {visible.map((i, idx) => (
            <a
              key={i.href + i.name}
              className={`cmd__item${idx === sel ? " on" : ""}`}
              href={i.href}
              onClick={(e) => {
                e.preventDefault();
                go(i);
              }}
              onMouseEnter={() => setSel(idx)}
            >
              <span className="cmd__icon">{i.icon}</span>
              <span className="cmd__name">{i.name}</span>
              <span className="cmd__sub">{i.sub}</span>
            </a>
          ))}
        </div>
        <div className="cmd__foot">
          <span>
            <kbd>↑</kbd> <kbd>↓</kbd> Navigate
          </span>
          <span>
            <kbd>↵</kbd> Open
          </span>
          <span>
            <kbd>Esc</kbd> Close
          </span>
        </div>
      </div>
    </div>
  );
}
