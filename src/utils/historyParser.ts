import type { Semester } from '@/types/Semester'
import type { Subject, SubjectStatus } from '@/types/Subject'

import { parseTitle } from './formatSubjectName'

const semesterPattern = /\b(20\d{2}\.\d)\b/

const courseCodePattern = /\b(?:SIQXD|QXD|EXT)\s*\d+[A-Z]?\b/i

const statusPattern =
  /\b(APROVT\s+INTERNO|APROVT\s+EXTERNO|APROVT|APROVADO|REPROVADO|MATRICULADO|TRANCADO|APROVEITADO)(?:\s+M[EÉ]DIA)?\s*$/i

interface ParsedRecord {
  period: string
  name: string
  hours: number
  grade: number
  status: SubjectStatus
}

interface TextPart {
  x: number
  text: string
}

interface TextLine {
  y: number
  parts: TextPart[]
}

// Interpreta a situação acadêmica.
function parseStatus(text: string, grade: number): SubjectStatus {
  const normalized = text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLocaleUpperCase('pt-BR')

  if (normalized.includes('TRANCADO')) return 'Trancado'

  if (normalized.includes('MATRICULADO')) return 'Matriculado'

  if (normalized.includes('REPROVADO')) return 'Reprovado'

  if (normalized.includes('APROVT') || normalized.includes('APROVEITADO')) {
    return 'Aproveitado'
  }

  if (normalized.includes('MEDIA')) return 'Aprovado Média'

  if (normalized.includes('APROVADO')) return 'Aprovado'

  return grade < 0 ? 'Matriculado' : 'Aprovado'
}

function parseNumber(value: string): number {
  const parsed = Number(value.replace(',', '.'))

  return Number.isFinite(parsed) ? parsed : -1
}

// Identifica se a linha representa o nome de uma disciplina.
function isSubjectNameLine(line: string): boolean {
  if (!line || line.length > 120 || /\d/.test(line)) {
    return false
  }

  const letters = line.match(/\p{L}/gu)?.join('') ?? ''

  if (!letters || letters !== letters.toLocaleUpperCase('pt-BR')) {
    return false
  }

  const ignoredLines =
    /^(SIGAA|UFC\b|PROGRAD\b|AV\.|HIST[ÓO]RICO ESCOLAR|COMPONENTES CURRICULARES|ANO\/PER[IÍ]ODO|LETIVO\b|C[ÓO]DIGO\b|COMPONENTE CURRICULAR|DOCENTE\b|DADOS\b|LEGENDA\b|TRANCAMENTOS\b|MATR[IÍ]CULA\b|P[ÁA]GINA\b|PARA VERIFICAR\b|ATEN[ÇC][ÃA]O\b|UNIVERSIDADE FEDERAL\b|SISTEMA INTEGRADO\b)/i

  return !ignoredLines.test(line)
}

// Interpreta a linha que contém o período, código e dados da disciplina.
function parseRecordLine(line: string, pendingName: string): ParsedRecord | null {
  const periodMatch = semesterPattern.exec(line)
  const codeMatch = courseCodePattern.exec(line)
  const statusMatch = statusPattern.exec(line)

  if (!periodMatch || !codeMatch || !statusMatch) {
    return null
  }

  const periodEnd = (periodMatch.index ?? 0) + periodMatch[0].length

  // O código da disciplina precisa aparecer depois do período.
  if ((codeMatch.index ?? 0) < periodEnd) {
    return null
  }

  // Também permite PDFs em que o nome e os dados estejam na mesma linha.
  const inlineName = [
    line.slice(0, periodMatch.index).trim(),
    line.slice(periodEnd, codeMatch.index).trim(),
  ]
    .filter(Boolean)
    .join(' ')

  const rawName = inlineName || pendingName

  if (!rawName) {
    return null
  }

  // Extrai os valores entre o código e a situação acadêmica.
  const metadata = line.slice(
    (codeMatch.index ?? 0) + codeMatch[0].length,
    statusMatch.index,
  )

  // Captura números isolados, ignorando valores como 08A e 01A.
  const numericValues = Array.from(
    metadata.matchAll(/(?:^|\s)(--|-?\d+(?:[.,]\d+)?)(?=\s|$)/g),
    (match) => match[1],
  )

  if (numericValues.length === 0) {
    return null
  }

  // Primeiro valor numérico: carga horária.
  const hours = parseNumber(numericValues[0])

  // Último valor numérico: nota.
  const rawGrade = numericValues[numericValues.length - 1]

  const initialGrade = rawGrade === '--' ? -1 : parseNumber(rawGrade)

  const status = parseStatus(statusMatch[0].trim(), initialGrade)

  // Disciplinas trancadas ou matriculadas não possuem nota.
  const grade =
    status === 'Trancado' || status === 'Matriculado' ? -1 : initialGrade

  const name = rawName
    .replace(/[&§*#@]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

  return {
    period: periodMatch[1],
    name: parseTitle(name),
    hours,
    grade,
    status,
  }
}

// Interpreta o texto extraído do histórico.
export function parseAcademicHistory(text: string): Semester[] {
  const lines = text
    .split(/\r?\n/)
    .map((line) =>
      line
        .replace(/[&§*#@]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    .filter(Boolean)

  const grouped = new Map<string, Subject[]>()

  let pendingName = ''
  let nextSubjectId = 1

  for (const line of lines) {
    const record = parseRecordLine(line, pendingName)

    if (record) {
      const subject: Subject = {
        id: nextSubjectId++,
        name: record.name,
        hours: record.hours,
        grade: record.grade,
        status: record.status,
      }

      const subjects = grouped.get(record.period) ?? []

      subjects.push(subject)

      grouped.set(record.period, subjects)

      pendingName = ''

      continue
    }

    // Guarda o nome para associá-lo à próxima linha de dados acadêmicos.
    if (isSubjectNameLine(line)) {
      pendingName = line
    }
  }

  // Ordena os períodos cronologicamente.
  const sortedSemesters = Array.from(grouped.entries()).sort(
    ([firstPeriod], [secondPeriod]) =>
      firstPeriod.localeCompare(secondPeriod, 'pt-BR', { numeric: true }),
  )

  let nextSemesterId = 1

  return sortedSemesters.map(([period, subjects], index) => {
    const number = index + 1

    return {
      id: nextSemesterId++,
      number,
      name: `${number}º Semestre • ${period}`,
      subjects,
    }
  })
}

export async function parseHistoryPdf(file: File): Promise<Semester[]> {
  const isPdf =
    file.type === 'application/pdf' ||
    file.name.toLocaleLowerCase().endsWith('.pdf')

  if (!isPdf) {
    throw new Error('Selecione um arquivo PDF válido.')
  }

  const [pdfjsLib, workerModule] = await Promise.all([
    import('pdfjs-dist'),
    import('pdfjs-dist/build/pdf.worker.min.mjs?url'),
  ])

  pdfjsLib.GlobalWorkerOptions.workerSrc = workerModule.default

  const data = new Uint8Array(await file.arrayBuffer())

  const loadingTask = pdfjsLib.getDocument({ data })

  try {
    const pdfDocument = await loadingTask.promise

    const pages: string[] = []

    for (let pageNumber = 1; pageNumber <= pdfDocument.numPages; pageNumber++) {
      const page = await pdfDocument.getPage(pageNumber)

      const content = await page.getTextContent()

      const positionedItems: Array<{
        x: number
        y: number
        text: string
      }> = []

      for (const item of content.items) {
        if (!('str' in item) || !('transform' in item)) {
          continue
        }

        const x = Number(item.transform[4])
        const y = Number(item.transform[5])

        if (!Number.isFinite(x) || !Number.isFinite(y) || !item.str.trim()) {
          continue
        }

        positionedItems.push({
          x,
          y,
          text: item.str,
        })
      }

      positionedItems.sort(
        (first, second) => second.y - first.y || first.x - second.x,
      )

      const lines: TextLine[] = []
      for (const item of positionedItems) {
        const currentLine = lines[lines.length - 1]

        if (!currentLine || Math.abs(currentLine.y - item.y) > 2.5) {
          lines.push({
            y: item.y,
            parts: [{ x: item.x, text: item.text }],
          })
        } else {
          currentLine.parts.push({
            x: item.x,
            text: item.text,
          })
        }
      }

      const pageText = lines
        .map((line) =>
          line.parts
            .sort((first, second) => first.x - second.x)
            .map((part) => part.text)
            .join(' ')
            .replace(/\s+/g, ' ')
            .trim(),
        )
        .filter(Boolean)
        .join('\n')

      pages.push(pageText)
    }

    return parseAcademicHistory(pages.join('\n'))
  } finally {
    await loadingTask.destroy()
  }
}