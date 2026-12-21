import type { MetadataRoute } from "next";

const BASE = "https://www.spaike.dk";

/**
 * Kun sider der er MENT som offentlige indgange. Branche-field-notes
 * (tegnestue/transport/fertilitet/landmåling) og upublicerede artikler deles
 * bevidst kun som direkte links og skal ikke i sitemap.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${BASE}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${BASE}/trappen`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/ydelser`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/cases/kundeservice-syv-indbakker`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/cases/bestilling-og-reklamation`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/ai-innovationsdag`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/tjek`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/ai-tjek`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/tilskud`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE}/ai-innovationsdag/ideer`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/ai-innovationsdag/guide`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/field-notes/hands-on-copilot-training`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/field-notes/vibe-coding-guide`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/field-notes/anthropic-sales-playbook`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${BASE}/privatlivspolitik`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE}/databehandleraftale`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE}/slutbrugervilkaar`, changeFrequency: "yearly", priority: 0.3 },
  ];
}
