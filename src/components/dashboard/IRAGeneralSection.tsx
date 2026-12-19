import { CourseStatisticsForm } from './CourseStatistics'
import { IraResults } from './IRAResults'

export function IraGeneralSection() {
  return (
    <section
      id="ira-geral-section"
      className="mt-5 grid grid-cols-2 gap-[18px] rounded-lg border border-[color:var(--border-color)] bg-[var(--form-bg)] p-5 text-center transition-colors duration-300 max-[700px]:grid-cols-1"
    >
      <CourseStatisticsForm />

      <IraResults individualIra={0} generalIra={0} percentile="" />
    </section>
  )
}
