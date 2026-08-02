"use client"

import { motion } from "framer-motion"
import { Building2, Globe2, HardHat } from "lucide-react"
import { fadeInUp, fadeIn, staggerContainer, staggerItem, viewportOnce } from "@/lib/animations"

const INTRO =
  "Discovery Minerals Asia is building a Southeast Asian natural resources platform focused on the acquisition, development and operation of mining assets, critical minerals processing infrastructure, and integrated resource projects across the region."

const PARENT = {
  nameLines: ["Discovery Minerals Asia", "(Singapore)"],
  name: "Discovery Minerals Asia (Singapore)",
}

// Single source of truth for both the desktop diagram and the mobile card flow.
// `nameLines` / `captionLines` carry the hand-placed line breaks the SVG needs;
// the card flow joins them back into sentences.
const ENTITIES = [
  {
    id: "msv",
    nameLines: ["Mining Services Vietnam", "(MSV)"],
    ownership: "91%",
    captionLines: [],
    status: null,
    servicedByMsv: false,
    note: "Provides mining services to the group companies and to third parties.",
  },
  {
    id: "vietnam",
    nameLines: ["Vietnam"],
    ownership: "100%",
    captionLines: ["Company structure to own", "equity in projects in Vietnam"],
    status: "To be established",
    servicedByMsv: true,
    note: null,
  },
  {
    id: "laos",
    nameLines: ["Laos"],
    ownership: "100%",
    captionLines: ["Company structure to own", "equity in projects in Laos"],
    status: "In the process of establishing",
    servicedByMsv: true,
    note: null,
  },
  {
    id: "cambodia",
    nameLines: ["Cambodia"],
    ownership: "100%",
    captionLines: ["Company structure to own", "equity in projects in Cambodia"],
    status: "In the process of establishing",
    servicedByMsv: true,
    note: null,
  },
] as const

const THIRD_PARTIES = [
  { id: "tp-vietnam", nameLines: ["Third Parties", "(Vietnam)"] },
  { id: "tp-region", nameLines: ["Third Parties", "(Laos, Cambodia,", "other)"] },
] as const

const SERVICE_LABEL = "Provides Mining Services"

// Plain-language reading of the chart — one card per structural idea.
const PILLARS = [
  {
    icon: Building2,
    title: "Singapore Holding Company",
    description:
      "Discovery Minerals Asia is the group parent, incorporated in Singapore, holding the equity in each operating and investment entity.",
  },
  {
    icon: Globe2,
    title: "Country Investment Companies",
    description:
      "Wholly owned companies in Vietnam, Laos and Cambodia are the structures through which the group holds equity in projects in each country.",
  },
  {
    icon: HardHat,
    title: "Integrated Mining Services",
    description:
      "Mining Services Vietnam (MSV), 91% owned, provides mining services to the group’s investment companies and to third parties across the region.",
  },
] as const

// Entity register — every row is stated on, or directly read from, the group chart.
const REGISTER = [
  {
    entity: "Discovery Minerals Asia",
    jurisdiction: "Singapore",
    ownership: "Parent",
    role: "Group holding company",
    status: null,
  },
  {
    entity: "Mining Services Vietnam (MSV)",
    jurisdiction: "Vietnam",
    ownership: "91%",
    role: "Mining services provider",
    status: null,
  },
  {
    entity: "Investment Company — Vietnam",
    jurisdiction: "Vietnam",
    ownership: "100%",
    role: "Owns equity in projects in Vietnam",
    status: "To be established",
  },
  {
    entity: "Investment Company — Laos",
    jurisdiction: "Laos",
    ownership: "100%",
    role: "Owns equity in projects in Laos",
    status: "In the process of establishing",
  },
  {
    entity: "Investment Company — Cambodia",
    jurisdiction: "Cambodia",
    ownership: "100%",
    role: "Owns equity in projects in Cambodia",
    status: "In the process of establishing",
  },
] as const

const REGISTER_FOOTNOTE =
  "Third parties in Vietnam, Laos, Cambodia and elsewhere are clients of MSV’s mining services, not entities within the group."

const TOPO_TEXTURE = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Ccircle cx='120' cy='120' r='30' fill='none' stroke='%232C5F73' stroke-width='0.5'/%3E%3Ccircle cx='120' cy='120' r='55' fill='none' stroke='%232C5F73' stroke-width='0.4'/%3E%3Ccircle cx='120' cy='120' r='80' fill='none' stroke='%232C5F73' stroke-width='0.3'/%3E%3Ccircle cx='120' cy='120' r='110' fill='none' stroke='%232C5F73' stroke-width='0.2'/%3E%3C/svg%3E")`

/* Brand palette — mirrors the tokens in app/globals.css */
const C = {
  teal: "#2C5F73",
  tealLight: "#5B9BAD",
  gold: "#C49A2A",
  green: "#2D7D6A",
  slate: "#8A9BA1",
  dark: "#1E3A4F",
  alert: "#B03A2E",
}

function SectionHeader({
  kicker,
  title,
}: {
  kicker: string
  title: string
}) {
  return (
    <motion.div
      className="text-center"
      initial="initial"
      whileInView="animate"
      viewport={viewportOnce}
    >
      <motion.p
        className="mb-3 text-xs font-medium uppercase tracking-[2px] text-dma-slate"
        {...fadeInUp}
      >
        {kicker}
      </motion.p>

      <motion.h2
        className="text-3xl font-bold uppercase tracking-[1px] text-dma-teal md:text-4xl"
        {...fadeInUp}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        {title}
      </motion.h2>

      <motion.div
        className="mx-auto mt-4 h-0.5 w-16 bg-dma-gold"
        {...fadeInUp}
        transition={{ duration: 0.6, delay: 0.2 }}
      />
    </motion.div>
  )
}

function StructureDiagram() {
  const [msv, vietnam, laos, cambodia] = ENTITIES
  const [tpVietnam, tpRegion] = THIRD_PARTIES

  return (
    <svg
      viewBox="0 0 1200 620"
      preserveAspectRatio="xMidYMid meet"
      className="h-auto w-full"
      role="img"
      aria-label="Corporate structure of Discovery Minerals Asia"
    >
      <title>Discovery Minerals Asia corporate structure</title>
      <desc>
        Discovery Minerals Asia (Singapore) owns 91% of Mining Services Vietnam
        (MSV) and 100% of investment companies in Vietnam, Laos and Cambodia.
        MSV provides mining services to those companies and to third parties in
        Vietnam, Laos, Cambodia and elsewhere.
      </desc>

      <defs>
        <marker
          id="cs-arrow-solid"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M0,1 L8,5 L0,9 z" fill={C.dark} fillOpacity="0.55" />
        </marker>
        <marker
          id="cs-arrow-dashed"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M0,1 L8,5 L0,9 z" fill={C.tealLight} />
        </marker>
      </defs>

      {/* ── Ownership connectors: parent → MSV, Vietnam, Laos, Cambodia ── */}
      <g
        stroke={C.dark}
        strokeOpacity="0.55"
        strokeWidth="1.6"
        fill="none"
        strokeLinecap="square"
      >
        <path d="M700,120 V170" />
        <path d="M175,170 H850" />
        <path d="M175,170 V292" markerEnd="url(#cs-arrow-solid)" />
        <path d="M390,170 V384" markerEnd="url(#cs-arrow-solid)" />
        <path d="M620,170 V384" markerEnd="url(#cs-arrow-solid)" />
        <path d="M850,170 V384" markerEnd="url(#cs-arrow-solid)" />
      </g>

      <g fontSize="12.5" fontWeight="600" fill={C.dark} fillOpacity="0.75">
        <text x="188" y="200">{msv.ownership}</text>
        <text x="403" y="200">{vietnam.ownership}</text>
        <text x="633" y="200">{laos.ownership}</text>
        <text x="863" y="200">{cambodia.ownership}</text>
      </g>

      {/* ── Mining services connectors (dashed) ── */}
      <g
        stroke={C.tealLight}
        strokeWidth="1.5"
        strokeDasharray="6 5"
        fill="none"
      >
        <path d="M270,352 H1080" />
        <path d="M350,352 V384" markerEnd="url(#cs-arrow-dashed)" />
        <path d="M580,352 V384" markerEnd="url(#cs-arrow-dashed)" />
        <path d="M810,352 V384" markerEnd="url(#cs-arrow-dashed)" />
        <path d="M1080,352 V372" markerEnd="url(#cs-arrow-dashed)" />
        <path d="M175,364 V508" markerEnd="url(#cs-arrow-dashed)" />
      </g>

      <g fontSize="11" fontWeight="700" fill={C.dark} fillOpacity="0.8">
        <text x="284" y="330">Provides Mining</text>
        <text x="284" y="344">Services</text>
        <text x="196" y="432">Provides Mining</text>
        <text x="196" y="446">Services</text>
      </g>

      {/* ── Parent ── */}
      <rect x="590" y="40" width="220" height="80" rx="6" fill={C.teal} />
      <g textAnchor="middle" fill="#FFFFFF">
        <text x="700" y="74" fontSize="15" fontWeight="700">
          {PARENT.nameLines[0]}
        </text>
        <text x="700" y="96" fontSize="13" fillOpacity="0.85">
          {PARENT.nameLines[1]}
        </text>
      </g>

      {/* ── MSV ── */}
      <rect x="80" y="300" width="190" height="64" rx="6" fill={C.gold} />
      <g textAnchor="middle" fill="#FFFFFF">
        <text x="175" y="326" fontSize="13" fontWeight="700">
          {msv.nameLines[0]}
        </text>
        <text x="175" y="346" fontSize="12.5" fillOpacity="0.9">
          {msv.nameLines[1]}
        </text>
      </g>

      {/* ── Investment companies ── */}
      <rect
        x="300"
        y="392"
        width="180"
        height="56"
        rx="6"
        fill={C.gold}
        fillOpacity="0.22"
        stroke={C.gold}
        strokeOpacity="0.5"
      />
      <text
        x="390"
        y="426"
        textAnchor="middle"
        fontSize="15"
        fontWeight="700"
        fill={C.dark}
      >
        {vietnam.nameLines[0]}
      </text>

      <rect x="530" y="392" width="180" height="56" rx="6" fill={C.green} />
      <text
        x="620"
        y="426"
        textAnchor="middle"
        fontSize="15"
        fontWeight="700"
        fill="#FFFFFF"
      >
        {laos.nameLines[0]}
      </text>

      <rect x="760" y="392" width="180" height="56" rx="6" fill={C.tealLight} />
      <text
        x="850"
        y="426"
        textAnchor="middle"
        fontSize="15"
        fontWeight="700"
        fill="#FFFFFF"
      >
        {cambodia.nameLines[0]}
      </text>

      {/* ── Investment company captions ── */}
      <g textAnchor="middle">
        {[
          { cx: 390, entity: vietnam },
          { cx: 620, entity: laos },
          { cx: 850, entity: cambodia },
        ].map(({ cx, entity }) => (
          <g key={entity.id}>
            <text x={cx} y="478" fontSize="12.5" fontWeight="700" fill={C.dark}>
              Investment Company
            </text>
            {entity.captionLines.map((line, i) => (
              <text
                key={line}
                x={cx}
                y={498 + i * 16}
                fontSize="11.5"
                fill={C.dark}
                fillOpacity="0.75"
              >
                {line}
              </text>
            ))}
            <text
              x={cx}
              y="548"
              fontSize="11.5"
              fontWeight="700"
              fill={C.alert}
            >
              ({entity.status})
            </text>
          </g>
        ))}
      </g>

      {/* ── Third parties ── */}
      <rect x="80" y="516" width="190" height="64" rx="6" fill={C.slate} />
      <g textAnchor="middle" fill="#FFFFFF">
        <text x="175" y="542" fontSize="13" fontWeight="700">
          {tpVietnam.nameLines[0]}
        </text>
        <text x="175" y="562" fontSize="12.5" fillOpacity="0.9">
          {tpVietnam.nameLines[1]}
        </text>
      </g>

      <rect x="985" y="380" width="190" height="80" rx="6" fill={C.slate} />
      <g textAnchor="middle" fill="#FFFFFF">
        <text x="1080" y="408" fontSize="13" fontWeight="700">
          {tpRegion.nameLines[0]}
        </text>
        <text x="1080" y="427" fontSize="12" fillOpacity="0.9">
          {tpRegion.nameLines[1]}
        </text>
        <text x="1080" y="444" fontSize="12" fillOpacity="0.9">
          {tpRegion.nameLines[2]}
        </text>
      </g>
    </svg>
  )
}

function Connector() {
  return (
    <div className="flex h-8 justify-center" aria-hidden="true">
      <div className="w-px bg-dma-teal/30" />
    </div>
  )
}

function StructureCards() {
  const accents: Record<string, string> = {
    msv: "bg-dma-gold",
    vietnam: "bg-dma-gold/40",
    laos: "bg-dma-green",
    cambodia: "bg-dma-teal-light",
  }

  return (
    <motion.div
      variants={staggerContainer}
      initial="initial"
      whileInView="animate"
      viewport={viewportOnce}
    >
      {/* Parent */}
      <motion.div
        variants={staggerItem}
        className="rounded-lg bg-dma-teal px-5 py-4 text-center shadow-[0_2px_8px_rgba(30,58,79,0.12)]"
      >
        <p className="text-base font-bold text-white">
          {PARENT.nameLines[0]}
        </p>
        <p className="text-sm text-white/85">{PARENT.nameLines[1]}</p>
      </motion.div>

      <Connector />

      <div className="space-y-4">
        {ENTITIES.map((entity) => (
          <motion.div
            key={entity.id}
            variants={staggerItem}
            className="flex overflow-hidden rounded-lg border border-dma-sky bg-white shadow-[0_2px_8px_rgba(30,58,79,0.06)]"
          >
            <div className={`w-1.5 flex-shrink-0 ${accents[entity.id]}`} />

            <div className="min-w-0 flex-1 p-4 sm:p-5">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-base font-semibold text-dma-dark">
                  {entity.nameLines.join(" ")}
                </h3>
                <span className="flex-shrink-0 rounded-md bg-dma-teal/10 px-2 py-0.5 text-xs font-bold text-dma-teal">
                  {entity.ownership}
                </span>
              </div>

              {entity.captionLines.length > 0 && (
                <p className="mt-2 text-sm leading-relaxed text-dma-dark/80">
                  <span className="font-semibold text-dma-dark">
                    Investment Company
                  </span>{" "}
                  — {entity.captionLines.join(" ")}
                </p>
              )}

              {entity.note && (
                <p className="mt-2 text-sm leading-relaxed text-dma-dark/80">
                  {entity.note}
                </p>
              )}

              <div className="mt-3 flex flex-wrap gap-2">
                {entity.status && (
                  <span className="rounded-full bg-dma-alert/10 px-2.5 py-1 text-xs font-semibold text-dma-alert">
                    {entity.status}
                  </span>
                )}
                {entity.servicedByMsv && (
                  <span className="rounded-full border border-dashed border-dma-teal-light px-2.5 py-1 text-xs font-medium text-dma-teal">
                    {SERVICE_LABEL} — MSV
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        ))}

        {THIRD_PARTIES.map((tp) => (
          <motion.div
            key={tp.id}
            variants={staggerItem}
            className="flex overflow-hidden rounded-lg border border-dma-slate/30 bg-dma-slate/5"
          >
            <div className="w-1.5 flex-shrink-0 bg-dma-slate" />
            <div className="min-w-0 flex-1 p-4 sm:p-5">
              <h3 className="text-base font-semibold text-dma-dark">
                {tp.nameLines.join(" ")}
              </h3>
              <div className="mt-3">
                <span className="rounded-full border border-dashed border-dma-teal-light px-2.5 py-1 text-xs font-medium text-dma-teal">
                  {SERVICE_LABEL} — MSV
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

function EntityRegister() {
  return (
    <motion.div
      className="overflow-hidden rounded-lg border border-dma-sky bg-white shadow-[0_2px_8px_rgba(30,58,79,0.06)]"
      {...fadeInUp}
      initial="initial"
      whileInView="animate"
      viewport={viewportOnce}
    >
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="bg-dma-teal/5">
            {["Entity", "Jurisdiction", "Group ownership", "Role", "Status"].map(
              (heading) => (
                <th
                  key={heading}
                  scope="col"
                  className="px-6 py-4 text-xs font-semibold uppercase tracking-[1px] text-dma-teal"
                >
                  {heading}
                </th>
              )
            )}
          </tr>
        </thead>
        <tbody>
          {REGISTER.map((row) => (
            <tr
              key={row.entity}
              className="border-t border-dma-sky/50 align-top"
            >
              <th
                scope="row"
                className="px-6 py-4 text-sm font-semibold text-dma-dark"
              >
                {row.entity}
              </th>
              <td className="px-6 py-4 text-sm text-dma-dark/80">
                {row.jurisdiction}
              </td>
              <td className="px-6 py-4 text-sm font-semibold text-dma-teal">
                {row.ownership}
              </td>
              <td className="px-6 py-4 text-sm text-dma-dark/80">{row.role}</td>
              <td className="px-6 py-4 text-sm">
                {row.status ? (
                  <span className="inline-block rounded-full bg-dma-alert/10 px-2.5 py-1 text-xs font-semibold text-dma-alert">
                    {row.status}
                  </span>
                ) : (
                  <span className="text-dma-slate">—</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </motion.div>
  )
}

function Legend() {
  return (
    <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs text-dma-dark/70 md:mt-10 md:text-sm">
      <span className="flex items-center gap-2">
        <svg width="34" height="8" aria-hidden="true">
          <line
            x1="0"
            y1="4"
            x2="34"
            y2="4"
            stroke={C.dark}
            strokeOpacity="0.55"
            strokeWidth="1.6"
          />
        </svg>
        Ownership
      </span>
      <span className="flex items-center gap-2">
        <svg width="34" height="8" aria-hidden="true">
          <line
            x1="0"
            y1="4"
            x2="34"
            y2="4"
            stroke={C.tealLight}
            strokeWidth="1.6"
            strokeDasharray="6 5"
          />
        </svg>
        {SERVICE_LABEL}
      </span>
    </div>
  )
}

export default function CorporateStructure() {
  return (
    <>
      {/* Page header — compact dark teal banner */}
      <section className="relative overflow-hidden bg-dma-teal py-10 md:py-14">
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.025]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Ccircle cx='120' cy='120' r='30' fill='none' stroke='white' stroke-width='0.5'/%3E%3Ccircle cx='120' cy='120' r='55' fill='none' stroke='white' stroke-width='0.4'/%3E%3Ccircle cx='120' cy='120' r='80' fill='none' stroke='white' stroke-width='0.3'/%3E%3Ccircle cx='120' cy='120' r='110' fill='none' stroke='white' stroke-width='0.2'/%3E%3C/svg%3E")`,
            backgroundSize: "240px 240px",
          }}
        />
        <div className="container-custom relative text-center">
          <motion.p
            className="mb-2 text-xs font-medium uppercase tracking-[2px] text-white/60"
            {...fadeInUp}
            initial="initial"
            animate="animate"
          >
            Our Structure
          </motion.p>
          <motion.h1
            className="text-3xl font-bold uppercase tracking-[1px] text-white md:text-4xl"
            {...fadeInUp}
            initial="initial"
            animate="animate"
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Corporate Structure
          </motion.h1>
          <motion.div
            className="mx-auto mt-3 h-0.5 w-16 bg-dma-gold"
            {...fadeIn}
            initial="initial"
            animate="animate"
            transition={{ duration: 0.6, delay: 0.2 }}
          />
        </div>
      </section>

      {/* Platform overview */}
      <section className="relative bg-white py-20 md:py-28">
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.012]"
          style={{
            backgroundImage: TOPO_TEXTURE,
            backgroundSize: "240px 240px",
          }}
        />

        <div className="container-custom relative">
          <SectionHeader
            kicker="Platform Overview"
            title="A Southeast Asian Platform"
          />

          <motion.p
            className="mx-auto mt-8 max-w-3xl text-center text-base leading-relaxed text-dma-dark md:text-lg md:leading-[1.6]"
            {...fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={viewportOnce}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {INTRO}
          </motion.p>
        </div>
      </section>

      {/* Structure at a glance */}
      <section className="bg-dma-ice py-20 md:py-28">
        <div className="container-custom">
          <SectionHeader
            kicker="How It Fits Together"
            title="Structure at a Glance"
          />

          <motion.div
            className="mt-10 grid gap-4 sm:mt-14 sm:gap-6 md:grid-cols-3"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={viewportOnce}
          >
            {PILLARS.map((pillar) => (
              <motion.div
                key={pillar.title}
                variants={staggerItem}
                className="rounded-lg border border-dma-sky bg-white p-5 shadow-[0_2px_8px_rgba(30,58,79,0.06)] transition-all duration-200 sm:p-8 md:hover:-translate-y-0.5 md:hover:border-dma-gold md:hover:shadow-[0_8px_24px_rgba(30,58,79,0.12)]"
              >
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-dma-gold/10">
                  <pillar.icon
                    className="h-6 w-6 text-dma-gold"
                    strokeWidth={1.5}
                  />
                </div>

                <h3 className="text-xl font-semibold text-dma-dark">
                  {pillar.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-dma-dark/80">
                  {pillar.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Group chart */}
      <section className="relative overflow-hidden bg-white py-20 md:py-28">
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.012]"
          style={{
            backgroundImage: TOPO_TEXTURE,
            backgroundSize: "240px 240px",
          }}
        />

        <div className="container-custom relative">
          <SectionHeader
            kicker="Ownership & Services"
            title="Group Structure"
          />

          <motion.div
            className="mt-10 sm:mt-14"
            {...fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={viewportOnce}
          >
            <div className="hidden lg:block">
              <StructureDiagram />
            </div>
            <div className="lg:hidden">
              <StructureCards />
            </div>
          </motion.div>

          <Legend />
        </div>
      </section>

      {/* Entity register — the diagram's card flow already carries this on smaller screens */}
      <section className="hidden bg-dma-ice py-20 md:py-28 lg:block">
        <div className="container-custom">
          <SectionHeader kicker="Group Companies" title="Entity Register" />

          <div className="mt-10 sm:mt-14">
            <EntityRegister />

            <motion.p
              className="mt-6 text-center text-sm text-dma-dark/70"
              {...fadeInUp}
              initial="initial"
              whileInView="animate"
              viewport={viewportOnce}
            >
              {REGISTER_FOOTNOTE}
            </motion.p>
          </div>
        </div>
      </section>
    </>
  )
}
