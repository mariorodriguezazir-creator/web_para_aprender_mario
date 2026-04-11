export interface BlockStatus {
  isBlocked: boolean
  unlocksAt: Date | null
}

export interface BlockedError {
  code: 'challenge_blocked' | 'capstone_blocked'
  unlocksAt: Date
}

export interface BlockEventRecord {
  id: string
  userId: string
  challengeId: string | null
  capstoneId: string | null
  unlocksAt: Date
  createdAt: Date
  updatedAt: Date
}
