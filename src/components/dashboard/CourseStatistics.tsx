export const courses = [
  ['CC', 'Ciência da Computação'],
  ['EC', 'Engenharia da Computação'],
  ['SI', 'Sistemas de Informação'],
  ['ES', 'Engenharia de Software'],
  ['DD', 'Design Digital'],
  ['RC', 'Redes de Computadores'],
  ['IA', 'Inteligência Artificial'],
  ['CS', 'CiberSegurança'],
] as const

export function CourseStatisticsForm() {
  return (
    <div className="mb-5">
      <div className="mb-[15px] flex flex-wrap items-center justify-center gap-2.5">
        <select
          className="min-w-0 rounded-md border border-[color:var(--border-color)] bg-[var(--subject-bg)] p-3 text-[color:var(--text-color)]"
          id="curso-select"
          defaultValue=""
          aria-label="Selecione seu curso"
        >
          <option value="" disabled>
            Selecione seu curso
          </option>

          {courses.map(([value, name]) => (
            <option key={value} value={value}>
              {name}
            </option>
          ))}

          <option value="OUTRO">Outro</option>
        </select>

        <input
          className="min-w-0 rounded-md border border-[color:var(--border-color)] bg-[var(--subject-bg)] p-3 text-[color:var(--text-color)] disabled:opacity-75"
          type="number"
          id="curso-media"
          disabled
          placeholder="Média do Curso (SIGAA Histórico IRA)"
          aria-label="Média do curso"
        />

        <input
          className="min-w-0 rounded-md border border-[color:var(--border-color)] bg-[var(--subject-bg)] p-3 text-[color:var(--text-color)] disabled:opacity-75"
          type="number"
          id="curso-desvio"
          disabled
          placeholder="Desvio Padrão do Curso (SIGAA Histórico IRA)"
          aria-label="Desvio padrão do curso"
        />
      </div>
    </div>
  )
}
