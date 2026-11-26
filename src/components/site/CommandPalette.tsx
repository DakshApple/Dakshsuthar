"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CMD_ITEMS, SITE } from "@/lib/site";
import { IstClock } from "./IstClock";

export type CmdItem = { href: string; icon: string; name: string; sub: string };

/** ⌘K palette + bottom status pill + hint. */
export function CommandPalette({
  extra = [],
  statusLabel = SITE.status.label,
  statusNow = SITE.status.now,
}: {
  extra?: CmdItem[];
  statusLabel?: string;
  statusNow?: string;
}) {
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

  return (
    <>
      <div className="status" onClick={show} role="button" tabIndex={0} aria-label="Open command palette">
        <span className="dot"></span>
        <span>{statusLabel}</span>
        <span className="sep">·</span>
        <span className="mo-hide">
          <span className="k">Now:</span> {statusNow}
        </span>
        <span className="sep mo-hide">·</span>
        <span>
          <IstClock suffix=" IST" />
        </span>
      </div>

      <div className="kbd-hint">
        Try <kbd>⌘</kbd>
        <kbd>K</kbd>
      </div>

      <div className={`cmd${open ? " open" : ""}`} id="cmd" onClick={(e) => e.target === e.currentTarget && setOpen(false)}>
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
                <div className="cmd__icon">{i.icon}</div>
                <div className="cmd__name">{i.name}</div>
                <div className="cmd__sub">{i.sub}</div>
              </a>
            ))}
          </div>
          <div className="cmd__foot">
            <span>
              <kbd>↑</kbd>
              <kbd>↓</kbd> Navigate
            </span>
            <span>
              <kbd>↵</kbd> Go
            </span>
            <span>
              <kbd>esc</kbd> Close
            </span>
          </div>
        </div>
      </div>
    </>
  );
}
