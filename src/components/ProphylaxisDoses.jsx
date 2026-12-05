import { Syringe, ChevronDown } from "lucide-react";

export const DOSES = {
  erenumab: { name: "Erenumab (Aimovig)", group: "Advanced", dose: "70 mg SC every 4 weeks. Some patients benefit from 140 mg every 4 weeks.", ae: "Injection-site reactions, constipation, muscle spasms, pruritus. Constipation can be serious.", ci: "Caution with severe baseline constipation. For severe latex allergy, verify the presentation — UK latex-free and latex-containing pens are both listed.", preg: "Plan the last dose well ahead: contraception up to 5 months after last dose (BASH); 6 months is the more conservative Canadian interval. Avoid routine use in pregnancy." },
  fremanezumab: { name: "Fremanezumab (Ajovy)", group: "Advanced", dose: "225 mg SC monthly, or 675 mg SC every 3 months (three 225 mg injections).", ae: "Injection-site pain, redness, induration. Delayed hypersensitivity can occur.", ci: "Avoid with hypersensitivity to drug or excipients. Limited evidence in major cardiovascular disease.", preg: "As for CGRP antibodies: stop 5–6 months before conception; avoid routine use in pregnancy." },
  galcanezumab: { name: "Galcanezumab (Emgality)", group: "Advanced", dose: "240 mg SC loading dose, then 120 mg SC monthly.", ae: "Injection-site reactions, constipation, vertigo, pruritus. Rare serious, possibly delayed, hypersensitivity.", ci: "Avoid with known hypersensitivity. Limited evidence in major cardiovascular disease.", preg: "As for CGRP antibodies: stop 5–6 months before conception; avoid routine use in pregnancy." },
  eptinezumab: { name: "Eptinezumab (Vyepti)", group: "Advanced", dose: "100 mg IV every 12 weeks over ~30 min. Consider 300 mg every 12 weeks if needed, from the next scheduled infusion.", ae: "Nasopharyngitis, fatigue, infusion-related hypersensitivity. Anaphylaxis can occur.", ci: "Avoid with known hypersensitivity. Monitor during infusion. Limited evidence in significant cardiovascular disease.", preg: "As for CGRP antibodies: stop 5–6 months before conception; avoid routine use in pregnancy." },
  atogepant: { name: "Atogepant (Aquipta)", group: "Advanced", dose: "60 mg orally once daily. 10 mg daily with strong CYP3A4 or OATP inhibitors, or CrCl <30 mL/min incl. ESRD (give after dialysis on dialysis days).", ae: "Nausea, constipation, fatigue/somnolence, reduced appetite, weight loss. Transaminase rises and hypersensitivity can occur.", ci: "Avoid in severe hepatic impairment. Review drug interactions and baseline constipation.", preg: "Stop at least 5 days before trying to conceive. Avoid in pregnancy." },
  rimegepant: { name: "Rimegepant (Vydura)", group: "Advanced", dose: "75 mg orally every other day (episodic migraine prevention). Max 75 mg in 24 h.", ae: "Nausea. Delayed hypersensitivity (rash, dyspnoea, anaphylaxis).", ci: "Avoid in severe hepatic impairment or ESRD; avoid strong CYP3A4 inhibitors and moderate/strong CYP3A4 inducers. ≥48 h between doses with moderate CYP3A4 or strong P-gp inhibitors.", preg: "Stop at least 5 days before trying to conceive. Avoid in pregnancy." },
  botox: { name: "OnabotulinumtoxinA (Botox)", group: "Advanced", dose: "155–195 units IM every 12 weeks for chronic migraine (PREEMPT, 31–39 sites, 5 units/site).", ae: "Neck pain, local weakness/stiffness, ptosis, injection-site pain. Rare toxin spread: dysphagia, respiratory weakness.", ci: "Contraindicated with hypersensitivity or infection at injection sites. Caution in myasthenia gravis, Lambert–Eaton, other neuromuscular disorders, baseline dysphagia; review aminoglycosides.", preg: "Review next injection before conception. UK label advises against routine use; specialists may consider individually for disabling chronic migraine." },
  propranolol: { name: "Propranolol", group: "Standard oral", dose: "Start 10 mg twice daily; increase in 10–20 mg steps toward 120–160 mg/day in divided doses.", ae: "Fatigue, dizziness, bradycardia, hypotension, cold extremities, sleep disturbance; bronchospasm.", ci: "Avoid with asthma/bronchospasm, marked bradycardia, significant AV block, uncontrolled heart failure. Caution in diabetes with recurrent hypoglycaemia and Raynaud's.", preg: "Can be considered. Lowest effective dose; consider fetal growth surveillance and neonatal monitoring for hypoglycaemia and bradycardia." },
  candesartan: { name: "Candesartan", group: "Standard oral", dose: "2–4 mg once daily, increasing by 2–4 mg toward 8–16 mg/day (off-label in UK).", ae: "Dizziness, hypotension, hyperkalaemia, creatinine rise.", ci: "Caution with renal artery stenosis, volume depletion, renal impairment, potassium-raising drugs. Check BP, creatinine, potassium after starting or increasing.", preg: "Switch before trying to conceive. Avoid throughout pregnancy; stop promptly if detected." },
  amitriptyline: { name: "Amitriptyline", group: "Standard oral", dose: "10–25 mg at night; UK label 25–75 mg/day, increasing by 10–25 mg every 3–7 days. BASH up to 150 mg/day (caution >100 mg/day).", ae: "Sedation, dry mouth, constipation, weight gain, orthostatic hypotension, urinary retention; QT prolongation and arrhythmia.", ci: "Avoid with recent MI, conduction disease/arrhythmia, MAO inhibitors. Caution with narrow-angle glaucoma, urinary retention, falls risk, other QT-prolonging drugs.", preg: "Low dose is an option after risk–benefit review. Near delivery may cause transient neonatal adaptation symptoms." },
  topiramate: { name: "Topiramate", group: "Standard oral", dose: "25 mg at night for 1 week, then +25 mg/day each week toward 50 mg twice daily (some respond at 50 mg/day; up to 200 mg/day). Halve doses if CrCl ≤70 mL/min.", ae: "Paraesthesia, cognitive slowing, weight loss, taste change, fatigue, mood symptoms; kidney stones, metabolic acidosis, angle-closure glaucoma.", ci: "Contraindicated in pregnancy and in anyone who can become pregnant unless the UK Pregnancy Prevention Programme is met. Caution with nephrolithiasis, acidosis, mood symptoms.", preg: "Switch before conception; highly effective contraception during and ≥4 weeks after. If pregnant (migraine only), stop and contact prescriber; if for epilepsy, urgent specialist advice." },
};

const DURATION = [
  ["Standard oral preventive", "~3 months at an adequate tolerated dose (earlier change if adverse effects).", "Continue ≥6 months before a gradual taper; longer in chronic migraine."],
  ["CGRP antibodies and gepants", "12 weeks. NICE: ≥50% reduction (episodic), ≥30% (chronic); rimegepant ≥50% attack reduction.", "Continue ≥12 months, then consider withdrawal once <4 migraine days/month for 3 consecutive months."],
  ["OnabotulinumtoxinA", "After 2 cycles (~24 weeks). NICE: stop if headache days fall <30%.", "NICE TA260: stop after <15 headache days/month for 3 consecutive months (BASH discusses >6 months)."],
];

export function ProphylaxisDoses() {
  const groups = ["Advanced", "Standard oral"];
  return (
    <div className="clay-card p-6 mb-8" id="doses">
      <div className="flex items-center gap-3 mb-2">
        <div className="clay-icon h-9 w-9"><Syringe className="h-5 w-5" /></div>
        <h2 className="text-xl font-semibold">Doses, duration and pregnancy planning</h2>
      </div>
      <p className="text-sm text-muted-foreground mb-4">Adult doses from UK prescribing information, per 2026 BASH guidance. Tap a drug for details.</p>
      {groups.map((g) => (
        <div key={g} className="mb-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">{g} preventives</p>
          <div className="space-y-2">
            {Object.entries(DOSES).filter(([, d]) => d.group === g).map(([k, d]) => (
              <details key={k} className="group rounded-xl border border-border bg-background/60 p-3">
                <summary className="grid cursor-pointer list-none grid-cols-[minmax(0,1fr)_auto] gap-2 text-sm">
                  <span className="min-w-0"><strong>{d.name}</strong><span className="block text-muted-foreground">{d.dose}</span></span>
                  <ChevronDown className="h-4 w-4 shrink-0 transition group-open:rotate-180" />
                </summary>
                <dl className="mt-3 space-y-2 text-sm">
                  <div><dt className="font-semibold">Main adverse reactions</dt><dd className="text-muted-foreground">{d.ae}</dd></div>
                  <div><dt className="font-semibold">Contraindications & cautions</dt><dd className="text-muted-foreground">{d.ci}</dd></div>
                  <div><dt className="font-semibold">Conception & pregnancy</dt><dd className="text-muted-foreground">{d.preg}</dd></div>
                </dl>
              </details>
            ))}
          </div>
        </div>
      ))}
      <p className="text-sm rounded-xl border border-amber-500/30 bg-amber-500/5 p-3 mb-5"><strong>CGRP class cautions:</strong> uncontrolled hypertension, Raynaud's, significant ischaemic vascular disease. Pause after a new cardiovascular or cerebrovascular event; in established vascular disease consider a shorter-acting gepant. If pregnancy occurs during treatment or washout, hold doses and review with obstetrics.</p>
      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">How long to try and continue</p>
      <div className="space-y-2">
        {DURATION.map(([t, r, c]) => (
          <div key={t} className="rounded-xl border border-border p-3 text-sm">
            <p className="font-semibold">{t}</p>
            <p><span className="text-muted-foreground">First review:</span> {r}</p>
            <p><span className="text-muted-foreground">If effective:</span> {c}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
