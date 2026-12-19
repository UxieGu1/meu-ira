import type { CourseStats } from '@/types/CourseStats'
import type { Semester } from '@/types/Semester'
import { calculatePercentile, calculateTotalIRA } from '@/utils/iraCalculator'

const courses = [
  { code: 'CC', name: 'Ciência da Computação', media: 7.06818247, desvio: 1.6854862 },
  { code: 'EC', name: 'Engenharia da Computação', media: 6.2446, desvio: 2.0459 },
  { code: 'SI', name: 'Sistemas de Informação', media: 7.22044086, desvio: 1.78380585 },
  { code: 'ES', name: 'Engenharia de Software', media: 7.76488256, desvio: 1.56872928 },
  { code: 'DD', name: 'Design Digital', media: 8.37783527, desvio: 1.23697138 },
  { code: 'RC', name: 'Redes de Computadores', media: 6.31597328, desvio: 2.03052092 },
  { code: 'IA', name: 'Inteligência Artificial', media: null, desvio: null },
  { code: 'CS', name: 'CiberSegurança', media: null, desvio: null },
] as const

interface HomePageSectionProps {
  semesters: Semester[]
  courseStats: CourseStats
  onUpdateStats: (stats: CourseStats) => void
}

export default function HomePageSection({
  semesters,
  courseStats,
  onUpdateStats,
}: HomePageSectionProps) {
  const totalIra = calculateTotalIRA(semesters)
  const generalIra = 0
  const hasCalculatedIra = semesters.some((semester) =>
    semester.subjects.some((subject) => subject.grade >= 0 && subject.hours > 0),
  )
  const percentile =
    courseStats.media !== null &&
    courseStats.desvio !== null &&
    courseStats.desvio > 0 &&
    totalIra > 0
      ? `Você está entre o top ${((1 - calculatePercentile(totalIra, courseStats.media, courseStats.desvio)) * 100).toFixed(2)}% do seu curso.`
      : ''

  const selectCourse = (courseCode: string) => {
    if (courseCode === 'OUTRO') {
      onUpdateStats({ courseCode, media: null, desvio: null })
      return
    }

    const course = courses.find(({ code }) => code === courseCode)
    onUpdateStats({
      courseCode,
      media: course?.media ?? null,
      desvio: course?.desvio ?? null,
    })
  }

  return (
    <section id="ira-geral-section" className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      <div className="surface-panel col-span-full p-4 sm:p-5">
        <div className="mb-3">
          <h3 className="font-semibold">Estatísticas do curso</h3>
          <p className="mt-1 text-sm text-[color:var(--color-text-muted)]">
            Selecione seu curso ou informe os dados do SIGAA.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <label className="sr-only" htmlFor="curso-select">
            Selecione seu curso
          </label>
          <select
            className="field"
            id="curso-select"
            value={courseStats.courseCode}
            onChange={(event) => selectCourse(event.target.value)}
          >
            <option value="">Selecione seu curso</option>
            {courses.map(({ code, name }) => (
              <option key={code} value={code}>
                {name}
              </option>
            ))}
            <option value="OUTRO">Outro</option>
          </select>

          <label className="sr-only" htmlFor="curso-media">
            Média do curso
          </label>
          <input
            className="field"
            type="number"
            id="curso-media"
            min="0"
            max="10"
            step="any"
            value={courseStats.media ?? ''}
            disabled={courseStats.courseCode !== 'OUTRO'}
            onChange={(event) =>
              onUpdateStats({
                ...courseStats,
                media: event.target.value === '' ? null : Number(event.target.value),
              })
            }
            placeholder="Média do curso (SIGAA)"
          />

          <label className="sr-only" htmlFor="curso-desvio">
            Desvio padrão do curso
          </label>
          <input
            className="field"
            type="number"
            id="curso-desvio"
            min="0"
            step="any"
            value={courseStats.desvio ?? ''}
            disabled={courseStats.courseCode !== 'OUTRO'}
            onChange={(event) =>
              onUpdateStats({
                ...courseStats,
                desvio: event.target.value === '' ? null : Number(event.target.value),
              })
            }
            placeholder="Desvio padrão do curso"
          />
        </div>
      </div>

      <div className="metric-card">
        <h3 className="mb-2 text-sm text-[color:var(--color-text-muted)]">IRA Individual</h3>
        <output
          className="numeric-value text-2xl font-bold text-[color:var(--color-primary)]"
          id="total-ira"
        >
          {hasCalculatedIra ? totalIra.toFixed(4) : '—'}
        </output>
      </div>

      <div className="metric-card">
        <h3 className="mb-2 text-sm text-[color:var(--color-text-muted)]">IRA Geral</h3>
        <output
          className="numeric-value text-2xl font-bold text-[color:var(--color-primary)]"
          id="ira-geral-value"
        >
          {generalIra > 0 ? generalIra.toFixed(3) : '—'}
        </output>
        <p
          className="mt-2 min-h-[1.2em] text-xs text-[color:var(--color-text-muted)]"
          id="percentil-value"
          aria-live="polite"
        >
          {percentile}
        </p>
      </div>
      <div className="metric-card">
        <h3 className="mb-2 text-sm text-[color:var(--color-text-muted)]">Média do curso</h3>
        <output className="numeric-value text-2xl font-bold">
          {courseStats.media?.toFixed(3) ?? '—'}
        </output>
      </div>
      <div className="metric-card">
        <h3 className="mb-2 text-sm text-[color:var(--color-text-muted)]">Desvio padrão</h3>
        <output className="numeric-value text-2xl font-bold">
          {courseStats.desvio?.toFixed(3) ?? '—'}
        </output>
      </div>
    </section>
  )
}
