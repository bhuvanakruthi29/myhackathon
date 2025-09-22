import { Card, CardContent } from "@/components/ui/card";
import { useUser } from "@/hooks/use-user";
import { useQuery } from "@tanstack/react-query";
import type { UserProgress, UserBadge, Badge } from "@shared/schema";

export function ProgressOverview() {
  const { user } = useUser();
  const currentUserId = user?.id || "demo-user";

  const { data: progress = [] } = useQuery<UserProgress[]>({
    queryKey: ["/api/users", currentUserId, "progress"],
  });

  const { data: userBadges = [] } = useQuery<(UserBadge & { badge: Badge })[]>({
    queryKey: ["/api/users", currentUserId, "badges"],
  });

  // Calculate subject progress
  const mathProgress = progress
    .filter(p => p.gameId === "1" || p.gameId === "5") // Algebra Quest, Geometry Master
    .reduce((sum, p) => sum + p.progress, 0) / 2 || 0;
  
  const scienceProgress = progress
    .filter(p => ["2", "4", "6"].includes(p.gameId)) // Chemistry Lab, Physics Playground, Life Sciences
    .reduce((sum, p) => sum + p.progress, 0) / 3 || 0;
  
  const techProgress = progress
    .filter(p => p.gameId === "3") // Code Builder
    .reduce((sum, p) => sum + p.progress, 0) / 1 || 0;

  const recentBadges = userBadges.slice(-3);

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
          <div>
            <h2 className="font-heading font-bold text-2xl text-primary mb-2">
              Welcome back, {user ? user.firstName : "Sarah"}! 🎓
            </h2>
            <p className="text-muted-foreground">Continue your STEM journey and earn more badges!</p>
          </div>
          <div className="flex items-center space-x-4 mt-4 sm:mt-0">
            <div className="text-center">
              <div className="text-2xl font-bold text-secondary" data-testid="text-user-points">
                {user?.points || 1247}
              </div>
              <div className="text-xs text-muted-foreground">Points</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-accent" data-testid="text-user-level">
                Level {user?.level || 8}
              </div>
              <div className="text-xs text-muted-foreground">Current Level</div>
            </div>
          </div>
        </div>

        {/* Progress Bars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-muted/30 rounded-lg p-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium">Mathematics</span>
              <span className="text-sm text-muted-foreground" data-testid="text-math-progress">
                {Math.round(mathProgress)}%
              </span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div 
                className="progress-bar h-2 rounded-full" 
                style={{ width: `${mathProgress}%` }}
              ></div>
            </div>
          </div>
          <div className="bg-muted/30 rounded-lg p-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium">Science</span>
              <span className="text-sm text-muted-foreground" data-testid="text-science-progress">
                {Math.round(scienceProgress)}%
              </span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div 
                className="progress-bar h-2 rounded-full" 
                style={{ width: `${scienceProgress}%` }}
              ></div>
            </div>
          </div>
          <div className="bg-muted/30 rounded-lg p-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium">Technology</span>
              <span className="text-sm text-muted-foreground" data-testid="text-tech-progress">
                {Math.round(techProgress)}%
              </span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div 
                className="progress-bar h-2 rounded-full" 
                style={{ width: `${techProgress}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Recent Badges */}
        <div className="flex items-center space-x-4">
          <span className="text-sm font-medium text-muted-foreground">Recent Badges:</span>
          <div className="flex space-x-3" data-testid="recent-badges">
            {recentBadges.length > 0 ? (
              recentBadges.map((userBadge, index) => (
                <div 
                  key={userBadge.id} 
                  className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    userBadge.badge.color === 'secondary' ? 'bg-secondary' :
                    userBadge.badge.color === 'accent' ? 'bg-accent' :
                    userBadge.badge.color === 'success' ? 'bg-success' : 'bg-primary'
                  } ${index === 0 ? 'badge-animation' : ''}`}
                  data-testid={`badge-${index}`}
                >
                  <i className={`fas fa-${userBadge.badge.icon} text-white`}></i>
                </div>
              ))
            ) : (
              <>
                <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center badge-animation">
                  <i className="fas fa-calculator text-secondary-foreground"></i>
                </div>
                <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center">
                  <i className="fas fa-microscope text-accent-foreground"></i>
                </div>
                <div className="w-12 h-12 bg-success rounded-full flex items-center justify-center">
                  <i className="fas fa-code text-success-foreground"></i>
                </div>
              </>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
