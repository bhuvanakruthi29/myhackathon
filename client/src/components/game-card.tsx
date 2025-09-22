import { Card, CardContent } from "@/components/ui/card";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useUser } from "@/hooks/use-user";
import { apiRequest } from "@/lib/queryClient";
import type { Game, UserProgress } from "@shared/schema";

interface GameCardProps {
  game: Game;
}

export function GameCard({ game }: GameCardProps) {
  const { user } = useUser();
  const queryClient = useQueryClient();
  const currentUserId = user?.id || "demo-user";

  const { data: userProgress } = useQuery<UserProgress>({
    queryKey: ["/api/users", currentUserId, "progress", game.id],
  });

  const playGameMutation = useMutation({
    mutationFn: async () => {
      const progressData = {
        gameId: game.id,
        progress: Math.min((userProgress?.progress || 0) + 10, 100),
        score: (userProgress?.score || 0) + Math.floor(Math.random() * 50),
        timeSpent: (userProgress?.timeSpent || 0) + Math.floor(Math.random() * 30),
        completed: (userProgress?.progress || 0) + 10 >= 100,
      };
      
      return await apiRequest("POST", `/api/users/${currentUserId}/progress`, progressData);
    },
    onSuccess: () => {
      // Invalidate all progress-related queries
      queryClient.invalidateQueries({ queryKey: ["/api/users", currentUserId, "progress"] });
      queryClient.invalidateQueries({ queryKey: ["/api/users", currentUserId, "progress", game.id] });
      // Invalidate user data to reflect updated points
      queryClient.invalidateQueries({ queryKey: ["/api/users/current"] });
      queryClient.invalidateQueries({ queryKey: ["/api/users", currentUserId] });
      // Also invalidate user badges and analytics which might be affected
      queryClient.invalidateQueries({ queryKey: ["/api/users", currentUserId, "badges"] });
      queryClient.invalidateQueries({ queryKey: ["/api/analytics"] });
    },
  });

  const getColorClasses = (color: string) => {
    switch (color) {
      case "secondary":
        return "bg-gradient-to-br from-secondary/10 to-secondary/5 border-secondary/20";
      case "accent":
        return "bg-gradient-to-br from-accent/10 to-accent/5 border-accent/20";
      case "success":
        return "bg-gradient-to-br from-success/10 to-success/5 border-success/20";
      case "primary":
      default:
        return "bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20";
    }
  };

  const getIconColorClasses = (color: string) => {
    switch (color) {
      case "secondary":
        return "bg-secondary text-secondary-foreground";
      case "accent":
        return "bg-accent text-accent-foreground";
      case "success":
        return "bg-success text-success-foreground";
      case "primary":
      default:
        return "bg-primary text-primary-foreground";
    }
  };

  const getProgressColorClasses = (color: string) => {
    switch (color) {
      case "secondary":
        return "bg-secondary";
      case "accent":
        return "bg-accent";
      case "success":
        return "bg-success";
      case "primary":
      default:
        return "bg-primary";
    }
  };

  const getXpColorClasses = (color: string) => {
    switch (color) {
      case "secondary":
        return "bg-secondary/10 text-secondary";
      case "accent":
        return "bg-accent/10 text-accent";
      case "success":
        return "bg-success/10 text-success";
      case "primary":
      default:
        return "bg-primary/10 text-primary";
    }
  };

  const handleGameClick = () => {
    playGameMutation.mutate();
  };

  const progress = userProgress?.progress || 0;
  const isCompleted = userProgress?.completed || false;

  return (
    <Card 
      className={`game-card ${getColorClasses(game.color)} cursor-pointer transition-all hover:shadow-lg`}
      onClick={handleGameClick}
      data-testid={`card-game-${game.id}`}
    >
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-3">
          <div className={`w-12 h-12 ${getIconColorClasses(game.color)} rounded-xl flex items-center justify-center`}>
            <i className={`fas fa-${game.icon} text-lg`}></i>
          </div>
          <div className="flex items-center space-x-1">
            <i className={`fas fa-star text-${game.color} text-sm`}></i>
            <span className="text-sm font-medium">4.8</span>
          </div>
        </div>
        
        <h4 className="font-heading font-semibold text-lg mb-2" data-testid={`text-game-title-${game.id}`}>
          {game.title}
        </h4>
        
        <p className="text-sm text-muted-foreground mb-3" data-testid={`text-game-description-${game.id}`}>
          {game.description}
        </p>
        
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2 flex-1">
            <div className="flex-1 bg-muted rounded-full h-1.5">
              <div 
                className={`${getProgressColorClasses(game.color)} h-1.5 rounded-full transition-all duration-300`}
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <span className="text-xs text-muted-foreground" data-testid={`text-progress-${game.id}`}>
              {Math.round(progress)}%
            </span>
          </div>
          <span 
            className={`text-xs ${getXpColorClasses(game.color)} px-2 py-1 rounded-full font-medium ml-2`}
            data-testid={`text-xp-${game.id}`}
          >
            +{game.xpReward} XP
          </span>
        </div>

        {isCompleted && (
          <div className="mt-2 flex items-center justify-center">
            <span className="text-xs bg-success/10 text-success px-2 py-1 rounded-full font-medium">
              ✓ Completed
            </span>
          </div>
        )}

        {playGameMutation.isPending && (
          <div className="mt-2 flex items-center justify-center">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary"></div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
