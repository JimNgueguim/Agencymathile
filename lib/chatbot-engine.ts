import { Intent } from "./chatbot-config"


/**
 * Normalize text: lowercase, remove accents, handle plurals
 */
export function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // Remove accents
    .replace(/[^\w\s]/g, " ") // Remove punctuation
    .trim()
}

/**
 * Calculate score for a single intent
 */
function scoreIntent(userInput: string, intent: Intent): number {
  const normalizedInput = normalizeText(userInput)
  const words = normalizedInput.split(/\s+/)

  let score = 0
  const allKeywords = [...intent.keywords, ...intent.synonyms].map((k) => normalizeText(k))

  // Exact phrase match (high score)
  for (const keyword of allKeywords) {
    if (normalizedInput.includes(keyword)) {
      score += 2
    }
  }

  // Individual word matches
  for (const word of words) {
    if (word.length < 3) continue // Skip short words

    for (const keyword of allKeywords) {
      const keywordWords = keyword.split(/\s+/)

      for (const kw of keywordWords) {
        if (kw === word) {
          score += 1
        } else if (kw.startsWith(word) || word.startsWith(kw)) {
          score += 0.5 // Partial match (plurals, conjugations)
        }
      }
    }
  }

  // Normalize by input length
  return score / Math.max(words.length, 1)
}

/**
 * Find the best matching intent from knowledge base
 */
export function findBestIntent(userInput: string, knowledgeBase: Intent[]): { intent: Intent; score: number } {
  let bestIntent = knowledgeBase[0]
  let bestScore = 0

  for (const intent of knowledgeBase) {
    const score = scoreIntent(userInput, intent)

    if (score > bestScore) {
      bestScore = score
      bestIntent = intent
    }
  }

  return { intent: bestIntent, score: bestScore }
}
