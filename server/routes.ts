import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertUserSchema, 
  insertGameSchema, 
  insertUserProgressSchema,
  insertChatMessageSchema 
} from "@shared/schema";
import OpenAI from "openai";

const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY_ENV_VAR || "your-openai-api-key"
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Users
  app.get("/api/users/:id", async (req, res) => {
    try {
      const user = await storage.getUser(req.params.id);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      res.json(user);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  app.post("/api/users", async (req, res) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      const user = await storage.createUser(userData);
      res.status(201).json(user);
    } catch (error) {
      res.status(400).json({ message: "Invalid user data" });
    }
  });

  app.patch("/api/users/:id", async (req, res) => {
    try {
      const user = await storage.updateUser(req.params.id, req.body);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      res.json(user);
    } catch (error) {
      res.status(500).json({ message: "Failed to update user" });
    }
  });

  // Games
  app.get("/api/games", async (req, res) => {
    try {
      const { subject, grade } = req.query;
      let games;
      
      if (subject) {
        games = await storage.getGamesBySubject(subject as string);
      } else if (grade) {
        games = await storage.getGamesByGrade(parseInt(grade as string));
      } else {
        games = await storage.getAllGames();
      }
      
      res.json(games);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch games" });
    }
  });

  app.post("/api/games", async (req, res) => {
    try {
      const gameData = insertGameSchema.parse(req.body);
      const game = await storage.createGame(gameData);
      res.status(201).json(game);
    } catch (error) {
      res.status(400).json({ message: "Invalid game data" });
    }
  });

  // User Progress
  app.get("/api/users/:userId/progress", async (req, res) => {
    try {
      const progress = await storage.getUserProgress(req.params.userId);
      res.json(progress);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch user progress" });
    }
  });

  app.post("/api/users/:userId/progress", async (req, res) => {
    try {
      const progressData = insertUserProgressSchema.parse({
        ...req.body,
        userId: req.params.userId,
      });
      const progress = await storage.updateUserProgress(progressData);
      
      // Get game data to calculate XP reward
      const allGames = await storage.getAllGames();
      const game = allGames.find(g => g.id === progressData.gameId);
      
      if (game) {
        // Update user points with XP reward
        const user = await storage.getUser(req.params.userId);
        if (user) {
          await storage.updateUser(req.params.userId, {
            points: user.points + game.xpReward
          });
        }
      }
      
      res.status(201).json(progress);
    } catch (error) {
      res.status(400).json({ message: "Invalid progress data" });
    }
  });

  // Badges
  app.get("/api/badges", async (req, res) => {
    try {
      const badges = await storage.getAllBadges();
      res.json(badges);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch badges" });
    }
  });

  app.get("/api/users/:userId/badges", async (req, res) => {
    try {
      const userBadges = await storage.getUserBadges(req.params.userId);
      res.json(userBadges);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch user badges" });
    }
  });

  // Analytics
  app.get("/api/analytics/class/:grade", async (req, res) => {
    try {
      const analytics = await storage.getClassAnalytics(parseInt(req.params.grade));
      res.json(analytics);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch class analytics" });
    }
  });

  // AI Chatbot
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, userId } = req.body;
      
      if (!message || !userId) {
        return res.status(400).json({ message: "Message and userId are required" });
      }

      // the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
      const response = await openai.chat.completions.create({
        model: "gpt-5",
        messages: [
          {
            role: "system",
            content: "You are a helpful AI tutor for STEM subjects. You help students with mathematics, science, and technology questions. Keep your responses educational, encouraging, and appropriate for students in grades 6-12. Use simple language and provide examples when helpful.",
          },
          {
            role: "user",
            content: message,
          },
        ],
        max_tokens: 500,
      });

      const aiResponse = response.choices[0].message.content || "I'm sorry, I couldn't generate a response. Please try asking your question again.";

      // Store the chat message
      const chatMessage = await storage.createChatMessage({
        userId,
        message,
        response: aiResponse,
      });

      res.json({ response: aiResponse, messageId: chatMessage.id });
    } catch (error) {
      console.error("Chat error:", error);
      res.status(500).json({ 
        message: "Failed to process chat message",
        response: "I'm having trouble right now. Please try again later or ask your teacher for help."
      });
    }
  });

  app.get("/api/users/:userId/chat-history", async (req, res) => {
    try {
      const messages = await storage.getUserChatMessages(req.params.userId);
      res.json(messages);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch chat history" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
