import type { Subject } from './Subject'

export interface Semester {
  id: number
  name: string
  number: number
  subjects: Subject[]
}
