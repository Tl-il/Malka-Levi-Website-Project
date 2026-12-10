type AnalyticsEventName =
  | "whatsapp_click"
  | "phone_click"
  | "add_to_quote"
  | "quote_submit"
  | "contact_submit"
  | "catalog_search";

export function trackEvent(
  eventName: AnalyticsEventName,
  params?: Record<string, string | number | boolean>
) {
  if (typeof window === "undefined") return;
  try {
    const w = window as unknown as {
      gtag?: (...args: unknown[]) => void;
      fbq?: (...args: unknown[]) => void;
    };
    if (typeof w.gtag === "function") {
      w.gtag("event", eventName, params || {});
    }
    if (typeof w.fbq === "function") {
      w.fbq("trackCustom", eventName, params || {});
    }
  } catch {
    // Non-blocking analytics
  }
}
