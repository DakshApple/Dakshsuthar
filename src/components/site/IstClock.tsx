"use client";

import { useEffect, useState } from "react";

function istNow() {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date());
  } catch {
    return "--:--";
  }
}

/** Live HH:MM in IST. Renders "--:--" on the server, fills in on the client. */
export function IstClock({ suffix = "" }: { suffix?: string }) {
  const [t, setT] = useState("--:--");
  useEffect(() => {
    const tick = () => setT(istNow());
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);
  return (
    <>
      {t}
      {suffix}
    </>
  );
}

