// ============================================================
// HINDI SCRIPT KEY MAPPINGS
// English QWERTY key → Devanagari Unicode output
// ============================================================

// ---------- MANGAL INSCRIPT ----------
export const INSCRIPT_MAP: Record<string, string> = {
  // Independent Vowels
  'D': 'अ', 'E': 'आ', 'F': 'इ', 'R': 'ई', 'G': 'उ', 'T': 'ऊ',
  '+': 'ऋ', 'S': 'ए', 'W': 'ऐ', 'A': 'ओ', 'Q': 'औ',
  // Consonants
  'k': 'क', 'K': 'ख', 'i': 'ग', 'I': 'घ', 'U': 'ङ',
  ';': 'च', ':': 'छ', 'p': 'ज', 'P': 'झ', '}': 'ञ',
  "'": 'ट', '"': 'ठ', '[': 'ड', '{': 'ढ', 'C': 'ण',
  'l': 'त', 'L': 'थ', 'o': 'द', 'O': 'ध', 'v': 'न',
  'h': 'प', 'H': 'फ', 'y': 'ब', 'Y': 'भ', 'c': 'म',
  '/': 'य', 'j': 'र', 'n': 'ल', 'N': 'ळ', 'b': 'व',
  'M': 'श', '<': 'ष', 'm': 'स', 'u': 'ह',
  // Matras
  'e': 'ा', 'f': 'ि', 'r': 'ी', 'g': 'ु', 't': 'ू',
  '=': 'ृ', 's': 'े', 'w': 'ै', 'a': 'ो', 'q': 'ौ',
  '@': 'ॅ', '\\': 'ॉ',
  // Marks
  'x': 'ं', 'X': 'ँ', '_': 'ः', 'd': '्',
  // Digits
  '0': '०', '1': '१', '2': '२', '3': '३', '4': '४',
  '5': '५', '6': '६', '7': '७', '8': '८', '9': '९',
  // Conjuncts & Punctuation
  '&': 'क्ष', '%': 'ज्ञ', '^': 'त्र', '$': 'र्', '*': 'श्र', '#': '्र',
  '>': '।',
}

// ---------- KRUTI DEV 010 ----------
export const KRUTIDEV_MAP: Record<string, string> = {
  // Vowels
  'v': 'अ', 'b': 'इ', 'm': 'उ', ',': 'ए', '_': 'ऋ', ')': 'ऋ',
  // Consonants
  'd': 'क', 'x': 'ग', 'p': 'च', 'N': 'छ', 't': 'ज', '>': 'झ',
  'V': 'ट', 'B': 'ठ', 'M': 'ड', '<': 'ढ', 'r': 'त', 'n': 'द',
  'u': 'न', 'i': 'प', 'Q': 'फ', 'c': 'ब', 'e': 'म', ';': 'य',
  'j': 'र', 'y': 'ल', 'G': 'ळ', 'o': 'व', 'l': 'स', 'g': 'ह',
  // Matras
  'k': 'ा', 'f': 'ि', 'h': 'ी', 'q': 'ु', 'w': 'ू', '`': 'ृ',
  'W': 'ॅ', 's': 'े', 'S': 'ै', 'a': 'ं', 'A': 'ा',
  // Marks
  '%': 'ः', '+': '़', 'Alt+0161': 'ँ',
  // Half letters & Conjuncts (Shift combos)
  'D': 'क्', 'X': 'ग्', 'P': 'च्', 'T': 'ज्', 'R': 'त्',
  'F': 'थ्', '/': 'ध्', 'U': 'न्', 'I': 'प्', 'C': 'ब्',
  'H': 'भ्', 'E': 'म्', 'Z': 'र्', 'Y': 'ल्', 'O': 'व्',
  'J': 'श्र', 'K': 'ज्ञ', 'L': 'स्', "'": 'श्', '"': 'ष्',
  '[': 'ख्', '?': 'घ्', '{': 'क्ष्', ']': ',', '&': '-',
  '=': 'त्र', '|': 'द्य', '}': 'द्व', '#': 'रु', ':': 'रू',
  // Digits
  '1': '१', '2': '२', '3': '३', '4': '४', '5': '५',
  '6': '६', '7': '७', '8': '८', '9': '९', '0': '०',
  // Punctuation
  'A': '।', '\\': '?', '-': '.', '@': '/', '^': '‘', '*': '’',
}

// ---------- REMINGTON GAIL ----------
export const REMINGTON_GAIL_MAP: Record<string, string> = {
  // Vowels
  'v': 'अ', 'b': 'इ', 'm': 'उ', ',': 'ए', ')': 'ऋ',
  // Consonants
  'd': 'क', 'x': 'ग', 'p': 'च', 'N': 'छ', 't': 'ज', '>': 'झ',
  'V': 'ट', 'B': 'ठ', 'M': 'ड', '<': 'ढ', 'r': 'त', 'n': 'द',
  'u': 'न', 'i': 'प', 'Q': 'फ', 'c': 'ब', 'e': 'म', ';': 'य',
  'j': 'र', 'y': 'ल', 'G': 'ळ', 'o': 'व', 'l': 'स', 'g': 'ह',
  // Matras (Gail: f BEFORE consonant for ि)
  'k': 'ा', 'f': 'ि', 'h': 'ी', 'q': 'ु', 'w': 'ू', '=': 'ृ',
  'W': 'ॅ', 's': 'े', 'S': 'ै', 'a': 'ं', 'A': 'ा',
  // Marks
  '%': 'ः', '+': '्',
  // Half letters & Conjuncts
  'D': 'क्', 'X': 'ग्', 'P': 'च्', 'T': 'ज्', 'R': 'त्',
  'F': 'थ्', '/': 'ध्', 'U': 'न्', 'I': 'प्', 'C': 'ब्',
  'H': 'भ्', 'E': 'म्', 'Z': 'र्', 'Y': 'ल्', 'O': 'व्',
  'J': 'श्र', 'K': 'ज्ञ', 'L': 'स्', "'": 'श्', '"': 'ष्',
  '[': 'ख्', '?': 'घ्', '{': 'क्ष्', ']': ',', '}': 'द्व',
  '|': '?', '#': 'रु', ':': 'रू', '=': 'त्र',
  // Digits
  '1': '१', '2': '२', '3': '३', '4': '४', '5': '५',
  '6': '६', '7': '७', '8': '८', '9': '९', '0': '०',
  // Punctuation
  'A': '।', '`': '़', '~': 'द्य', '^': '‘', '&': '’',
}

// ---------- REMINGTON CBI ----------
// Same as GAIL EXCEPT: 'f' (ि) is typed AFTER consonant
export const REMINGTON_CBI_MAP: Record<string, string> = {
  ...REMINGTON_GAIL_MAP,
  'f': 'ि', // Will be handled specially in the component
}

// ---------- SCRIPT REGISTRY ----------
export type ScriptKey = 'inscript' | 'krutidev' | 'remington_gail' | 'remington_cbi'

export const SCRIPT_LABELS: Record<ScriptKey, string> = {
  inscript: 'Mangal InScript',
  krutidev: 'Kruti Dev 010',
  remington_gail: 'Remington GAIL',
  remington_cbi: 'Remington CBI',
}

export const SCRIPT_MAPS: Record<ScriptKey, Record<string, string>> = {
  inscript: INSCRIPT_MAP,
  krutidev: KRUTIDEV_MAP,
  remington_gail: REMINGTON_GAIL_MAP,
  remington_cbi: REMINGTON_CBI_MAP,
}

// Helper: Check if script uses post-consonant 'ि' (CBI only)
export const isCbiScript = (script: ScriptKey) => script === 'remington_cbi'