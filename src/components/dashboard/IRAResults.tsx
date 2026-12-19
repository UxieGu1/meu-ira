interface IraResultsProps {
  individualIra: number
  generalIra: number
  percentile?: string
}

export function IraResults({ individualIra, generalIra, percentile }: IraResultsProps) {
  return (
    <>
      <div className="rounded-lg bg-[var(--ira-total-bg)] p-[15px] transition-colors duration-300">
        <h3 className="mb-2 font-semibold">IRA Individual</h3>

        <output className="text-2xl font-bold text-[#1976d2]">{individualIra.toFixed(3)}</output>
      </div>

      <div className="rounded-lg bg-[var(--ira-total-bg)] p-[15px] transition-colors duration-300">
        <h3 className="mb-2 font-semibold">IRA Geral</h3>

        <output className="text-2xl font-bold text-[#1976d2]">{generalIra.toFixed(3)}</output>

        <p className="mt-2.5 text-[color:var(--text-secondary)] italic" aria-live="polite">
          {percentile}
        </p>
      </div>
    </>
  )
}
