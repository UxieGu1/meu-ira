import { useRef, useState } from 'react'
import type { CourseStats } from '@/types/CourseStats'
import type { Semester } from '@/types/Semester'
import type { NewSubject, Subject } from '@/types/Subject'
import { loadAcademicData, saveAcademicData, type AcademicData } from '@/services/storageService'

export function useSemesters() {
  const [initialLoad] = useState(loadAcademicData)
  const [data, setData] = useState<AcademicData>(initialLoad.data)
  const dataRef = useRef(data)
  const [storageError, setStorageError] = useState<string | null>(initialLoad.error)
  const { semesters, courseStats } = data

  const updateData = (updater: (currentData: AcademicData) => AcademicData) => {
    const nextData = updater(dataRef.current)
    dataRef.current = nextData
    setData(nextData)
    setStorageError(saveAcademicData(nextData))
  }

  const addSemester = () => {
    updateData((currentData) => {
      const { semesters: currentSemesters } = currentData
      const id =
        currentSemesters.reduce((highestId, semester) => Math.max(highestId, semester.id), 0) + 1
      const number =
        currentSemesters.reduce(
          (highestNumber, semester) => Math.max(highestNumber, semester.number),
          0,
        ) + 1

      return {
        ...currentData,
        semesters: [
          ...currentSemesters,
          {
            id,
            name: `${number}º Semestre`,
            number,
            subjects: [],
          },
        ],
      }
    })
  }

  const removeSemester = (semesterId: number) => {
    updateData((currentData) => ({
      ...currentData,
      semesters: currentData.semesters
        .filter((semester) => semester.id !== semesterId)
        .map((semester, index) => ({
          ...semester,
          name: `${index + 1}º Semestre`,
          number: index + 1,
        })),
    }))
  }

  const addSubject = (semesterId: number, newSubject: NewSubject) => {
    updateData((currentData) => ({
      ...currentData,
      semesters: currentData.semesters.map((semester) => {
        if (semester.id !== semesterId) return semester

        const id =
          semester.subjects.reduce((highestId, subject) => Math.max(highestId, subject.id), 0) + 1

        return {
          ...semester,
          subjects: [...semester.subjects, { ...newSubject, id }],
        }
      }),
    }))
  }

  const removeSubject = (semesterId: number, subjectId: number) => {
    updateData((currentData) => ({
      ...currentData,
      semesters: currentData.semesters.map((semester) =>
        semester.id === semesterId
          ? {
              ...semester,
              subjects: semester.subjects.filter((subject) => subject.id !== subjectId),
            }
          : semester,
      ),
    }))
  }

  const updateSubject = (semesterId: number, updatedSubject: Subject) => {
    updateData((currentData) => ({
      ...currentData,
      semesters: currentData.semesters.map((semester) =>
        semester.id === semesterId
          ? {
              ...semester,
              subjects: semester.subjects.map((subject) =>
                subject.id === updatedSubject.id ? updatedSubject : subject,
              ),
            }
          : semester,
      ),
    }))
  }

  const replaceSemesters = (newSemesters: Semester[]) => {
    updateData((currentData) => ({ ...currentData, semesters: newSemesters }))
  }

  const replaceAcademicData = (newData: AcademicData) => {
    updateData(() => newData)
  }

  const clearAcademicData = () => {
    updateData(() => ({
      semesters: [],
      courseStats: { courseCode: '', media: null, desvio: null },
    }))
  }

  const updateCourseStats = (newStats: CourseStats) => {
    updateData((currentData) => ({ ...currentData, courseStats: newStats }))
  }

  return {
    semesters,
    courseStats,
    storageError,
    addSemester,
    removeSemester,
    addSubject,
    removeSubject,
    updateSubject,
    replaceSemesters,
    replaceAcademicData,
    clearAcademicData,
    setCourseStats: updateCourseStats,
  }
}
