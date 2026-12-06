const TX = [
  { cls: "CGRP monoclonal antibodies", when: "≥4 migraine attacks/month", drugs: [
    ["Eptinezumab, IV", "NICE TA871 (Mar 2023)", "100 mg every 12 weeks"],
    ["Erenumab*, SC", "NICE TA682 (Mar 2021)", "70–140 mg monthly"],
    ["Fremanezumab, SC", "NICE TA764/631 (Feb 2022/2020)", "225 mg monthly (or 675 mg 3-monthly)"],
    ["Galcanezumab, SC", "NICE TA659 (Nov 2020)", "240 mg loading dose, then 120 mg monthly"],
  ], se: "Constipation, injection site reactions, fatigue",
    pre: ["Contraindicated in pregnancy, breastfeeding and recent cardiovascular events", "Contraindicated in latex allergy for erenumab", "Caution with significant cardiovascular risks", "May increase blood pressure"] },
  { cls: "CGRP antagonist (gepant)", when: "≥4 migraine attacks/month", drugs: [["Atogepant, oral", "NICE TA973 (May 2024)", "60 mg/day"]],
    se: "Constipation, fatigue, nausea", pre: ["Contraindicated in pregnancy, breastfeeding and recent cardiovascular events", "Caution with significant cardiovascular risks"] },
  { cls: "OnabotulinumtoxinA", when: "Chronic migraine only", drugs: [["OnabotulinumtoxinA, IM", "NICE TA260 (Jun 2012)", "155–195 IU every 12 weeks"]],
    se: "Injection site reactions", pre: ["Caution in pregnancy and breastfeeding", "NHS access limited by long waiting times"] },
  { cls: "CGRP antagonist (gepant)", when: "≥4 and <15 migraine attacks/month", drugs: [["Rimegepant, oral", "NICE TA906 (Jul 2023)", "75 mg on alternate days"]],
    se: "Nausea, fatigue", pre: ["Contraindicated in pregnancy, breastfeeding and recent cardiovascular events", "Caution with significant cardiovascular risks"] },
];
const VASC = [
  ["CGRP monoclonal antibodies", "Stop", "Probably safe. May consider switching to gepants for shorter half-life. Assess individual risk factors and weigh risks/benefits of CGRP-targeted treatment.", "Likely safe", "Likely safe"],
  ["CGRP antagonists (gepants)", "Stop", "Probably safe. Assess individual risk factors and weigh risks/benefits of CGRP-targeted treatment.", "Likely safe", "Likely safe"],
];
const INTER = [
  ["Atogepant", "Strong CYP3A4 inhibitors (ketoconazole, itraconazole, voriconazole, clarithromycin, telithromycin, indinavir, nelfinavir, ritonavir, saquinavir)", "Metabolism reduced — use 10 mg/day."],
  ["Atogepant", "Strong OATP inhibitors (rifampicin, atazanavir, ritonavir, tipranavir, ciclosporin, telmisartan)", "Metabolism reduced — use 10 mg/day."],
  ["Rimegepant", "Strong CYP3A4 inhibitors (clarithromycin, itraconazole, ritonavir)", "Concomitant use not recommended."],
  ["Rimegepant", "Moderate CYP3A4 inhibitors (diltiazem, erythromycin, fluconazole)", "Avoid another dose within 48 hours."],
  ["Rimegepant", "Strong CYP3A4 inducers (phenobarbital, rifampicin, St John's wort, carbamazepine) or moderate inducers (bosentan, efavirenz, modafinil)", "Not recommended — loss of efficacy."],
  ["Rimegepant", "Strong P-gp inhibitors (ciclosporin, verapamil, quinidine)", "Avoid another dose within 48 hours."],
];
const th = "text-left text-[11px] uppercase tracking-wider font-bold text-[#1a1330]/60 p-3";
const td = "p-3 align-top text-sm text-[#1a1330]/85 border-t border-[#1a1330]/10";

export function AdvancedPreventives() {
  return (
    <section id="advanced-preventives" className="mt-12 space-y-8">
      <div>
        <h2 className="text-2xl font-bold">Licensed advanced preventive treatments</h2>
        <p className="text-sm text-[#1a1330]/60">NICE technology appraisals — doses, side effects and precautions.</p>
      </div>
      <div className="clay-card p-2 overflow-x-auto">
        <table className="w-full min-w-[720px]">
          <thead><tr><th className={th}>Class</th><th className={th}>Drug, route · NICE TA</th><th className={th}>Dose</th><th className={th}>Side effects</th><th className={th}>Precautions</th></tr></thead>
          <tbody>{TX.map((t, i) => (
            <tr key={i}>
              <td className={td}><div className="font-bold">{t.cls}</div><div className="text-xs text-[#1a1330]/60">{t.when}</div></td>
              <td className={td}>{t.drugs.map((d) => <div key={d[0]} className="mb-2"><div className="font-semibold">{d[0]}</div><div className="text-xs text-[#1a1330]/60">{d[1]}</div></div>)}</td>
              <td className={td}>{t.drugs.map((d) => <div key={d[0]} className="mb-2 min-h-[2.5rem]">{d[2]}</div>)}</td>
              <td className={td}>{t.se}</td>
              <td className={td}><ul className="list-disc pl-4 space-y-1">{t.pre.map((p) => <li key={p}>{p}</li>)}</ul></td>
            </tr>))}</tbody>
        </table>
        <p className="text-xs text-[#1a1330]/60 p-3">*In Scotland, erenumab is only approved for chronic migraine, not episodic migraine.</p>
      </div>

      <div className="clay-card p-2 overflow-x-auto">
        <h3 className="text-lg font-bold p-3">After a vascular event</h3>
        <table className="w-full min-w-[640px]">
          <thead><tr><th className={th}>Treatment</th><th className={th}>Acute event</th><th className={th}>&gt;3 months</th><th className={th}>&gt;6 months</th><th className={th}>&gt;12 months</th></tr></thead>
          <tbody>{VASC.map((v) => <tr key={v[0]}>{v.map((c, j) => <td key={j} className={`${td} ${j === 0 ? "font-bold" : ""} ${c === "Stop" ? "text-[#e84393] font-bold" : ""}`}>{c}</td>)}</tr>)}</tbody>
        </table>
        <p className="text-xs text-[#1a1330]/60 p-3">After a vascular event, CGRP blockade theoretically risks vasoconstriction and could worsen the ischaemic penumbra and compromise acute recovery.</p>
      </div>

      <div className="clay-card p-2 overflow-x-auto">
        <h3 className="text-lg font-bold p-3">Drug interactions of atogepant and rimegepant</h3>
        <table className="w-full min-w-[640px]">
          <thead><tr><th className={th}>Gepant</th><th className={th}>Interacting drugs</th><th className={th}>Recommendation</th></tr></thead>
          <tbody>{INTER.map((r, i) => <tr key={i}><td className={`${td} font-bold`}>{r[0]}</td><td className={td}>{r[1]}</td><td className={td}>{r[2]}</td></tr>)}</tbody>
        </table>
      </div>
    </section>
  );
}
