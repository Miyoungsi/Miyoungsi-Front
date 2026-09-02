export interface UserProfile {
  id: string;
  email: string;
  nickname: string;
}

export interface LearningProgress {
  chapterId: string;
  completedLineIds: string[];
  affection: Record<string, number>;
}
