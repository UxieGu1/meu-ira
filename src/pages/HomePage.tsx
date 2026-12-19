import HistoryImporter from '@/components/history/HistoryImporter'
import { BackupControls } from '@/components/backup/BackupControls'
import { DonationBanner } from '@/components/home/DonationBanner'
import HomePageSection from '@/components/home/HomePageSection'
import IntroductionCard from '@/components/home/IntroductionCard'
import WarningNotice from '@/components/home/WarningNotice'
import { SemesterForm } from '@/components/semesters/SemesterForm'
import { SemesterList } from '@/components/semesters/SemesterList'
import { useSemesters } from '@/hooks/useSemesters'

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

  return (
    <>
      <main className="mx-auto w-full max-w-[1200px] flex-1 bg-[var(--container-bg)] p-[30px] max-[700px]:px-4 max-[700px]:py-5">
        <WarningNotice />

        <IntroductionCard />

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
          <p
            className="mb-5 rounded-lg border border-red-500 bg-red-500/10 p-4 text-red-600"
            role="alert"
          >
            {storageError}
          </p>
        )}

        <SemesterList
          semesters={semesters}
          onAddSubject={addSubject}
          onRemoveSubject={removeSubject}
          onUpdateSubject={updateSubject}
          onRemoveSemester={removeSemester}
        />

        <SemesterForm onAddSemester={addSemester} />

        <HomePageSection
          semesters={semesters}
          courseStats={courseStats}
          onUpdateStats={setCourseStats}
        />

        <BackupControls
          data={{ semesters, courseStats }}
          onImport={replaceAcademicData}
          onClear={clearAcademicData}
        />

        <DonationBanner />
      </main>
    </>
  )
}

export default HomePage
