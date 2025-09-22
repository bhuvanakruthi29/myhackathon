export interface GameFilters {
  subject?: "math" | "science" | "technology" | "all";
  grade?: number;
  difficulty?: "easy" | "medium" | "hard";
}

export interface AnalyticsData {
  engagement: number;
  completion: number;
  averageTimeSpent: number;
  students: StudentAnalytics[];
}

export interface StudentAnalytics {
  id: string;
  firstName: string;
  lastName: string;
  progress: number;
  points: number;
  lastActive: Date;
}

export interface QuickStatsData {
  streak: number;
  gamesPlayed: number;
  timeStudied: number; // in minutes
  achievements: number;
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  points: number;
  position: number;
}
