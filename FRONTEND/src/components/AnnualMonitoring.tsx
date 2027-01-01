import { useState } from "react";
import { annualTotal, byRepository, byWindow, strictTotal } from "@/data/annual-traffic-2026";

const copy = {
  en: {
    title: "2026 annual monitoring",
    summary: "Five repositories · Path B normalized display · 2026-02-12 to 2026-12-25 · 317 inclusive calendar days (316 elapsed)",
    labels: ["Clones", "Unique-cloner observations", "Repository views", "Unique-visitor observations"],
    ratio: "Clones / repository views",
    annual: "Annual cumulative display",
    qualification: "Carried-forward 21 Aug display baseline plus two early aggregate windows and seven verified strict windows. The earlier baseline and two early windows are not independently reconstructed here; the historical 31 Aug exhibit uses a different retained baseline and remains unchanged.",
    strict: "98-day continuous verified subset · 19 Sep – 25 Dec",
    intervals: "Seven non-overlapping 14-day windows (2026)",
    explorer: "Explore the verified windows",
    explorerInfo: "Choose one metric, then a window to highlight its exact row in the table. Bars show window totals, not daily rates or annual trends.",
    selectedWindow: "Selected window",
    metric: "Metric for window bars",
    repositories: "Five-repository comparison · verified 98-day subset only",
    period: "Window (UTC)",
    repository: "Repository",
    total: "Total",
    method: "Method and coverage",
    rule: "Per repository and metric, floor each reporting window to tens when the count is at least ten; retain single digits. Add the normalized values without rounding the combined total again. Source: maintainer-retained screenshot header ledger, normalized at year-end; seven window axes were checked. No 26–31 Dec data is included.",
    limits: "Unique observations sum within-window unique counts; they are not globally deduplicated across windows or repositories. Repository views are not Pages visits. Counts do not identify people, automation, adoption or impact. Annual per-repository totals are unavailable from the carried-forward aggregate evidence. No live polling.",
  },
  zh: {
    title: "2026 年度监测",
    summary: "五仓 · Path B 保守归一化展示 · 2026-02-12 至 2026-12-25 · 首尾均计 317 个自然日（经过 316 天）",
    labels: ["Clones 克隆次数", "Unique cloner 累计观测", "Repository views 仓库浏览量", "Unique visitor 累计观测"],
    ratio: "Clones / Repository views",
    annual: "年度累计展示",
    qualification: "沿用 8 月 21 日冻结展示基数，叠加两个早期汇总窗口及七个已核验严格窗口；早期基数和两个早期窗口未在此独立重建；8 月 31 日历史展品采用另一留存基数，保持不变",
    strict: "连续 98 天已核验子集 · 9 月 19 日至 12 月 25 日",
    intervals: "七个无重叠的 14 天窗口（2026 年）",
    explorer: "阅读已核验的七期窗口",
    explorerInfo: "选择一个指标，再点选观察窗口以突出表中的准确记录；条形图仅表示窗口合计，不是日均值或全年趋势",
    selectedWindow: "当前选中的窗口",
    metric: "窗口条形图指标",
    repositories: "五仓对比 · 仅限已核验的 98 天子集",
    period: "观察窗口（UTC）",
    repository: "仓库",
    total: "合计",
    method: "统计方法与覆盖",
    rule: "按仓库、指标与窗口进行归一化，计数 ≥10 时向下取整到十位，个位数保留；已处理数据直接累加，不对合计再次取整；来源为维护者留存的截图表头记录，年度归一化时已核对七期时间轴；不含 12 月 26 至 31 日未采集数据",
    limits: "Unique 为各窗口去重计数的累加，不是跨窗口、跨仓库全局去重人数；Repository views 不是 Pages 访问量；计数不能识别人类、自动化、采用或影响；年度早期汇总无法还原完整分仓累计，不做猜填；无实时轮询",
  },
};
const number = (value: number) => value.toLocaleString("en-US");
type TableRows = [string, [number, number, number, number]][];

function CountTable({ title, first, labels, rows, total, selected, metric }: {title:string; first:string; labels:string[]; rows:TableRows; total:string; selected?:string; metric?:number}) {
  return (
    <div className="min-w-0 max-w-full overflow-x-auto rounded-xl border border-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300" role="region" aria-label={title} tabIndex={0}>
      <table className="w-full min-w-[640px] border-separate border-spacing-0 text-left text-sm">
        <caption className="bg-slate-900 px-4 py-3 text-left font-semibold text-white">{title}</caption>
        <thead className="bg-slate-900 text-xs text-slate-300">
          <tr><th scope="col" className="sticky left-0 z-10 bg-slate-900 px-4 py-3">{first}</th>{labels.map((label,i) => <th key={label} scope="col" className={`px-3 py-3 text-right ${metric===i?"bg-cyan-950 text-cyan-100":""}`}>{label}</th>)}</tr>
        </thead>
        <tbody className="font-mono text-xs text-slate-300">
          {rows.map(([name, counts]) => <tr key={name} aria-current={selected===name?"true":undefined}><th scope="row" className={`sticky left-0 border-t border-slate-800 px-4 py-3 font-medium ${selected===name?"bg-cyan-950 text-cyan-100":"bg-slate-950"}`}>{name}</th>{counts.map((count, i) => <td key={i} className={`border-t border-slate-800 px-3 py-3 text-right tabular-nums ${selected===name&&metric===i?"bg-cyan-800/60 font-bold text-white":selected===name||metric===i?"bg-cyan-950/40":""}`}>{number(count)}</td>)}</tr>)}
        </tbody>
        <tfoot className="bg-slate-900 font-mono text-sm text-cyan-200">
          <tr><th scope="row" className="sticky left-0 border-t border-slate-700 bg-slate-900 px-4 py-3">{total}</th>{strictTotal.map((count,i) => <td key={i} className="border-t border-slate-700 px-3 py-3 text-right tabular-nums">{number(count)}</td>)}</tr>
        </tfoot>
      </table>
    </div>
  );
}

export default function AnnualMonitoring({lang}: {lang:"en"|"zh"}) {
  const t = copy[lang];
  const [metric,setMetric] = useState(0);
  const [selected,setSelected] = useState(byWindow[0][0]);
  const valueFor = (values: number[]) => values[metric] ?? 0;
  const maximum = Math.max(1, ...byWindow.map(([,values])=>valueFor(values)));
  const selectedValues = byWindow.find(([name])=>name===selected)?.[1] ?? byWindow[0][1];
  return (
    <section className="min-w-0 space-y-5" aria-label={t.title}>
      <div>
        <p className="mb-1 font-mono text-[10px] tracking-widest text-cyan-400">03 / ANNUAL MONITORING</p>
        <h2 className="text-2xl font-bold text-white">{t.title}</h2>
        <p className="mt-2 text-sm leading-6 text-slate-300">{t.summary}</p>
      </div>
      <h3 className="text-base font-semibold text-slate-200">{t.annual}</h3>
      <dl className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        {t.labels.map((label, i) => <div key={label} className="min-w-0 rounded-xl border border-slate-800 bg-slate-900/60 p-3 sm:p-4"><dt className="text-xs leading-5 text-slate-400">{label}</dt><dd className="mt-2 font-mono text-lg font-bold text-white sm:text-2xl">{number(annualTotal[i])}</dd></div>)}
        <div className="min-w-0 rounded-xl border border-slate-800 bg-slate-900/60 p-3 sm:p-4"><dt className="text-xs leading-5 text-slate-400">{t.ratio}</dt><dd className="mt-2 font-mono text-lg font-bold text-white sm:text-2xl">{(annualTotal[0]/annualTotal[2]).toFixed(2)+" : 1"}</dd></div>
      </dl>
      <p className="rounded-xl border border-slate-800 bg-slate-900/40 p-4 text-sm leading-6 text-slate-300">{t.qualification}</p>
      <h3 className="text-base font-semibold text-white">{t.strict}</h3>
      <div className="rounded-xl border border-slate-700 bg-slate-900/50 p-4 sm:p-6">
        <h4 className="text-base font-semibold text-cyan-100">{t.explorer}</h4>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-300">{t.explorerInfo}</p>
        <fieldset className="mt-4 flex flex-wrap gap-2">
          <legend className="mb-2 text-xs font-medium text-slate-300">{t.metric}</legend>
          {t.labels.map((label,i)=><button type="button" key={label} data-annual-metric={i} aria-pressed={metric===i} onClick={()=>setMetric(i)} className="min-h-11 rounded-md border border-slate-700 px-3 py-2 text-xs text-slate-300 aria-pressed:border-cyan-300 aria-pressed:bg-cyan-950 aria-pressed:text-cyan-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300">{label}</button>)}
        </fieldset>
        <div className="mt-5 grid gap-1">
          {byWindow.map(([name, values])=>{
            const count=valueFor(values);
            return <button type="button" key={name} data-annual-window={name} aria-pressed={selected===name} aria-label={name+", "+t.labels[metric]+": "+number(count)} onClick={()=>setSelected(name)} className="grid min-h-11 w-full grid-cols-[minmax(0,5.2rem)_minmax(0,1fr)_minmax(3rem,auto)] items-center gap-2 rounded-md border border-transparent px-2 py-2 text-left font-mono text-xs text-slate-300 hover:bg-slate-800 aria-pressed:border-cyan-400/70 aria-pressed:bg-cyan-950/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300 sm:grid-cols-[7.5rem_minmax(0,1fr)_5rem]">
              <span className="leading-4">{name}</span><span className="h-3 overflow-hidden rounded-sm bg-slate-800" aria-hidden="true"><span className="block h-full bg-cyan-300" style={{width:`${(count/maximum)*100}%`}} /></span><span className="text-right font-semibold text-cyan-100">{number(count)}</span>
            </button>;
          })}
        </div>
        <p aria-live="polite" className="mt-4 border-t border-slate-700 pt-3 text-sm font-medium text-cyan-100">{t.selectedWindow}: <span className="font-mono">{selected} UTC · {t.labels[metric]} {number(valueFor(selectedValues))}</span></p>
      </div>
      <CountTable title={t.intervals} labels={t.labels} first={t.period} rows={byWindow} total={t.total} selected={selected} metric={metric} />
      <CountTable title={t.repositories} labels={t.labels} first={t.repository} rows={byRepository} total={t.total} />
      <details className="rounded-xl border border-slate-800 bg-slate-900/45 p-4">
        <summary className="cursor-pointer font-semibold text-slate-200">{t.method}</summary>
        <div className="mt-3 space-y-2 text-sm leading-6 text-slate-400"><p>{t.rule}</p><p>{t.limits}</p></div>
      </details>
    </section>
  );
}
