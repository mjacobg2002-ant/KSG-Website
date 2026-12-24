export type PipelineLead = { name: string; meta: string; value: string };
export type PipelineColumn = { title: string; leads: PipelineLead[] };

const INTER = "'Inter', 'Inter Fallback', sans-serif";

/** Illustrative lead pipeline. Sample data comes from the page that shows it, so each niche sees its own. */
export function PipelineBoard({ columns }: { columns: PipelineColumn[] }) {
  return (
    <figure className="m-0">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/10">
        {columns.map((col) => (
          <div key={col.title} className="bg-[#0f172a] p-5 lg:p-6">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10" style={{ fontFamily: INTER, fontSize: "0.74rem", fontWeight: 600 }}>
              <h3 className="text-white/85 uppercase" style={{ fontSize: "inherit", fontWeight: "inherit", letterSpacing: "0.12em" }}>{col.title}</h3>
              <span className="text-blue-300" aria-hidden="true">{col.leads.length}</span>
            </div>
            <ul className="list-none m-0 p-0 space-y-3">
              {col.leads.map((lead) => (
                <li key={lead.name} className="bg-[#131d32] border border-white/10 rounded-sm p-4" style={{ fontFamily: INTER }}>
                  <p className="text-white/90 mb-1" style={{ fontSize: "0.88rem", fontWeight: 500 }}>{lead.name}</p>
                  <p className="text-white/65 mb-3" style={{ fontSize: "0.78rem", lineHeight: 1.5 }}>{lead.meta}</p>
                  <p className="text-blue-300 m-0" style={{ fontSize: "0.8rem" }}>{lead.value}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <figcaption className="text-center text-white/65 mt-5" style={{ fontFamily: INTER, fontSize: "0.84rem" }}>
        Sample pipeline with example leads, not client data.
      </figcaption>
    </figure>
  );
}
