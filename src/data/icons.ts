import type { IconName } from "../components/Icon.astro";

/** Phosphor icon per capability, keyed by the English capability title in site.ts. */
export const capabilityIcons: Record<string, IconName> = {
  "Authoritative actions": "Gavel",
  "Replay-resistant sessions": "ClockCounterClockwise",
  "Custom game rules": "ListChecks",
  "Cross-engine runtime": "GameController",
  "User-mode integrity": "Fingerprint",
  "Private local channel": "Plugs",
  "Isolated game registrations": "Folders",
  "Timed protection state": "Timer",
  "Signed version lifecycle": "Signature",
  "Production certification": "Certificate",
};
