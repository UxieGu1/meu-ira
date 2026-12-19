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
  const generalIra =
    courseStats.media !== null &&
    courseStats.desvio !== null &&
    courseStats.desvio > 0 &&
    totalIra > 0
      ? 6 + 2 * ((totalIra - courseStats.media) / courseStats.desvio)
      : null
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
    <section
      id="ira-geral-section"
      className="mt-[30px] grid grid-cols-2 gap-[18px] max-[700px]:grid-cols-1"
    >
      <div className="col-span-full rounded-lg bg-[var(--form-bg)] p-5 max-[700px]:col-span-1">
        <div className="grid grid-cols-3 gap-3 max-[700px]:grid-cols-1">
          <label className="sr-only" htmlFor="curso-select">
            Selecione seu curso
          </label>
          <select
            className="w-full min-w-0 rounded-md border border-[color:var(--border-color)] bg-[var(--container-bg)] p-3 text-[color:var(--text-color)]"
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
            className="w-full min-w-0 rounded-md border border-[color:var(--border-color)] bg-[var(--container-bg)] p-3 text-[color:var(--text-color)] disabled:opacity-75"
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
            className="w-full min-w-0 rounded-md border border-[color:var(--border-color)] bg-[var(--container-bg)] p-3 text-[color:var(--text-color)] disabled:opacity-75"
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

      <div className="rounded-lg bg-[var(--ira-total-bg)] p-[22px] text-center">
        <h3 className="mb-2 font-semibold">IRA Individual</h3>
        <output className="text-2xl font-bold text-[#1976d2]" id="total-ira">
          {totalIra.toFixed(4)}
        </output>
      </div>

      <div className="rounded-lg bg-[var(--ira-total-bg)] p-[22px] text-center">
        <h3 className="mb-2 font-semibold">IRA Geral</h3>
        <output className="text-2xl font-bold text-[#1976d2]" id="ira-geral-value">
          {generalIra?.toFixed(3) ?? '0.000'}
        </output>
        <p
          className="mt-2 min-h-[1.2em] text-[color:var(--text-secondary)]"
          id="percentil-value"
          aria-live="polite"
        >
          {percentile}
        </p>
      </div>
    </section>
  )
}
