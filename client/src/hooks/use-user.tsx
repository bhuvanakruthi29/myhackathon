import { useQuery } from "@tanstack/react-query";
import type { User } from "@shared/schema";

// Mock user for demo purposes
const mockUser: User = {
  id: "demo-user",
  username: "sarahchen",
  email: "sarah.chen@example.com",
  password: "", // This would never be exposed in a real app
  firstName: "Sarah",
  lastName: "Chen",
  role: "student",
  grade: 8,
  points: 1247,
  level: 8,
  streak: 7,
  language: "en",
  createdAt: new Date(),
};

export function useUser() {
  // In a real app, this would fetch the current authenticated user
  const { data: user, isLoading } = useQuery<User>({
    queryKey: ["/api/users/current"],
    queryFn: () => Promise.resolve(mockUser), // Mock implementation
    staleTime: Infinity,
  });

  return {
    user,
    isLoading,
  };
}
