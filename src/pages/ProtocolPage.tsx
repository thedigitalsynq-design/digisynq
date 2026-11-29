import React, { useState } from 'react';
import { ShieldCheck, Ban, CheckCircle2, Shield } from 'lucide-react';
import { PageHeader } from '../components/PageShell';
import { FlowchartDiagram } from '../components/FlowchartDiagram';
import {
  ABCDEF_CONTINGENCY_SCENARIOS,
  CAPABILITY_AREAS,
  CAPABILITY_CYCLE,
  MANDATE_AGREEMENT_CLAUSES,
  MANDATE_PILLARS,
  RELEASE_PARTNER_CYCLE,
  SOFT_TRUST_CHARTER,
  UNIFIED_LOOP_STAGES,
} from '../data/strategyData';

export const ProtocolPage: React.FC = () => {
  const [selectedStageIdx, setSelectedStageIdx] = useState(0);
  const [selectedPartnerStepIdx, setSelectedPartnerStepIdx] = useState(0);
  const [selectedAbcdefIdx, setSelectedAbcdefIdx] = useState(0);
  const [activeLayerCode, setActiveLayerCode] = useState<'A' | 'B' | 'C' | 'D' | 'E' | 'F'>('A');
  const [activePillarStep, setActivePillarStep] = useState('04');
  const [gateChecks, setGateChecks] = useState<Record<string, boolean>>({
    consent: true,
    privacy: true,
    funder: true,
    harm: true,
    exit: true,
  });

  const activeStage = UNIFIED_LOOP_STAGES[selectedStageIdx];
  const activePartnerStep = RELEASE_PARTNER_CYCLE[selectedPartnerStepIdx];
  const activeAbcdefScenario = ABCDEF_CONTINGENCY_SCENARIOS[selectedAbcdefIdx];
  const activeAbcdefLayer =
    activeAbcdefScenario.layers.find((l) => l.code === activeLayerCode) ??
    activeAbcdefScenario.layers[0];
  const activePillar =
    MANDATE_PILLARS.find((p) => p.step === activePillarStep) ?? MANDATE_PILLARS[3];
  const allGatePassed = Object.values(gateChecks).every(Boolean);

  return (
    <div>
      <PageHeader
        pageId="protocol"
        sections={[
          { id: 'proto-loop', label: 'Shoot-to-Wrap Loop' },
          { id: 'proto-cell', label: 'Working Circle & Safeguards' },
          { id: 'proto-pillars', label: 'Who Keeps Control' },
          { id: 'proto-partners', label: 'Brand, PR & Event Matching' },
          { id: 'proto-abcdef', label: 'ABCDEF Fallbacks & Soft Trust' },
        ]}
      />

      {/* SHOOT-TO-WRAP LOOP */}
      <section id="proto-loop" className="scroll-mt-24 bg-[#090B10] px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-6">
          <div className="relative hidden lg:block">
            <div className="h-1 w-full overflow-hidden rounded-full bg-[#171C27]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#55E6D0] via-[#9B8CFF] to-[#F4BD67] transition-all duration-300"
                style={{
                  width: `${((selectedStageIdx + 1) / UNIFIED_LOOP_STAGES.length) * 100}%`,
                }}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8">
            {UNIFIED_LOOP_STAGES.map((st, idx) => {
              const active = idx === selectedStageIdx;
              const reached = idx <= selectedStageIdx;
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setSelectedStageIdx(idx)}
                  className={`flex items-center gap-2 rounded-2xl border p-3 text-left transition-all ${
                    active
                      ? 'border-[#55E6D0] bg-[#1E2432] shadow-[0_0_24px_rgba(85,230,208,0.22)]'
                      : reached
                      ? 'border-[#55E6D0]/30 bg-[#171C27] hover:border-[#55E6D0]/50'
                      : 'border-[#212734] bg-[#171C27] hover:border-[#3A4253]'
                  }`}
                >
                  <span
                    className={`h-2 w-2 shrink-0 rounded-full ${
                      active
                        ? 'bg-[#55E6D0] shadow-[0_0_10px_#55E6D0]'
                        : reached
                        ? 'bg-[#55E6D0]/60'
                        : 'bg-[#3A4253]'
                    }`}
                  />
                  <div className="text-xs leading-snug font-bold text-[#F5F6FA]">
                    {st.shortTitle}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="double-bezel overflow-hidden rounded-3xl">
            <div className="filmstrip-rail" />
            <div className="p-6 sm:p-8">
            <div className="font-mono text-[10px] font-bold text-[#55E6D0] uppercase">
              Collaboration Step
            </div>
            <h2 className="mt-1.5 text-2xl font-extrabold text-[#F5F6FA]">
              {activeStage.title}
            </h2>

            <div className="mt-4 rounded-2xl border border-[#F4BD67]/25 bg-[#2A2113]/50 p-4">
              <div className="font-mono text-[10px] font-bold tracking-wider text-[#F4BD67] uppercase">
                Creative &amp; Fair-Play Boundary
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#F5F6FA]">
                {activeStage.boundary}
              </p>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-[#212734] bg-[#0C0F16] p-3.5">
                <div className="font-mono text-[10px] font-bold text-[#9B8CFF] uppercase">
                  What Enters the Room
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#A5ADBD]">{activeStage.inputs}</p>
              </div>
              <div className="rounded-2xl border border-[#212734] bg-[#0C0F16] p-3.5">
                <div className="font-mono text-[10px] font-bold text-[#55E6D0] uppercase">
                  What Teams Do Together
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#A5ADBD]">
                  {activeStage.activities}
                </p>
              </div>
              <div className="rounded-2xl border border-[#212734] bg-[#0C0F16] p-3.5">
                <div className="font-mono text-[10px] font-bold text-[#55E6D0] uppercase">
                  What Comes Out
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#A5ADBD]">
                  {activeStage.outputs}
                </p>
              </div>
              <div className="rounded-2xl border border-[#212734] bg-[#0C0F16] p-3.5">
                <div className="font-mono text-[10px] font-bold text-[#F4BD67] uppercase">
                  Who Sits Around the Table
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#A5ADBD]">
                  {activeStage.involved}
                </p>
              </div>
            </div>
            </div>
            <div className="filmstrip-rail" />
          </div>
        </div>
      </section>

      <div className="rule-fade" />

      {/* WORKING CIRCLE & GATEKEEPER */}
      <section id="proto-cell" className="scroll-mt-24 bg-[#10141D] px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-12">
          <div className="double-bezel rounded-3xl p-6 lg:col-span-6">
            <div className="font-mono text-[10px] font-bold text-[#55E6D0] uppercase">
              Project Working Circle &amp; Charter Clauses
            </div>
            <h3 className="mt-1.5 text-xl font-extrabold text-[#F5F6FA]">
              Four seats at the table, closed as soon as the job wraps
            </h3>
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {[
                'Affected Teams & Artists',
                'Crew Doing the Daily Work',
                'Neutral DIGISYNCO Convenor',
                'Budget & Creative Owners',
              ].map((seat) => (
                <div
                  key={seat}
                  className="flex items-center gap-2 rounded-xl border border-[#212734] bg-[#0C0F16] p-3 text-xs font-bold text-[#F5F6FA]"
                >
                  <span className="h-2 w-2 shrink-0 rounded-full bg-[#55E6D0]" />
                  <span>{seat}</span>
                </div>
              ))}
            </div>

            <div className="mt-5 space-y-1.5 border-t border-[#212734] pt-4">
              {MANDATE_AGREEMENT_CLAUSES.map((c) => (
                <div
                  key={c}
                  className="flex items-start gap-2.5 rounded-xl bg-[#0C0F16] px-3 py-2 text-xs text-[#A5ADBD]"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9B8CFF]" />
                  <span>{c}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="double-bezel flex flex-col justify-between rounded-3xl p-6 lg:col-span-6">
            <div>
              <div className="font-mono text-[10px] font-bold text-[#9B8CFF] uppercase">
                Ethical Go / No-Go Check
              </div>
              <h3 className="mt-1.5 text-xl font-extrabold text-[#F5F6FA]">
                Should DIGISYNCO take on this project?
              </h3>
              <p className="mt-1 text-xs text-[#A5ADBD]">
                If privacy, worker fairness, or independence cannot be protected, DIGISYNCO walks
                away.
              </p>
              <div className="mt-4 space-y-2">
                {(
                  [
                    ['consent', 'Everyone involved agrees to participate openly'],
                    ['privacy', 'Cuts, scripts, and private deal terms stay confidential'],
                    ['funder', 'No single studio or financier can steer the findings'],
                    ['harm', 'No hidden overtime or costs pushed onto freelancers'],
                    ['exit', 'Clear wrap date agreed so the circle closes cleanly'],
                  ] as const
                ).map(([id, label]) => {
                  const met = gateChecks[id];
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() =>
                        setGateChecks((prev) => ({ ...prev, [id]: !prev[id] }))
                      }
                      className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-left text-xs transition-colors ${
                        met
                          ? 'border-[#55E6D0]/30 bg-[#0E2B28]/70 text-[#F5F6FA]'
                          : 'border-[#F2666B]/40 bg-[#2A1418] text-[#F2666B]'
                      }`}
                    >
                      <span>{label}</span>
                      <span className="font-mono text-[10px] font-bold">
                        {met ? 'PROTECTED' : 'AT RISK'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              className={`mt-5 flex items-center gap-3 rounded-2xl p-4 transition-all ${
                allGatePassed
                  ? 'bg-[#0E2B28] text-[#55E6D0] ring-1 ring-[#55E6D0]/45 shadow-[0_0_24px_rgba(85,230,208,0.18)]'
                  : 'bg-[#2A1418] text-[#F2666B] ring-1 ring-[#F2666B]/45 shadow-[0_0_24px_rgba(242,102,107,0.16)]'
              }`}
            >
              {allGatePassed ? (
                <ShieldCheck className="h-5 w-5 shrink-0" />
              ) : (
                <Ban className="h-5 w-5 shrink-0" />
              )}
              <div className="text-xs font-bold">
                {allGatePassed
                  ? 'GREENLIGHT — Convene Project Working Circle'
                  : 'STEP BACK — Fairness or Independence Cannot Be Protected'}
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-7xl">
          <FlowchartDiagram
            title="Live Ethical Go / No-Go Signal Board"
            caption="Click any safeguard box below (or toggle left) — one missing promise pauses the greenlight"
            width={760}
            height={216}
            stepOrder={['consent', 'privacy', 'funder', 'harm', 'exit', 'verdict']}
            onSelectNode={(id) => {
              if (id in gateChecks) {
                setGateChecks((prev) => ({ ...prev, [id]: !prev[id] }));
              }
            }}
            nodes={[
              {
                id: 'consent',
                x: 12,
                y: 12,
                w: 136,
                h: 58,
                tag: gateChecks.consent ? 'CLEAR' : 'BLOCK',
                title: 'Open Consent',
                subtitle: gateChecks.consent ? 'Click to test off' : 'Click to protect',
                detail: 'Everyone involved enters willingly without pressure.',
                tone: gateChecks.consent ? 'cyan' : 'danger',
              },
              {
                id: 'privacy',
                x: 162,
                y: 12,
                w: 136,
                h: 58,
                tag: gateChecks.privacy ? 'CLEAR' : 'BLOCK',
                title: 'Deals Private',
                subtitle: gateChecks.privacy ? 'Click to test off' : 'Click to protect',
                detail: 'Cuts, scripts, and private deal terms never leak.',
                tone: gateChecks.privacy ? 'cyan' : 'danger',
              },
              {
                id: 'funder',
                x: 312,
                y: 12,
                w: 136,
                h: 58,
                tag: gateChecks.funder ? 'CLEAR' : 'BLOCK',
                title: 'Neutral Truth',
                subtitle: gateChecks.funder ? 'Click to test off' : 'Click to protect',
                detail: 'No single studio or buyer can steer honest findings.',
                tone: gateChecks.funder ? 'cyan' : 'danger',
              },
              {
                id: 'harm',
                x: 462,
                y: 12,
                w: 136,
                h: 58,
                tag: gateChecks.harm ? 'CLEAR' : 'BLOCK',
                title: 'Zero Unpaid Drag',
                subtitle: gateChecks.harm ? 'Click to test off' : 'Click to protect',
                detail: 'Crew and freelancers never carry hidden overtime debt.',
                tone: gateChecks.harm ? 'cyan' : 'danger',
              },
              {
                id: 'exit',
                x: 612,
                y: 12,
                w: 136,
                h: 58,
                tag: gateChecks.exit ? 'CLEAR' : 'BLOCK',
                title: 'Clean Wrap Exit',
                subtitle: gateChecks.exit ? 'Click to test off' : 'Click to protect',
                detail: 'Clear closing date guarantees the circle wraps cleanly.',
                tone: gateChecks.exit ? 'cyan' : 'danger',
              },
              {
                id: 'verdict',
                x: 205,
                y: 132,
                w: 350,
                h: 66,
                tag: allGatePassed ? 'GREENLIGHT' : 'STEP BACK',
                title: allGatePassed
                  ? 'Convene Working Circle'
                  : 'Pause · Protect All Five First',
                subtitle: allGatePassed
                  ? 'Every node holds fair boundary — rollout starts'
                  : 'One broken seal halts onboarding without guilt',
                detail: allGatePassed
                  ? 'GREENLIGHT: DIGISYNCO convenes the soft-trust working circle behind every stakeholder.'
                  : 'STEP BACK: If privacy, fairness, or neutrality slips, DIGISYNCO walks away cleanly.',
                tone: allGatePassed ? 'cyan' : 'danger',
              },
            ]}
            edges={[
              ...(['consent', 'privacy', 'funder', 'harm', 'exit'] as const).map((k) => ({
                from: k,
                to: 'verdict',
                fromSide: 'bottom' as const,
                toSide: 'top' as const,
                dashed: !gateChecks[k],
                tone: (gateChecks[k] ? 'cyan' : 'danger') as 'cyan' | 'danger',
                bendOffsetY: 0.45,
              })),
            ]}
          />
        </div>
      </section>

      <div className="rule-fade" />

      {/* WHO KEEPS CONTROL & COACHING */}
      <section id="proto-pillars" className="scroll-mt-24 bg-[#090B10] px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-12">
          <div className="double-bezel rounded-3xl p-6 lg:col-span-6">
            <div className="font-mono text-[10px] font-bold text-[#9B8CFF] uppercase">
              Clear Responsibilities
            </div>
            <h3 className="mt-1 text-xl font-extrabold text-[#F5F6FA]">
              How DIGISYNCO helps—and where it steps back
            </h3>

            <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {MANDATE_PILLARS.map((pillar) => {
                const active = pillar.step === activePillarStep;
                return (
                  <button
                    key={pillar.step}
                    type="button"
                    onClick={() => setActivePillarStep(pillar.step)}
                    className={`rounded-xl border px-3 py-2 text-left text-xs transition-all ${
                      active
                        ? 'border-[#55E6D0] bg-[#1E2432] text-[#F5F6FA]'
                        : 'border-[#212734] bg-[#0C0F16] text-[#A5ADBD]'
                    }`}
                  >
                    <strong className={active ? 'text-[#55E6D0]' : 'text-[#F5F6FA]'}>
                      {pillar.verb}
                    </strong>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 space-y-2 rounded-2xl border border-[#292F3C] bg-[#0C0F16] p-4 text-xs">
              <div className="flex items-start gap-2 text-[#55E6D0]">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <span>{activePillar.summary}</span>
              </div>
              <div className="flex items-start gap-2 text-[#F4BD67]">
                <Shield className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <span>Guardrail: {activePillar.boundary}</span>
              </div>
            </div>
          </div>

          <div
            id="proto-capability"
            className="double-bezel scroll-mt-24 rounded-3xl p-6 lg:col-span-6"
          >
            <div className="font-mono text-[10px] font-bold text-[#55E6D0] uppercase">
              Practical Crew &amp; Producer Coaching (Never Ranking Anyone)
            </div>
            <h3 className="mt-1 text-xl font-extrabold text-[#F5F6FA]">
              Building craft habits that stay for the next slate
            </h3>

            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {CAPABILITY_CYCLE.map((c) => (
                <div
                  key={c.step}
                  className="rounded-xl border border-[#212734] bg-[#0C0F16] p-3"
                >
                  <div className="flex items-center gap-2 text-xs font-bold text-[#F5F6FA]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#55E6D0]" />
                    <span>{c.title}</span>
                  </div>
                  <p className="mt-1 text-[11px] text-[#A5ADBD]">{c.detail}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {CAPABILITY_AREAS.map((a) => (
                <span
                  key={a}
                  className="rounded-full border border-[#292F3C] bg-[#0C0F16] px-2.5 py-1 text-[10px] font-semibold text-[#A5ADBD]"
                >
                  {a}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="rule-fade" />

      {/* RELEASE PARTNER MATCHING PROCESS */}
      <section id="proto-partners" className="scroll-mt-24 bg-[#10141D] px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-6">
          <div>
            <div className="font-mono text-[11px] font-bold tracking-wider text-[#F4BD67] uppercase">
              Brand Builders, Marketing Agencies, Event Organizers &amp; PR Firms
            </div>
            <h2 className="mt-1.5 text-2xl font-extrabold text-[#F5F6FA] sm:text-3xl">
              Pairing the right hands for stage and screen — through craft calibration, never league
              tables between
            </h2>
            <p className="mt-2 max-w-3xl text-sm text-[#A5ADBD]">
              How DIGISYNCO pairs asset-light execution partners with funded release briefs while
              honoring filmmaker taste, non-scoring fairness, and two-way post-wrap accountability.
            </p>
          </div>

          <FlowchartDiagram
            title="Launch Partner Calibration & Feedback Flowchart"
            caption="Click any stage box to inspect fairness guardrails below"
            width={760}
            height={224}
            selectedNodeId={RELEASE_PARTNER_CYCLE[selectedPartnerStepIdx]?.id}
            onSelectNode={(id) => {
              const found = RELEASE_PARTNER_CYCLE.findIndex((x) => x.id === id);
              if (found >= 0) setSelectedPartnerStepIdx(found);
            }}
            nodes={[
              {
                id: 'onboarding',
                x: 20,
                y: 16,
                w: 215,
                h: 58,
                tag: 'ONBOARDING',
                title: 'Contextual Vetting',
                subtitle: 'Credits · Budget Tier · Reliability',
                tone: 'amber',
              },
              {
                id: 'tagging',
                x: 272,
                y: 16,
                w: 215,
                h: 58,
                tag: 'TAGGING',
                title: 'Living Role & Craft Tags',
                subtitle: 'Sector · Tone · Window Capacity',
                tone: 'cyan',
              },
              {
                id: 'calibration',
                x: 525,
                y: 16,
                w: 215,
                h: 58,
                tag: 'CALIBRATION',
                title: 'Confidential Fit & Trust',
                subtitle: 'Zero public league rankings',
                tone: 'violet',
              },
              {
                id: 'matching',
                x: 525,
                y: 146,
                w: 215,
                h: 58,
                tag: 'SHORTLIST',
                title: 'Curated 3-Fit Brief Gate',
                subtitle: 'Filmmaker keeps hiring choice',
                tone: 'cyan',
              },
              {
                id: 'sync-launch',
                x: 272,
                y: 146,
                w: 215,
                h: 58,
                tag: 'EXECUTION',
                title: 'Synced Brand, PR & Events',
                subtitle: 'Single spine · Shared calendar',
                tone: 'cyan',
              },
              {
                id: 'feedback',
                x: 20,
                y: 146,
                w: 215,
                h: 58,
                tag: 'DEBRIEF',
                title: 'Bilateral 360° Postmortem',
                subtitle: 'Rates execution + client clarity',
                tone: 'amber',
              },
            ]}
            edges={[
              { from: 'onboarding', to: 'tagging', fromSide: 'right', toSide: 'left', tone: 'cyan' },
              { from: 'tagging', to: 'calibration', fromSide: 'right', toSide: 'left', tone: 'violet' },
              {
                from: 'calibration',
                to: 'matching',
                fromSide: 'bottom',
                toSide: 'top',
                label: 'Matched brief',
                tone: 'cyan',
              },
              { from: 'matching', to: 'sync-launch', fromSide: 'left', toSide: 'right', tone: 'cyan' },
              { from: 'sync-launch', to: 'feedback', fromSide: 'left', toSide: 'right', tone: 'amber' },
              {
                from: 'feedback',
                to: 'onboarding',
                fromSide: 'top',
                toSide: 'bottom',
                label: 'Refines fit',
                dashed: true,
                tone: 'violet',
              },
            ]}
          />

          <div className="relative hidden lg:block">
            <div className="h-1 w-full overflow-hidden rounded-full bg-[#171C27]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#F4BD67] via-[#55E6D0] to-[#9B8CFF] transition-all duration-300"
                style={{
                  width: `${((selectedPartnerStepIdx + 1) / RELEASE_PARTNER_CYCLE.length) * 100}%`,
                }}
              />
            </div>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
            {RELEASE_PARTNER_CYCLE.map((item, idx) => {
              const active = idx === selectedPartnerStepIdx;
              const reached = idx <= selectedPartnerStepIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedPartnerStepIdx(idx)}
                  className={`rounded-2xl border p-4 text-left transition-all ${
                    active
                      ? 'border-[#F4BD67] bg-[#1E2432] shadow-[0_0_24px_rgba(244,189,103,0.18)]'
                      : reached
                      ? 'border-[#F4BD67]/30 bg-[#171C27] hover:border-[#F4BD67]/50'
                      : 'border-[#212734] bg-[#171C27] hover:border-[#3A4253]'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={`h-2 w-2 shrink-0 rounded-full ${
                        active
                          ? 'bg-[#F4BD67] shadow-[0_0_8px_#F4BD67]'
                          : reached
                          ? 'bg-[#F4BD67]/60'
                          : 'bg-[#3A4253]'
                      }`}
                    />
                    <span className="text-xs font-extrabold text-[#F5F6FA]">{item.title}</span>
                  </div>
                  <p className="mt-2 text-[11px] leading-relaxed text-[#A5ADBD]">
                    {item.statement}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="double-bezel overflow-hidden rounded-3xl">
            <div className="anamorphic-flare" />
            <div className="p-6 sm:p-8">
            <div className="font-mono text-[10px] font-bold text-[#F4BD67] uppercase">
              Calibration Principle · {activePartnerStep.title}
            </div>
            <p className="mt-2 text-base font-bold text-[#F5F6FA]">
              {activePartnerStep.statement}
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-[#212734] bg-[#0C0F16] p-4">
                <div className="font-mono text-[10px] font-bold text-[#55E6D0] uppercase">
                  How It Works on a Launch
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#A5ADBD]">
                  {activePartnerStep.inPractice}
                </p>
              </div>
              <div className="rounded-2xl border border-[#212734] bg-[#0C0F16] p-4">
                <div className="font-mono text-[10px] font-bold text-[#9B8CFF] uppercase">
                  What Must Be True
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#A5ADBD]">
                  {activePartnerStep.whatMustBeTrue}
                </p>
              </div>
              <div className="rounded-2xl border border-[#55E6D0]/25 bg-[#0E2B28]/45 p-4">
                <div className="font-mono text-[10px] font-bold text-[#55E6D0] uppercase">
                  Fairness Guardrail
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#F5F6FA]">
                  {activePartnerStep.guardrail}
                </p>
              </div>
              <div className="rounded-2xl border border-[#F4BD67]/25 bg-[#2A2113]/45 p-4">
                <div className="font-mono text-[10px] font-bold text-[#F4BD67] uppercase">
                  Assumption Tested Early
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#F5F6FA]">
                  {activePartnerStep.testMetric}
                </p>
              </div>
            </div>
            </div>
          </div>
        </div>
      </section>

      <div className="rule-fade" />

      {/* ABCDEF CONTINGENCY & SOFT TRUST CHARTER */}
      <section id="proto-abcdef" className="scroll-mt-24 bg-[#090B10] px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-10">
          <div className="double-bezel overflow-hidden rounded-3xl">
            <div className="anamorphic-flare" />
            <div className="space-y-6 p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-4 border-b border-[#212734] pb-5 lg:flex-row lg:items-end">
                <div>
                  <div className="font-mono text-[11px] font-bold tracking-wider text-[#55E6D0] uppercase">
                    Layered Contingency · Plans A Through F
                  </div>
                  <h2 className="mt-1.5 text-2xl font-extrabold text-[#F5F6FA] sm:text-3xl">
                    Hold Plans B and C ready in the wings — so a sudden cue shift never breaks what
                    alignment brings
                  </h2>
                  <p className="mt-1.5 max-w-3xl text-xs text-[#A5ADBD]">
                    Switch real setbacks below and trace six soft landings — from Plan A alignment
                    and warm benches to blame-free postmortem standings.
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {ABCDEF_CONTINGENCY_SCENARIOS.map((sc, idx) => (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => setSelectedAbcdefIdx(idx)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                        selectedAbcdefIdx === idx
                          ? 'bg-[#55E6D0] text-[#090B10]'
                          : 'border border-[#292F3C] bg-[#0C0F16] text-[#A5ADBD] hover:text-white'
                      }`}
                    >
                      {sc.title}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-[#F2666B]/25 bg-[#2A1418]/40 px-4 py-3 text-xs text-[#F5F6FA]">
                <strong className="font-mono text-[10px] text-[#F2666B] uppercase">
                  Glass-Break Threat Eliminated:{' '}
                </strong>
                {activeAbcdefScenario.threat}
              </div>

              <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-7">
                  <FlowchartDiagram
                    title="Ordered ABCDEF Escalation & Future Readiness Flowchart"
                    caption="Top-to-bottom fallback spine with postmortem feedback loop"
                    width={620}
                    height={552}
                    maxHeightClass="max-h-[560px]"
                    selectedNodeId={activeLayerCode}
                    onSelectNode={(id) => {
                      if (id === 'A' || id === 'B' || id === 'C' || id === 'D' || id === 'E' || id === 'F') {
                        setActiveLayerCode(id);
                      }
                    }}
                    nodes={[
                      {
                        id: 'S1',
                        x: 215,
                        y: 14,
                        w: 375,
                        h: 48,
                        title: 'Match Expertise, Availability & Interest',
                        tone: 'cyan',
                      },
                      {
                        id: 'S2',
                        x: 215,
                        y: 80,
                        w: 375,
                        h: 48,
                        title: 'Soft Trust Agreement & Resource Pool',
                        tone: 'violet',
                      },
                      {
                        id: 'A',
                        x: 215,
                        y: 146,
                        w: 375,
                        h: 48,
                        title: 'Layer A · Primary Matched Flow (Prep to Launch)',
                        tone: 'cyan',
                      },
                      {
                        id: 'B',
                        x: 215,
                        y: 212,
                        w: 375,
                        h: 48,
                        title: 'Layer B · Warm Bench Standby Peers',
                        tone: 'cyan',
                      },
                      {
                        id: 'C',
                        x: 215,
                        y: 278,
                        w: 375,
                        h: 48,
                        title: 'Layer C · Cross-Department Resource Re-Allocation',
                        tone: 'violet',
                      },
                      {
                        id: 'D',
                        x: 215,
                        y: 344,
                        w: 375,
                        h: 48,
                        title: 'Layer D · Soft Scope & Window Pivot',
                        tone: 'violet',
                      },
                      {
                        id: 'E',
                        x: 215,
                        y: 410,
                        w: 375,
                        h: 48,
                        title: 'Layer E · Blame-Free Damage Control Circle',
                        tone: 'amber',
                      },
                      {
                        id: 'F',
                        x: 215,
                        y: 476,
                        w: 375,
                        h: 48,
                        title: 'Layer F · Impact Containment & Wrap Postmortem',
                        tone: 'danger',
                      },
                    ]}
                    edges={[
                      { from: 'S1', to: 'S2', tone: 'cyan' },
                      { from: 'S2', to: 'A', tone: 'violet' },
                      { from: 'A', to: 'B', tone: 'cyan' },
                      { from: 'B', to: 'C', tone: 'violet' },
                      { from: 'C', to: 'D', tone: 'violet' },
                      { from: 'D', to: 'E', tone: 'amber' },
                      { from: 'E', to: 'F', tone: 'danger' },
                      {
                        from: 'F',
                        to: 'S1',
                        fromSide: 'left',
                        toSide: 'left',
                        loopX: 98,
                        label: 'Strengthens readiness',
                        dashed: true,
                        tone: 'cyan',
                      },
                    ]}
                  />
                </div>

                <div className="space-y-4 lg:col-span-5">
                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-2">
                {activeAbcdefScenario.layers.map((layer) => {
                  const active = layer.code === activeLayerCode;
                  const tone =
                    layer.code === 'A' || layer.code === 'B'
                      ? '#55E6D0'
                      : layer.code === 'C' || layer.code === 'D'
                      ? '#9B8CFF'
                      : layer.code === 'E'
                      ? '#F4BD67'
                      : '#F2666B';
                  return (
                    <button
                      key={layer.code}
                      type="button"
                      onClick={() => setActiveLayerCode(layer.code)}
                      className={`rounded-2xl border p-3.5 text-left transition-all ${
                        active
                          ? 'bg-[#1E2432]'
                          : 'border-[#212734] bg-[#0C0F16] hover:border-[#3A4253]'
                      }`}
                      style={{
                        borderColor: active ? tone : undefined,
                        boxShadow: active ? `0 0 22px ${tone}28` : undefined,
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className="rounded-md px-2 py-0.5 font-mono text-xs font-extrabold text-[#090B10]"
                          style={{ backgroundColor: tone }}
                        >
                          {layer.code}
                        </span>
                        <span className="font-mono text-[9px] text-[#8890A3]">LAYER</span>
                      </div>
                      <div className="mt-2 text-xs font-bold text-[#F5F6FA]">{layer.role}</div>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-2xl border border-[#292F3C] bg-[#0C0F16] p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-[#55E6D0]">
                    {activeAbcdefLayer.label} · {activeAbcdefLayer.role}
                  </span>
                  <span className="rounded-full bg-[#171C27] px-3 py-0.5 font-mono text-[10px] text-[#A5ADBD]">
                    Minimizes disruption · Blame-free mitigation
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#F5F6FA]">
                  {activeAbcdefLayer.detail}
                </p>
              </div>
                </div>
              </div>
            </div>
          </div>

          {/* Soft Trust Agreements & Blame-Free Postmortem */}
          <div className="double-bezel rounded-3xl p-6 sm:p-8">
            <div className="font-mono text-[11px] font-bold tracking-wider text-[#9B8CFF] uppercase">
              Soft Trust Governance &amp; Shared Boundaries
            </div>
            <h3 className="mt-1.5 text-2xl font-extrabold text-[#F5F6FA]">
              Behind every role—without blaming or seizing control
            </h3>
            <p className="mt-2 max-w-4xl text-sm leading-relaxed text-[#A5ADBD]">
              {SOFT_TRUST_CHARTER.stance}
            </p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {SOFT_TRUST_CHARTER.pillars.map((pil) => (
                <div
                  key={pil.title}
                  className="rounded-2xl border border-[#212734] bg-[#0C0F16] p-4"
                >
                  <div className="text-sm font-bold text-[#55E6D0]">{pil.title}</div>
                  <p className="mt-2 text-xs leading-relaxed text-[#A5ADBD]">{pil.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
