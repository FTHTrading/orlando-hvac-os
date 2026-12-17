import { describe, expect, it } from "vitest";
import { AI_AGENT_WORKFORCE_BY_LANG } from "@/components/platform/AiAgentWorkforceSection";

const FORBIDDEN_JARGON = [
  "web3",
  "blockchain",
  "crypto",
  "cryptocurrency",
  "nft",
  "token",
  "merkle",
  "wallet",
  "eip-712",
  "eip712",
  "x402",
];

describe("AI Agent Workforce Showcase (EN / ES / PT)", () => {
  it("provides 6 localized autonomous agents with spoken briefings in EN, ES, and PT", () => {
    const langs = ["en", "es", "pt"] as const;

    for (const lang of langs) {
      const pack = AI_AGENT_WORKFORCE_BY_LANG[lang];
      expect(pack.sectionBadge.length).toBeGreaterThan(5);
      expect(pack.sectionTitle.length).toBeGreaterThan(10);
      expect(pack.sectionSubtitle.length).toBeGreaterThan(20);
      expect(pack.allBriefScript.length).toBeGreaterThan(40);
      expect(pack.agents).toHaveLength(6);

      for (const agent of pack.agents) {
        expect(agent.id.length).toBeGreaterThan(2);
        expect(agent.name.length).toBeGreaterThan(3);
        expect(agent.summary.length).toBeGreaterThan(15);
        expect(agent.voiceScript.length).toBeGreaterThan(20);
        expect(agent.cta.length).toBeGreaterThan(2);
        expect(agent.href.startsWith("/")).toBe(true);

        const combined = `${agent.name} ${agent.summary} ${agent.voiceScript}`.toLowerCase();
        for (const forbidden of FORBIDDEN_JARGON) {
          expect(combined).not.toContain(forbidden);
        }
      }
    }
  });

  it("uses distinct localized copy and voice scripts across English, Spanish, and Portuguese", () => {
    const en = AI_AGENT_WORKFORCE_BY_LANG.en;
    const es = AI_AGENT_WORKFORCE_BY_LANG.es;
    const pt = AI_AGENT_WORKFORCE_BY_LANG.pt;

    expect(en.sectionTitle).not.toBe(es.sectionTitle);
    expect(es.sectionTitle).not.toBe(pt.sectionTitle);
    expect(en.sectionTitle).not.toBe(pt.sectionTitle);

    expect(en.allBriefScript).not.toBe(es.allBriefScript);
    expect(es.allBriefScript).not.toBe(pt.allBriefScript);
    expect(en.allBriefScript).not.toBe(pt.allBriefScript);

    for (let i = 0; i < 6; i += 1) {
      expect(en.agents[i].id).toBe(es.agents[i].id);
      expect(es.agents[i].id).toBe(pt.agents[i].id);
      expect(en.agents[i].voiceScript).not.toBe(es.agents[i].voiceScript);
      expect(es.agents[i].voiceScript).not.toBe(pt.agents[i].voiceScript);
    }
  });
});
