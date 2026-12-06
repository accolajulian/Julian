"use client";

import Cal, { getCalApi } from "@calcom/embed-react";
import { useEffect } from "react";

/**
 * Shown right after an inquiry is sent: the visitor picks an open slot on CCOLA's
 * calendar for the intro call, with their name and email already filled in. Only
 * free times from the connected calendar are offered, so there's no back and forth.
 */
export function CallBooking({
  calLink,
  name,
  email,
  notes,
}: {
  calLink: string;
  name: string;
  email: string;
  notes: string;
}) {
  useEffect(() => {
    (async () => {
      const cal = await getCalApi({ namespace: "ccola-call" });
      cal("ui", {
        theme: "light",
        layout: "month_view",
        hideEventTypeDetails: false,
        cssVarsPerTheme: { light: { "cal-brand": "#f50202" }, dark: { "cal-brand": "#f50202" } },
      });
    })();
  }, []);

  return (
    <div className="call-booking">
      <Cal
        namespace="ccola-call"
        calLink={calLink}
        style={{ width: "100%", minHeight: 620, overflow: "auto" }}
        config={{ layout: "month_view", theme: "light", name, email, notes }}
      />
    </div>
  );
}
