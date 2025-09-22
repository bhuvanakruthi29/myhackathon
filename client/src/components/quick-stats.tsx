import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useUser } from "@/hooks/use-user";
import { useQuery } from "@tanstack/react-query";
import type { UserProgress } from "@shared/schema";

export function QuickStats() {
  const { user } = useUser();
  const currentUserId = user?.id || "demo-user";

  const { data: progress = [] } = useQuery<UserProgress[]>({
    queryKey: ["/api/users", currentUserId, "progress"],
  });

  // Calculate stats from progress data
  const gamesPlayed = progress.length;
  const totalTimeSpent = progress.reduce((sum, p) => sum + p.timeSpent, 0);
  const completedGames = progress.filter(p => p.completed).length;
  const streak = user?.streak || 7;

  const formatTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-heading font-semibold">This Week</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <i className="fas fa-fire text-secondary"></i>
              <span className="text-sm">Streak</span>
            </div>
            <span className="font-semibold" data-testid="text-streak">
              {streak} days
            </span>
          </div>
          
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <i className="fas fa-gamepad text-accent"></i>
              <span className="text-sm">Games Played</span>
            </div>
            <span className="font-semibold" data-testid="text-games-played">
              {gamesPlayed}
            </span>
          </div>
          
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <i className="fas fa-clock text-primary"></i>
              <span className="text-sm">Time Studied</span>
            </div>
            <span className="font-semibold" data-testid="text-time-studied">
              {formatTime(totalTimeSpent)}
            </span>
          </div>
          
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <i className="fas fa-trophy text-secondary"></i>
              <span className="text-sm">Achievements</span>
            </div>
            <span className="font-semibold" data-testid="text-achievements">
              {completedGames}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
