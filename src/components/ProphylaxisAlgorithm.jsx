import { useMemo, useState } from "react";
import { DOSES } from "./ProphylaxisDoses";
import { ListChecks, HelpCircle, RotateCcw, ChevronDown } from "lucide-react";

const COMORBIDITIES = [
  { id: "htn", label: "Hypertension" },
  { id: "vascular", label: "Vascular disease / recent CV or stroke event" },
  { id: "depression", label: "Depression / insomnia" },
  { id: "fibro", label: "Fibromyalgia" },
  { id: "obesity", label: "Increased BMI" },
  { id: "asthma", label: "Asthma" },
  { id: "raynaud", label: "Raynaud's phenomenon" },
  { id: "constipation", label: "Severe constipation" },
  { id: "latex", label: "Severe latex allergy" },
  { id: "moh", label: "Medication overuse" },
  { id: "over65", label: "Age over 65" },
];

const PREGNANCY = [
  { id: "no", label: "Not pregnant, no plans" },
  { id: "childbearing", label: "Could become pregnant" },
  { id: "pregnant", label: "Pregnant or planning now" },
];

const PATTERN = [
  { id: "episodic", label: "Episodic (<15 headache days/month)" },
  { id: "chronic", label: "Chronic (≥15 days/month for >3 months)" },
];

const PRIOR = [
  { id: "0", label: "No oral preventive tried yet" },
  { id: "1-2", label: "1–2 oral preventives failed" },
  { id: "3", label: "≥3 oral preventives failed / not tolerated" },
];

export function buildRecommendation({ comorb, pregnancy, pattern, prior }) {
  const has = (k) => comorb.includes(k);
  const preferred = [];
  const avoid = [];
  const notes = [];

  if (pregnancy === "pregnant") {
    preferred.push("Maximise non-drug measures first");
    preferred.push("Nifedipine (if medication needed)");
    preferred.push("Propranolol or metoprolol (with caution)");
    if (pattern === "chronic") preferred.push("OnabotulinumtoxinA (chronic migraine, limited data)");
    avoid.push("Valproate / topiramate (teratogenic)", "CGRP antibodies and gepants (stop when pregnancy recognised)");
    return { preferred, avoid, notes: ["Use the lowest exposure compatible with control."], review: "Review at 8–12 weeks." };
  }

  const advanced = prior === "3";
  if (!advanced) {
    if (!has("asthma")) preferred.push("Propranolol / metoprolol");
    else avoid.push("Beta-blockers (asthma)");
    if (pregnancy !== "childbearing" && !has("depression")) preferred.push("Topiramate" + (has("obesity") ? " (may help weight)" : ""));
    if (has("depression") || has("fibro")) preferred.push("Amitriptyline");
    else if (!has("obesity")) preferred.push("Amitriptyline");
    if (has("htn")) preferred.push("Candesartan / telmisartan, enalapril or nifedipine");
    else preferred.push("Candesartan");
    if (pregnancy === "childbearing") avoid.push("Valproate; topiramate only with counselling and effective contraception");
    else preferred.push("Valproate (men / no childbearing potential)");
    if (has("obesity")) avoid.push("Amitriptyline / valproate (weight gain)");
    notes.push("After 3 failed oral preventives, CGRP-targeted therapy becomes an option (≥4 disabling days/month).");
  } else {
    const cgrpAb = !has("vascular") && !has("raynaud");
    if (has("vascular")) {
      preferred.push("Atogepant (shorter-acting gepant preferred if CGRP blockade is needed)");
      avoid.push("Long-acting CGRP antibodies (caution in vascular disease; pause after new event)");
    } else if (has("raynaud")) {
      preferred.push("Atogepant (individual judgment)");
      avoid.push("CGRP antibodies (may worsen Raynaud's)");
    }
    if (cgrpAb) {
      preferred.push(has("latex") ? "Fremanezumab, galcanezumab or eptinezumab" : "Erenumab, fremanezumab, galcanezumab or eptinezumab");
      preferred.push("Atogepant");
    }
    if (has("latex")) avoid.push("Erenumab pen (latex)");
    if (pattern === "chronic") preferred.push("OnabotulinumtoxinA");
    if (has("htn")) notes.push("CGRP therapies can raise blood pressure — caution if uncontrolled.");
    if (has("constipation")) notes.push("Severe constipation: consider switching away from erenumab/gepants if it persists.");
    if (pregnancy === "childbearing") notes.push("Stop CGRP agents if pregnancy is recognised.");
  }
  if (has("moh")) notes.push("Withdraw overused medication in parallel with starting prevention.");
  if (has("over65")) notes.push("Over 65: all classes remain options — tailor to contraindications.");

  const review = advanced
    ? "Review at 3 months (botulinum toxin: 24 weeks). Success = ≥50% fewer migraine days (≥30% in chronic)."
    : "Assess after 8–12 weeks at a tolerated dose. Consider tapering after 6 months of stable control.";
  return { preferred, avoid, notes, review };
}

export function dosesFor(lines) {
  const text = lines.join(" ").toLowerCase();
  const keys = { erenumab: "erenumab", fremanezumab: "fremanezumab", galcanezumab: "galcanezumab", eptinezumab: "eptinezumab", atogepant: "atogepant", botox: "onabotulinumtoxina", propranolol: "propranolol", candesartan: "candesartan", amitriptyline: "amitriptyline", topiramate: "topiramate" };
  return Object.entries(keys).filter(([, w]) => text.includes(w)).map(([k]) => DOSES[k]);
}

const STEPS = ["Comorbidities", "Pregnancy", "Pattern & duration", "Prior treatment"];

function Chip({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-3 py-1.5 text-sm transition ${
        active ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background hover:bg-muted"
      }`}
    >
      {children}
    </button>
  );
}

export function ProphylaxisAlgorithm() {
  const [step, setStep] = useState(0);
  const [comorb, setComorb] = useState([]);
  const [pregnancy, setPregnancy] = useState(null);
  const [pattern, setPattern] = useState(null);
  const [prior, setPrior] = useState(null);
  const done = step >= STEPS.length;
  const rec = useMemo(
    () => (done ? buildRecommendation({ comorb, pregnancy, pattern, prior }) : null),
    [done, comorb, pregnancy, pattern, prior],
  );
  const canNext = step === 0 || (step === 1 && pregnancy) || (step === 2 && pattern) || (step === 3 && prior);
  const reset = () => { setStep(0); setComorb([]); setPregnancy(null); setPattern(null); setPrior(null); };
  const toggle = (id) => setComorb((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]));

  return (
    <div className="clay-card p-6 mb-8" id="algorithm">
      <div className="flex items-center gap-3 mb-2">
        <div className="clay-icon h-9 w-9"><ListChecks className="h-5 w-5" /></div>
        <h2 className="text-xl font-semibold">Step-by-step prophylaxis algorithm</h2>
      </div>
      <p className="text-sm text-muted-foreground mb-4">Answer four questions to get a tailored preventive shortlist.</p>

      <div className="flex gap-1 mb-5">
        {STEPS.map((s, i) => (
          <div key={s} className={`h-1.5 flex-1 rounded-full ${i < step || done ? "bg-primary" : i === step ? "bg-primary/50" : "bg-muted"}`} />
        ))}
      </div>

      {!done && (
        <div>
          <p className="font-semibold mb-3">{step + 1}. {[
            "Any comorbidities? (select all that apply)",
            "Pregnancy status?",
            "Migraine pattern and duration?",
            "Previous oral preventives?",
          ][step]}</p>
          <div className="flex flex-wrap gap-2">
            {step === 0 && COMORBIDITIES.map((o) => <Chip key={o.id} active={comorb.includes(o.id)} onClick={() => toggle(o.id)}>{o.label}</Chip>)}
            {step === 1 && PREGNANCY.map((o) => <Chip key={o.id} active={pregnancy === o.id} onClick={() => setPregnancy(o.id)}>{o.label}</Chip>)}
            {step === 2 && PATTERN.map((o) => <Chip key={o.id} active={pattern === o.id} onClick={() => setPattern(o.id)}>{o.label}</Chip>)}
            {step === 3 && PRIOR.map((o) => <Chip key={o.id} active={prior === o.id} onClick={() => setPrior(o.id)}>{o.label}</Chip>)}
          </div>
          <div className="flex justify-between mt-5">
            <button type="button" disabled={step === 0} onClick={() => setStep(step - 1)} className="text-sm text-muted-foreground disabled:opacity-40">Back</button>
            <button type="button" disabled={!canNext} onClick={() => setStep(step + 1)} className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground disabled:opacity-40">
              {step === 0 && comorb.length === 0 ? "None — next" : step === 3 ? "See recommendation" : "Next"}
            </button>
          </div>
        </div>
      )}

      {done && rec && (
        <div className="space-y-4">
          <div className="rounded-xl border border-primary/30 bg-primary/5 p-4">
            <p className="text-sm font-semibold mb-2">Consider</p>
            <ul className="list-disc pl-5 text-sm space-y-1">{rec.preferred.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
          {dosesFor(rec.preferred).length > 0 && (
            <div className="rounded-xl border border-border p-4">
              <p className="text-sm font-semibold mb-2">Doses</p>
              <ul className="text-sm space-y-1">{dosesFor(rec.preferred).map((d) => <li key={d.name}><strong>{d.name}:</strong> {d.dose}</li>)}</ul>
            </div>
          )}
          {rec.avoid.length > 0 && (
            <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-4">
              <p className="text-sm font-semibold mb-2 text-destructive">Avoid / caution</p>
              <ul className="list-disc pl-5 text-sm space-y-1">{rec.avoid.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          )}
          {rec.notes.length > 0 && <ul className="list-disc pl-5 text-sm space-y-1 text-muted-foreground">{rec.notes.map((x) => <li key={x}>{x}</li>)}</ul>}
          <p className="text-sm"><strong>Review:</strong> {rec.review}</p>
          <button type="button" onClick={reset} className="inline-flex items-center gap-2 text-sm font-semibold text-primary"><RotateCcw className="h-4 w-4" /> Start again</button>
          <p className="text-xs text-muted-foreground">Decision support only — confirm with current guidance and local formulary.</p>
        </div>
      )}
    </div>
  );
}

const QA = [
  ["Assessing response and medication overuse", [
    ["What counts as a successful response?", "Meaningful functional improvement or a ≥50% reduction in monthly migraine days or moderate-to-severe headache days. In chronic migraine, a ≥30% reduction can count as success if no other advanced option is available."],
    ["Should medication overuse be addressed before starting prevention?", "Address overuse and start preventive treatment in parallel when indicated. Withdrawal can proceed alongside prevention."],
  ]],
  ["Starting advanced treatment", [
    ["When should advanced preventive treatment be considered?", "In the UK pathway, consider CGRP-targeted prevention at ≥4 disabling migraine days per month when three standard oral preventives have failed, were poorly tolerated, or are contraindicated. OnabotulinumtoxinA is reserved for chronic migraine."],
    ["Which advanced treatment should be tried first?", "Choose according to migraine subtype, comorbidities, patient preferences, route of administration, and access. Comparative evidence is too limited to rank one option first for everyone."],
  ]],
  ["Continuing, stopping, restarting, and switching", [
    ["How long should effective treatment continue?", "Review response at 3 months. For CGRP treatment responders, consider withdrawal after at least 12 months of therapy and <4 migraine days per month for 3 consecutive months. UK guidance advises considering onabotulinumtoxinA withdrawal after <15 headache days per month for more than 6 months."],
    ["When should treatment be restarted after relapse?", "Reassess promptly, check for aggravating factors, and agree with the patient on which treatment to restart. The paper cites >4 migraine days per month for CGRP-targeted therapy and ≥15 headache days per month for onabotulinumtoxinA as examples."],
    ["When should you switch to another advanced preventive?", "Switch when the current treatment is ineffective or poorly tolerated. Options include switching within the same class or trying another class."],
    ["When should advanced preventives be combined?", "Consider combining two agents when each gave partial benefit on its own. The paper discusses onabotulinumtoxinA plus a CGRP monoclonal antibody for refractory chronic migraine, with evidence mainly from observational studies."],
  ]],
  ["Comorbidities and older adults", [
    ["How does hypertension affect treatment choice?", "CGRP-targeted therapies can raise blood pressure. Use caution with uncontrolled hypertension. The panel agreed on the potential risk and reached no consensus on a monitoring schedule."],
    ["How does vascular disease affect treatment choice?", "Pause CGRP-targeted therapy after a new cardiovascular or cerebrovascular event. In established vascular disease, use caution with long-acting CGRP antibodies. If CGRP blockade is appropriate, a shorter-acting gepant may be preferred."],
    ["How does Raynaud's phenomenon affect treatment choice?", "CGRP antibodies may worsen Raynaud's. Gepants require individual judgment because long-term data are limited. Reassess treatment if symptoms worsen."],
    ["How should constipation affect treatment choice?", "Treat mild or moderate constipation with standard measures. Consider switching if constipation is severe and persists despite treatment."],
    ["How does latex allergy affect treatment choice?", "Avoid the latex-containing erenumab pen in patients with a history of a severe immediate latex reaction."],
    ["Which advanced treatments can be used in adults over 65?", "All classes remain options. Choose based on individual contraindications, comorbidities, and patient preferences."],
  ]],
];

export function BashQA() {
  let n = 0;
  return (
    <div className="clay-card p-6 mb-8">
      <div className="flex items-center gap-3 mb-2">
        <div className="clay-icon h-9 w-9"><HelpCircle className="h-5 w-5" /></div>
        <h2 className="text-xl font-semibold">Advanced migraine prevention — 14 clinical questions</h2>
      </div>
      <p className="text-sm text-muted-foreground mb-4">Summary of the 2026 British Association for the Study of Headache (BASH) UK consensus.</p>
      {QA.map(([group, items]) => (
        <div key={group} className="mb-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">{group}</p>
          <div className="space-y-2">
            {items.map(([q, a]) => {
              n += 1;
              return (
                <details key={q} className="group rounded-xl border border-border bg-background/60 p-3">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-sm font-semibold">
                    <span>{n}. {q}</span>
                    <ChevronDown className="h-4 w-4 shrink-0 transition group-open:rotate-180" />
                  </summary>
                  <p className="mt-2 text-sm text-muted-foreground">{a}</p>
                </details>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
