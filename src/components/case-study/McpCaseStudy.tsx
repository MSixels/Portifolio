"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useI18n } from "@/i18n/I18nProvider";
import { Reveal } from "@/components/Reveal";
import { Footer } from "@/components/sections/Footer";
import { CaseNav, MetaItem, Section, SubHead } from "./EscutaCaseStudy";
import { McpDiagram } from "./McpDiagram";

/* Local prototype on a private repository: this page shows no source code,
 * and every figure in NUMBERS comes from the recorded test runs. */
const ARCH = [
  { badge: "MCP", key: "mcp.arch.mcp" },
  { badge: "RLS", key: "mcp.arch.rls" },
  { badge: "VEC", key: "mcp.arch.vec" },
  { badge: "BGE", key: "mcp.arch.bge" },
] as const;

const CAN_SEE = ["mcp.sees.yes.1", "mcp.sees.yes.2", "mcp.sees.yes.3"] as const;
const CANNOT_SEE = ["mcp.sees.no.1", "mcp.sees.no.2", "mcp.sees.no.3", "mcp.sees.no.4", "mcp.sees.no.5"] as const;

/* Invented for the page, in the shape the server returns: initials and times. */
const DEMO_DAY = [
  { time: "09:00", who: "A. F.", key: "mcp.demo.session" },
  { time: "11:00", who: "J. R.", key: "mcp.demo.session" },
  { time: "14:00–15:00", who: null, key: "mcp.demo.block" },
] as const;

const LOCKS = ["mcp.lock.1", "mcp.lock.2", "mcp.lock.3"] as const;

const NUMBERS = [
  { value: "17/18", labelKey: "mcp.tests.n1" },
  { value: "18/18", labelKey: "mcp.tests.n2" },
  { value: "0", labelKey: "mcp.tests.n3" },
  { value: "36 ms", labelKey: "mcp.tests.n4" },
] as const;

const TESTS = ["mcp.tests.1", "mcp.tests.2", "mcp.tests.3", "mcp.tests.4"] as const;
const LIMITS = ["mcp.limits.1", "mcp.limits.2", "mcp.limits.3", "mcp.limits.4"] as const;

const LEAD = "max-w-[70ch] text-[clamp(15px,1.4vw,19px)] font-light leading-[1.65] text-muted";
const HEAD = "font-display text-[clamp(30px,4vw,52px)] font-normal leading-[1.1] text-white";

export function McpCaseStudy() {
  const { t } = useI18n();

  // One URL serves the three languages, so the static metadata is Portuguese;
  // keep the tab title and the description in step with the switcher.
  useEffect(() => {
    document.title = t("mcp.seo.title");
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", t("mcp.seo.description"));
  }, [t]);

  return (
    <div className="relative z-[2]">
      <CaseNav />
      <main className="mx-auto max-w-[1100px] px-[clamp(24px,5vw,72px)]">
        <Header />

        <Section number="01" labelKey="mcp.sec.what">
          <h2 className={`max-w-[22ch] ${HEAD}`}>{t("mcp.problem.head")}</h2>
          <Demo />
          <div className="mt-[34px] grid max-w-[900px] grid-cols-1 gap-[22px] md:grid-cols-2">
            {["mcp.problem.p1", "mcp.problem.p2"].map((key) => (
              <p key={key} className="text-[clamp(15px,1.3vw,17px)] font-light leading-[1.7] text-muted">
                {t(key)}
              </p>
            ))}
          </div>
        </Section>

        <Section number="02" labelKey="mcp.sec.sees">
          <p className={LEAD}>{t("mcp.sees.intro")}</p>
          <div className="mt-[34px] grid grid-cols-1 gap-[18px] md:grid-cols-2">
            <SeesList titleKey="mcp.sees.no" items={CANNOT_SEE} />
            <SeesList titleKey="mcp.sees.yes" items={CAN_SEE} allowed />
          </div>
        </Section>

        <Section number="03" labelKey="mcp.sec.lock">
          <h2 className={`max-w-[22ch] ${HEAD}`}>{t("mcp.lock.head")}</h2>
          <p className={`mt-[16px] ${LEAD}`}>{t("mcp.lock.intro")}</p>
          <div className="mt-[34px] grid grid-cols-1 gap-[18px] lg:grid-cols-3">
            {LOCKS.map((key) => (
              <InfoCard key={key} itemKey={key} />
            ))}
          </div>
        </Section>

        <Section number="04" labelKey="mcp.sec.tests">
          <p className={LEAD}>{t("mcp.tests.intro")}</p>
          <dl className="mt-[34px] grid grid-cols-2 gap-[14px] lg:grid-cols-4">
            {NUMBERS.map((n) => (
              <div
                key={n.labelKey}
                className="flex flex-col-reverse justify-end rounded-[18px] border border-[rgba(90,140,255,0.28)] bg-[rgba(90,140,255,0.05)] p-[clamp(16px,2vw,26px)]"
              >
                <dt className="mt-[8px] text-[13.5px] font-light leading-[1.5] text-muted">
                  {t(n.labelKey)}
                </dt>
                <dd className="m-0 font-display text-[clamp(32px,4vw,48px)] leading-none text-white">
                  {n.value}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-[16px] max-w-[78ch] text-[14px] font-light leading-[1.65] text-muted">
            {t("mcp.tests.note")}
          </p>
          <div className="mt-[clamp(38px,5vw,60px)]">
            <SubHead title={t("mcp.tests.also")} />
            <div className="grid grid-cols-1 gap-[18px] md:grid-cols-2">
              {TESTS.map((key) => (
                <InfoCard key={key} itemKey={key} />
              ))}
            </div>
          </div>
        </Section>

        <Section number="05" labelKey="mcp.sec.limits">
          <p className={LEAD}>{t("mcp.limits.intro")}</p>
          <div className="mt-[34px] grid grid-cols-1 gap-[18px] md:grid-cols-2">
            {LIMITS.map((key) => (
              <InfoCard key={key} itemKey={key} />
            ))}
          </div>
        </Section>

        <Section number="06" labelKey="case.sec.arch">
          <p className={LEAD}>{t("mcp.arch.intro")}</p>
          <div className="mt-[34px] grid grid-cols-1 gap-[18px] md:grid-cols-2">
            {ARCH.map((a) => (
              <InfoCard key={a.key} itemKey={a.key} badge={a.badge} />
            ))}
          </div>
          <figure className="m-0 mt-[clamp(38px,5vw,60px)]">
            <SubHead title={t("mcp.diagram.title")} />
            <div
              className="overflow-x-auto rounded-[18px] border border-white/10 bg-[rgba(4,6,10,0.5)] p-[clamp(16px,2.4vw,28px)]"
              tabIndex={0}
              role="group"
              aria-label={t("mcp.diagram.title")}
            >
              <McpDiagram
                title={t("mcp.diagram.title")}
                labels={{
                  client: t("mcp.diagram.role.client"),
                  server: t("mcp.diagram.role.server"),
                  db: t("mcp.diagram.role.db"),
                  model: t("mcp.diagram.role.model"),
                  dbHost: t("mcp.diagram.host.db"),
                }}
              />
            </div>
            <figcaption className="mt-[14px] max-w-[70ch] text-[14px] font-light leading-[1.65] text-muted">
              {t("mcp.diagram.caption")}
            </figcaption>
          </figure>
          <p className="mt-[30px] text-[14px] font-light leading-[1.65] text-muted">{t("mcp.code")}</p>
          <Link
            href="/projetos/escuta"
            className="mt-[18px] inline-flex items-center justify-center rounded-[12px] border border-white/[0.16] px-[22px] py-[13px] text-[14px] font-medium text-ink no-underline transition-[border-color,background] duration-[220ms] hover:border-[rgba(90,140,255,0.55)] hover:bg-[rgba(90,140,255,0.05)]"
          >
            {t("faq.a5.link")}
          </Link>
        </Section>
      </main>
      <Footer />
    </div>
  );
}

function Header() {
  const { t } = useI18n();
  return (
    <header className="pb-[clamp(48px,8vh,88px)] pt-[clamp(120px,18vh,190px)]">
      <Reveal>
        <span className="inline-flex w-fit items-center gap-[7px] rounded-full border border-white/20 bg-white/[0.03] px-[12px] py-[6px] font-mono text-[10.5px] uppercase tracking-[1.5px] text-muted">
          <span className="h-[6px] w-[6px] rounded-full bg-muted" />
          {t("mcp.badge")}
        </span>
        <h1 className="mt-[22px] max-w-[16ch] font-display text-[clamp(42px,7vw,88px)] font-normal leading-[1.02] text-white">
          {t("mcp.title")}
        </h1>
        <p className="mt-[24px] max-w-[62ch] text-[clamp(15px,1.4vw,19px)] font-light leading-[1.65] text-muted">
          {t("mcp.lead")}
        </p>
        <p className="mt-[24px] max-w-[72ch] rounded-[12px] border border-[rgba(90,140,255,0.28)] bg-[rgba(90,140,255,0.05)] p-[16px] text-[14.5px] font-light leading-[1.6] text-ink">
          {t("mcp.notice")}
        </p>
        <dl className="mt-[36px] grid max-w-[820px] grid-cols-1 gap-[18px] sm:grid-cols-3">
          <MetaItem labelKey="mcp.meta.typeLabel" valueKey="mcp.meta.type" />
          <MetaItem labelKey="case.meta.timeline" valueKey="mcp.meta.timeline" />
          <MetaItem labelKey="case.meta.stack" valueKey="mcp.meta.stack" />
        </dl>
        <p className="mt-[28px] max-w-[72ch] text-[14.5px] font-light leading-[1.65] text-muted">
          {t("mcp.authorship")}
        </p>
      </Reveal>
    </header>
  );
}

/** Made-up exchange showing what the AI gets back; always labelled as fictional. */
function Demo() {
  const { t } = useI18n();
  const label = "font-mono text-[11px] uppercase tracking-[2px] text-muted";
  return (
    <figure className="m-0 mt-[34px] max-w-[720px]">
      <div className="rounded-[18px] border border-[rgba(90,140,255,0.28)] bg-[rgba(4,6,10,0.5)] p-[clamp(20px,2.4vw,32px)]">
        <p className="mb-[20px] w-fit rounded-full border border-white/20 px-[12px] py-[6px] font-mono text-[11px] uppercase tracking-[1.5px] text-ink">
          {t("mcp.demo.tag")}
        </p>
        <p className={label}>{t("mcp.demo.you")}</p>
        <p className="mt-[6px] font-display text-[clamp(22px,2.4vw,30px)] leading-[1.2] text-white">
          {t("mcp.demo.q")}
        </p>
        <p className={`mt-[22px] ${label}`}>{t("mcp.demo.ai")}</p>
        <p className="mt-[6px] text-[15px] leading-[1.6] text-ink">{t("mcp.demo.a")}</p>
        <ul className="m-0 mt-[12px] list-none p-0">
          {DEMO_DAY.map((row) => (
            <li
              key={row.time}
              className="flex flex-wrap gap-x-[16px] gap-y-[2px] border-t border-white/10 py-[10px] text-[14.5px] text-ink"
            >
              <span className="w-[100px] font-mono text-[13.5px] text-accent">{row.time}</span>
              {row.who ? <span>{row.who}</span> : null}
              <span className="text-muted">{t(row.key)}</span>
            </li>
          ))}
        </ul>
      </div>
      <figcaption className="mt-[14px] text-[14px] font-light leading-[1.65] text-muted">
        {t("mcp.demo.note")}
      </figcaption>
    </figure>
  );
}

/** Card with optional badge; text comes from `${itemKey}.t` (title) and `.d` (body). */
function InfoCard({ itemKey, badge }: { itemKey: string; badge?: string }) {
  const { t } = useI18n();
  return (
    <article className="rounded-[18px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.035),rgba(255,255,255,0.01))] p-[clamp(22px,2.4vw,32px)]">
      {badge ? (
        <span className="mb-[18px] inline-grid h-[42px] min-w-[42px] place-items-center rounded-[11px] border border-[rgba(90,140,255,0.4)] bg-[rgba(90,140,255,0.08)] px-[10px] font-mono text-[13px] font-semibold tracking-[1px] text-accent shadow-[0_0_18px_rgba(90,140,255,0.15)]">
          {badge}
        </span>
      ) : null}
      <h3 className="font-display text-[clamp(21px,2vw,27px)] font-normal leading-[1.15] text-white">
        {t(`${itemKey}.t`)}
      </h3>
      <p className="mt-[10px] text-[14.5px] font-light leading-[1.65] text-muted">{t(`${itemKey}.d`)}</p>
    </article>
  );
}

function SeesList({
  titleKey,
  items,
  allowed = false,
}: {
  titleKey: string;
  items: readonly string[];
  allowed?: boolean;
}) {
  const { t } = useI18n();
  return (
    <div
      className={`rounded-[18px] border p-[clamp(22px,2.4vw,32px)] ${
        allowed
          ? "border-[rgba(90,140,255,0.28)] bg-[rgba(90,140,255,0.05)]"
          : "border-white/10 bg-white/[0.02]"
      }`}
    >
      <h3
        className={`font-mono text-[11px] uppercase tracking-[2px] ${
          allowed ? "text-accent" : "text-muted-2"
        }`}
      >
        {t(titleKey)}
      </h3>
      <ul className="m-0 mt-[14px] flex list-none flex-col gap-[12px] p-0">
        {items.map((key) => (
          <li key={key} className="flex gap-[12px] text-[14.5px] font-light leading-[1.6] text-ink">
            <span aria-hidden className={allowed ? "text-accent" : "text-muted-2"}>
              {allowed ? "✓" : "✕"}
            </span>
            {t(key)}
          </li>
        ))}
      </ul>
    </div>
  );
}
