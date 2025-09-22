import { 
  type User, 
  type InsertUser, 
  type Game, 
  type InsertGame,
  type UserProgress,
  type InsertUserProgress,
  type Badge,
  type InsertBadge,
  type UserBadge,
  type InsertUserBadge,
  type ChatMessage,
  type InsertChatMessage
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<User>): Promise<User | undefined>;
  getUsersByGrade(grade: number): Promise<User[]>;

  // Games
  getAllGames(): Promise<Game[]>;
  getGamesBySubject(subject: string): Promise<Game[]>;
  getGamesByGrade(grade: number): Promise<Game[]>;
  createGame(game: InsertGame): Promise<Game>;

  // User Progress
  getUserProgress(userId: string): Promise<UserProgress[]>;
  getUserGameProgress(userId: string, gameId: string): Promise<UserProgress | undefined>;
  updateUserProgress(progress: InsertUserProgress): Promise<UserProgress>;
  getClassProgress(grade: number): Promise<UserProgress[]>;

  // Badges
  getAllBadges(): Promise<Badge[]>;
  getUserBadges(userId: string): Promise<(UserBadge & { badge: Badge })[]>;
  awardBadge(userBadge: InsertUserBadge): Promise<UserBadge>;

  // Chat Messages
  getUserChatMessages(userId: string): Promise<ChatMessage[]>;
  createChatMessage(message: InsertChatMessage): Promise<ChatMessage>;

  // Analytics
  getClassAnalytics(grade: number): Promise<{
    engagement: number;
    completion: number;
    averageTimeSpent: number;
    students: (User & { progress: number; points: number; lastActive: Date })[];
  }>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User> = new Map();
  private games: Map<string, Game> = new Map();
  private userProgress: Map<string, UserProgress> = new Map();
  private badges: Map<string, Badge> = new Map();
  private userBadges: Map<string, UserBadge> = new Map();
  private chatMessages: Map<string, ChatMessage> = new Map();

  constructor() {
    this.initializeData();
  }

  private initializeData() {
    // Sample games
    const sampleGames: Game[] = [
      {
        id: "1",
        title: "Algebra Quest",
        description: "Solve algebraic equations in this adventure game. Grade 8-10.",
        subject: "math",
        category: "algebra",
        gradeMin: 8,
        gradeMax: 10,
        difficulty: "medium",
        xpReward: 50,
        icon: "calculator",
        color: "secondary",
        isActive: true,
        createdAt: new Date(),
      },
      {
        id: "2",
        title: "Chemistry Lab",
        description: "Virtual chemistry experiments and reactions. Grade 9-12.",
        subject: "science",
        category: "chemistry",
        gradeMin: 9,
        gradeMax: 12,
        difficulty: "hard",
        xpReward: 75,
        icon: "atom",
        color: "accent",
        isActive: true,
        createdAt: new Date(),
      },
      {
        id: "3",
        title: "Code Builder",
        description: "Learn programming through interactive puzzles. Grade 6-12.",
        subject: "technology",
        category: "programming",
        gradeMin: 6,
        gradeMax: 12,
        difficulty: "easy",
        xpReward: 100,
        icon: "code",
        color: "success",
        isActive: true,
        createdAt: new Date(),
      },
      {
        id: "4",
        title: "Physics Playground",
        description: "Explore mechanics and motion through simulations. Grade 9-12.",
        subject: "science",
        category: "physics",
        gradeMin: 9,
        gradeMax: 12,
        difficulty: "medium",
        xpReward: 60,
        icon: "rocket",
        color: "primary",
        isActive: true,
        createdAt: new Date(),
      },
      {
        id: "5",
        title: "Geometry Master",
        description: "Visual geometry problems and proofs. Grade 7-10.",
        subject: "math",
        category: "geometry",
        gradeMin: 7,
        gradeMax: 10,
        difficulty: "medium",
        xpReward: 40,
        icon: "shapes",
        color: "secondary",
        isActive: true,
        createdAt: new Date(),
      },
      {
        id: "6",
        title: "Life Sciences",
        description: "Explore cells, genetics, and ecosystems. Grade 6-11.",
        subject: "science",
        category: "biology",
        gradeMin: 6,
        gradeMax: 11,
        difficulty: "medium",
        xpReward: 55,
        icon: "dna",
        color: "accent",
        isActive: true,
        createdAt: new Date(),
      },
    ];

    sampleGames.forEach(game => this.games.set(game.id, game));

    // Sample badges
    const sampleBadges: Badge[] = [
      {
        id: "1",
        name: "Math Wizard",
        description: "Complete 10 math games",
        icon: "calculator",
        color: "secondary",
        requirement: "complete_math_games_10",
        isActive: true,
      },
      {
        id: "2",
        name: "Science Explorer",
        description: "Complete 5 science experiments",
        icon: "microscope",
        color: "accent",
        requirement: "complete_science_games_5",
        isActive: true,
      },
      {
        id: "3",
        name: "Code Master",
        description: "Complete all programming challenges",
        icon: "code",
        color: "success",
        requirement: "complete_all_programming",
        isActive: true,
      },
    ];

    sampleBadges.forEach(badge => this.badges.set(badge.id, badge));
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id, 
      points: 0, 
      level: 1, 
      streak: 0,
      role: insertUser.role || "student",
      grade: insertUser.grade || null,
      language: insertUser.language || "en",
      createdAt: new Date() 
    };
    this.users.set(id, user);
    return user;
  }

  async updateUser(id: string, updates: Partial<User>): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    
    const updatedUser = { ...user, ...updates };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  async getUsersByGrade(grade: number): Promise<User[]> {
    return Array.from(this.users.values()).filter(user => user.grade === grade);
  }

  async getAllGames(): Promise<Game[]> {
    return Array.from(this.games.values()).filter(game => game.isActive);
  }

  async getGamesBySubject(subject: string): Promise<Game[]> {
    return Array.from(this.games.values()).filter(
      game => game.subject === subject && game.isActive
    );
  }

  async getGamesByGrade(grade: number): Promise<Game[]> {
    return Array.from(this.games.values()).filter(
      game => game.gradeMin <= grade && game.gradeMax >= grade && game.isActive
    );
  }

  async createGame(insertGame: InsertGame): Promise<Game> {
    const id = randomUUID();
    const game: Game = { ...insertGame, id, isActive: insertGame.isActive !== undefined ? insertGame.isActive : true, createdAt: new Date() };
    this.games.set(id, game);
    return game;
  }

  async getUserProgress(userId: string): Promise<UserProgress[]> {
    return Array.from(this.userProgress.values()).filter(
      progress => progress.userId === userId
    );
  }

  async getUserGameProgress(userId: string, gameId: string): Promise<UserProgress | undefined> {
    return Array.from(this.userProgress.values()).find(
      progress => progress.userId === userId && progress.gameId === gameId
    );
  }

  async updateUserProgress(progressData: InsertUserProgress): Promise<UserProgress> {
    const existing = await this.getUserGameProgress(progressData.userId, progressData.gameId);
    
    if (existing) {
      const updated: UserProgress = {
        ...existing,
        ...progressData,
        lastPlayed: new Date(),
      };
      this.userProgress.set(existing.id, updated);
      return updated;
    } else {
      const id = randomUUID();
      const newProgress: UserProgress = {
        ...progressData,
        id,
        progress: progressData.progress || 0,
        completed: progressData.completed || false,
        score: progressData.score || 0,
        timeSpent: progressData.timeSpent || 0,
        lastPlayed: new Date(),
        createdAt: new Date(),
      };
      this.userProgress.set(id, newProgress);
      return newProgress;
    }
  }

  async getClassProgress(grade: number): Promise<UserProgress[]> {
    const students = await this.getUsersByGrade(grade);
    const studentIds = students.map(s => s.id);
    
    return Array.from(this.userProgress.values()).filter(
      progress => studentIds.includes(progress.userId)
    );
  }

  async getAllBadges(): Promise<Badge[]> {
    return Array.from(this.badges.values()).filter(badge => badge.isActive);
  }

  async getUserBadges(userId: string): Promise<(UserBadge & { badge: Badge })[]> {
    const userBadgesList = Array.from(this.userBadges.values()).filter(
      userBadge => userBadge.userId === userId
    );
    
    return userBadgesList.map(userBadge => ({
      ...userBadge,
      badge: this.badges.get(userBadge.badgeId)!,
    }));
  }

  async awardBadge(userBadgeData: InsertUserBadge): Promise<UserBadge> {
    const id = randomUUID();
    const userBadge: UserBadge = {
      ...userBadgeData,
      id,
      earnedAt: new Date(),
    };
    this.userBadges.set(id, userBadge);
    return userBadge;
  }

  async getUserChatMessages(userId: string): Promise<ChatMessage[]> {
    return Array.from(this.chatMessages.values())
      .filter(message => message.userId === userId)
      .sort((a, b) => a.createdAt!.getTime() - b.createdAt!.getTime());
  }

  async createChatMessage(messageData: InsertChatMessage): Promise<ChatMessage> {
    const id = randomUUID();
    const message: ChatMessage = {
      ...messageData,
      id,
      createdAt: new Date(),
    };
    this.chatMessages.set(id, message);
    return message;
  }

  async getClassAnalytics(grade: number): Promise<{
    engagement: number;
    completion: number;
    averageTimeSpent: number;
    students: (User & { progress: number; points: number; lastActive: Date })[];
  }> {
    const students = await this.getUsersByGrade(grade);
    const classProgress = await this.getClassProgress(grade);
    
    // Calculate metrics
    const totalProgress = classProgress.reduce((sum, p) => sum + p.progress, 0);
    const completedGames = classProgress.filter(p => p.completed).length;
    const totalTimeSpent = classProgress.reduce((sum, p) => sum + p.timeSpent, 0);
    
    const engagement = students.length > 0 ? (totalProgress / students.length) : 0;
    const completion = classProgress.length > 0 ? (completedGames / classProgress.length) * 100 : 0;
    const averageTimeSpent = classProgress.length > 0 ? totalTimeSpent / classProgress.length : 0;
    
    const studentsWithStats = students.map(student => {
      const studentProgress = classProgress.filter(p => p.userId === student.id);
      const avgProgress = studentProgress.length > 0 
        ? studentProgress.reduce((sum, p) => sum + p.progress, 0) / studentProgress.length
        : 0;
      const lastActivity = studentProgress.length > 0
        ? Math.max(...studentProgress.map(p => p.lastPlayed?.getTime() || 0))
        : Date.now();
      
      return {
        ...student,
        progress: avgProgress,
        points: student.points,
        lastActive: new Date(lastActivity),
      };
    });
    
    return {
      engagement,
      completion,
      averageTimeSpent,
      students: studentsWithStats,
    };
  }
}

export const storage = new MemStorage();
