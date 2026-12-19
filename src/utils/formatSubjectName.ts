const lowercaseWords = new Set([
  'a',
  'ao',
  'as',
  'à',
  'às',
  'com',
  'da',
  'das',
  'de',
  'do',
  'dos',
  'e',
  'em',
  'na',
  'nas',
  'no',
  'nos',
  'para',
  'pela',
  'pelas',
  'pelo',
  'pelos',
  'que',
  'sem',
  'sob',
])

const romanNumerals = new Set([
  'i',
  'ii',
  'iii',
  'iv',
  'v',
  'vi',
  'vii',
  'viii',
  'ix',
  'x',
  'xi',
  'xii',
])

export function parseTitle(name: string): string {
  return name
    .trim()
    .replace(/\s+/g, ' ')
    .split(' ')
    .map((word, index) => {
      const lowercaseWord = word.toLocaleLowerCase('pt-BR')
      const token = lowercaseWord.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '')

      if (index > 0 && lowercaseWords.has(token)) return word.toLocaleLowerCase('pt-BR')

      if (romanNumerals.has(token)) return word.toLocaleUpperCase('pt-BR')

      return lowercaseWord.replace(
        /(^|[-'’])([\p{L}\p{N}])/gu,
        (_, separator: string, character: string) =>
          separator + character.toLocaleUpperCase('pt-BR'),
      )
    })
    .join(' ')
}
