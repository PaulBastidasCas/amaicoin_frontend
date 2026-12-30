import type { GameDifficulty } from '@/api/types'

/** En qué va una partida. */
export type GameSessionStatus = 'STARTED' | 'FINISHED' | 'ABANDONED' | 'EXPIRED'

export interface NewPause {
  days: number
}

/** Sin `pausedUntil`, no hay una pausa. */
export interface Pause {
  pausedUntil: string | null
}

/** Uno, dos o los tres niveles. */
export interface Levels {
  levels: LevelData[]
}

export interface Reason {
  note: string
}

/** `heartsLeft`: con cuántos corazones terminó la ronda. `details`: lo propio del juego. */
export interface Finish {
  won: boolean
  score: number
  heartsLeft?: number | null
  details?: Record<string, unknown> | null
}

/** Sin nivel, se juega el más alto que tiene abierto. */
export interface Start {
  level?: GameDifficulty | null
}

/**
 * Las reglas comunes de un juego. `code` no cambia nunca: la PWA lo usa para saber qué juego abrir. Con `rankingTopN` en 0, no
 * tiene ranking. `version` es la que se leyó antes de editar; al crear, no se usa.
 */
export interface GameData {
  code: string
  name: string
  description?: string | null
  imageUrl?: string | null
  sortOrder: number
  active: boolean
  dailyHearts: number
  maxSessionsPerDay?: number | null
  rankingTopN: number
  rankingRewardProductId?: string | null
  rankingRewardQuantity: number
  rankingRewardTc: number
  version?: number | null
}

/** Un juego como lo ve el administrador, encendido o no, con todas sus reglas. */
export interface GameDetail {
  code: string
  name: string
  description: string | null
  imageUrl: string | null
  sortOrder: number
  active: boolean
  dailyHearts: number
  maxSessionsPerDay: number | null
  rankingTopN: number
  rankingRewardProductId: string | null
  rankingRewardQuantity: number
  rankingRewardTc: number
  version: number
  levels: LevelDetail[]
}

export interface LevelDetail {
  level: GameDifficulty
  roundSeconds: number
  roundHearts: number
  minSeconds: number
  goalScore: number
  maxScore: number
  maxScorePerSecond: number
  rewardTc: number
  winsToLevelUp: number
  bonusProductId: string | null
  bonusQuantity: number
  bonusMaxPerWeek: number
  difficulty: Record<string, unknown>
  version: number
}

/**
 * Un juego encendido, con sus niveles y lo que el estudiante tiene en él. `hearts` son todos los corazones que puede usar ahora;
 * `extraHearts`, los que no vencen. `needsPurchase`: todavía no puede empezar, porque le falta retirar una compra pagada en
 * efectivo o por transferencia; vale igual para todos los juegos. `coinsLeftToday`: el TiendaCoin que todavía puede ganar hoy,
 * entre todos los juegos, según lo que compró en los últimos días. Con 0 juega y compite, pero no gana monedas: la PWA lo dice
 * antes de empezar.
 */
export interface GameInfo {
  code: string
  name: string
  description: string | null
  imageUrl: string | null
  needsPurchase: boolean
  dailyHearts: number
  hearts: number
  extraHearts: number
  heartsResetAt: string
  unlockedLevel: GameDifficulty
  winStreak: number
  winsToLevelUp: number
  levelResetsAt: string
  sessionsLeftToday: number
  coinsLeftToday: number
  bestScore: number | null
  weekBestScore: number | null
  weekPosition: number | null
  rankingTopN: number
  rankingPrizeName: string | null
  rankingRewardQuantity: number | null
  rankingRewardTc: number
  levels: LevelInfo[]
}

/** `difficulty` son los ajustes que lee la PWA. `bonusAvailable`: si el estudiante todavía puede ganarlo. */
export interface LevelInfo {
  level: GameDifficulty
  unlocked: boolean
  roundSeconds: number
  roundHearts: number
  goalScore: number
  rewardTc: number
  winsToLevelUp: number
  bonusProductId: string | null
  bonusName: string | null
  bonusImageUrl: string | null
  bonusAssetKey: string | null
  bonusQuantity: number | null
  bonusAvailable: boolean
  difficulty: Record<string, unknown>
}

/**
 * Cómo terminó una partida, según la base. `won` puede ser falso aunque la PWA diga que ganó, si el puntaje no es creíble.
 * `unlockedLevel` y `bonusProductId` vienen solo si los consiguió con esta partida.
 */
export interface GameResult {
  id: string
  status: GameSessionStatus
  won: boolean | null
  score: number | null
  heartsLeft: number | null
  storeCoin: number | null
  unlockedLevel: GameDifficulty | null
  bonusProductId: string | null
}

/**
 * Las reglas de un nivel. Los rangos y su coherencia los comprueba la base. `maxScore` y `maxScorePerSecond` marcan hasta dónde
 * un puntaje es creíble. `difficulty` es un objeto con los ajustes que lee la PWA.
 */
export interface LevelData {
  level: GameDifficulty
  roundSeconds: number
  roundHearts: number
  minSeconds: number
  goalScore: number
  maxScore: number
  maxScorePerSecond: number
  rewardTc: number
  winsToLevelUp: number
  bonusProductId?: string | null
  bonusQuantity: number
  bonusMaxPerWeek: number
  difficulty: Record<string, unknown>
  version: number
}

/** Una partida en curso, con las reglas que tenía al empezar. Después de `expiresAt` cuenta como perdida. */
export interface RunningGame {
  id: string
  gameCode: string
  level: GameDifficulty
  hearts: number
  roundSeconds: number
  minSeconds: number
  goalScore: number
  rewardTc: number
  startedAt: string
  expiresAt: string
}

/** El uso de un nivel. Si casi todos ganan, es demasiado fácil; si casi nadie, demasiado difícil. */
export interface GameUsage {
  gameCode: string
  gameName: string
  level: GameDifficulty
  sessions: number
  players: number
  won: number
  lost: number
  abandoned: number
  expired: number
  flagged: number
  voided: number
  winPct: number | null
  avgSeconds: number | null
  avgScore: number | null
  bestScore: number | null
  storeCoinPaid: number
  heartsLost: number
  levelUps: number
  bonusPrizes: number
}

/** Un estudiante que gana demasiado para ser verdad en un nivel. */
export interface PlayerToReview {
  userId: string
  fullName: string
  email: string
  gameName: string
  level: GameDifficulty
  sessions: number
  won: number
  winPct: number | null
  storeCoinPaid: number
  bonusPrizes: number
}

/** Una partida sospechosa. `limitPct`: qué tan cerca estuvo del máximo creíble; más de 100, lo pasó. */
export interface SessionToReview {
  sessionId: string
  gameName: string
  fullName: string
  email: string
  score: number
  seconds: number | null
  limitPct: number | null
  flagged: boolean
  rewardStoreCoin: number | null
  details: Record<string, unknown> | null
  finishedAt: string | null
  level: GameDifficulty
  won: boolean
}

/** Solo el nombre público. `level` viene en los rankings de los juegos. */
export interface Entry {
  position: number
  publicName: string
  score: number
  level: GameDifficulty | null
  me: boolean
}

/** Un ranking en vivo: los primeros y el puesto de quien pregunta, si ya participó. */
export interface Leaderboard {
  top: Entry[]
  mine: ScorePosition | null
}

export interface ScorePosition {
  position: number
  score: number
}

/** Un puesto de un podio cerrado. Sin `publicName`, esa cuenta ya no existe. */
export interface PodiumRow {
  periodStart: string
  position: number
  publicName: string | null
  score: number
  rewardName: string | null
  rewardQuantity: number | null
  rewardStoreCoin: number | null
}

/** El perfil del estudiante. `cashSuspendedUntil` y `deunaSuspendedUntil` vienen solo si no puede pagar así por ahora. */
export interface GameProfile {
  publicName: string
  referralCode: string
  spins: number
  dailyStreak: number
  bestStreak: number
  freeSpinAvailable: boolean
  weeklyPoints: number
  memberUntil: string | null
  freeCharacterChanges: number
  characterCredits: number
  missedPickups: number
  cashSuspendedUntil: string | null
  fakeReceipts: number
  deunaSuspendedUntil: string | null
}

/** Algo que ganó el estudiante y dónde. `reward` es un saldo, como HEARTS bloques, o el nombre de un producto. */
export interface WonPrize {
  createdAt: string
  source: string
  reward: string
  quantity: number
}
