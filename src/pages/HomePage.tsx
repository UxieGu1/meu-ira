import HistoryImporter from '@/components/history/HistoryImporter'
import { BackupControls } from '@/components/backup/BackupControls'
import { DonationBanner } from '@/components/home/DonationBanner'
import HomePageSection from '@/components/home/HomePageSection'
import IntroductionCard from '@/components/home/IntroductionCard'
import WarningNotice from '@/components/home/WarningNotice'
import { SemesterForm } from '@/components/semesters/SemesterForm'
import { SemesterList } from '@/components/semesters/SemesterList'
import { useSemesters } from '@/hooks/useSemesters'
import { BookOpen, Clock3, Layers3, TrendingUp } from 'lucide-react'
import { calculateTotalIRA } from '@/utils/iraCalculator'

const HomePage = () => {
  const {
    semesters,
    addSemester,
    removeSemester,
    addSubject,
    removeSubject,
    updateSubject,
    replaceSemesters,
    replaceAcademicData,
    clearAcademicData,
    courseStats,
    storageError,
    setCourseStats,
  } = useSemesters()

  const subjectCount = semesters.reduce((total, semester) => total + semester.subjects.length, 0)
  const knownHours = semesters.reduce(
    (total, semester) =>
      total +
      semester.subjects.reduce(
        (semesterHours, subject) => semesterHours + Math.max(0, subject.hours),
        0,
      ),
    0,
  )
  const hasCalculatedIra = semesters.some((semester) =>
    semester.subjects.some((subject) => subject.grade >= 0 && subject.hours > 0),
  )

  return (
    <main className="app-main">
      <IntroductionCard />

      <section className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4" aria-label="Resumo acadêmico">
        <article className="metric-card">
          <div className="mb-3 flex items-center justify-between gap-2">
            <p className="text-sm text-[color:var(--color-text-muted)]">IRA individual</p>
            <TrendingUp
              className="text-[color:var(--color-primary)]"
              size={18}
              aria-hidden="true"
            />
          </div>
          <p className="numeric-value text-2xl font-bold">
            {hasCalculatedIra ? calculateTotalIRA(semesters).toFixed(3) : '—'}
          </p>
        </article>
        <article className="metric-card">
          <div className="mb-3 flex items-center justify-between gap-2">
            <p className="text-sm text-[color:var(--color-text-muted)]">Semestres</p>
            <Layers3 className="text-[color:var(--color-primary)]" size={18} aria-hidden="true" />
          </div>
          <p className="numeric-value text-2xl font-bold">{semesters.length}</p>
        </article>
        <article className="metric-card">
          <div className="mb-3 flex items-center justify-between gap-2">
            <p className="text-sm text-[color:var(--color-text-muted)]">Disciplinas</p>
            <BookOpen className="text-[color:var(--color-primary)]" size={18} aria-hidden="true" />
          </div>
          <p className="numeric-value text-2xl font-bold">{subjectCount}</p>
        </article>
        <article className="metric-card">
          <div className="mb-3 flex items-center justify-between gap-2">
            <p className="text-sm text-[color:var(--color-text-muted)]">Horas informadas</p>
            <Clock3 className="text-[color:var(--color-primary)]" size={18} aria-hidden="true" />
          </div>
          <p className="numeric-value text-2xl font-bold">{knownHours || '—'}</p>
        </article>
      </section>

      <WarningNotice />

      <HistoryImporter
        onImport={(importedSemesters) => {
          if (
            semesters.length > 0 &&
            !window.confirm('A importação substituirá os semestres atuais. Deseja continuar?')
          ) {
            return false
          }

          replaceSemesters(importedSemesters)
          return true
        }}
      />

      {storageError && (
        <p className="alert-error mb-5" role="alert">
          {storageError}
        </p>
      )}

      <section aria-labelledby="semesters-heading">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold tracking-tight" id="semesters-heading">
              Seus semestres
            </h2>
            <p className="mt-1 text-sm text-[color:var(--color-text-muted)]">
              Acompanhe suas disciplinas e resultados por período.
            </p>
          </div>
          <SemesterForm onAddSemester={addSemester} />
        </div>

        <SemesterList
          semesters={semesters}
          onAddSubject={addSubject}
          onRemoveSubject={removeSubject}
          onUpdateSubject={updateSubject}
          onRemoveSemester={removeSemester}
        />
      </section>

      <section aria-labelledby="results-heading">
        <h2 className="mb-1 text-xl font-bold tracking-tight" id="results-heading">
          Resultados do IRA
        </h2>
        <p className="mb-4 text-sm text-[color:var(--color-text-muted)]">
          Compare seu desempenho com as estatísticas do curso.
        </p>
        <HomePageSection
          semesters={semesters}
          courseStats={courseStats}
          onUpdateStats={setCourseStats}
        />
      </section>

      <BackupControls
        data={{ semesters, courseStats }}
        onImport={replaceAcademicData}
        onClear={clearAcademicData}
      />

      <DonationBanner />
    </main>
  )
}

export default HomePage
