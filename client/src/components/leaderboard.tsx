import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { useUser } from "@/hooks/use-user";

export function Leaderboard() {
  const { user } = useUser();
  const currentGrade = user?.grade || 8;

  const { data: analytics } = useQuery<any>({
    queryKey: ["/api/analytics/class", currentGrade],
  });

  // Sort students by points for leaderboard
  const leaderboard = analytics?.students
    ? [...analytics.students]
        .sort((a, b) => b.points - a.points)
        .slice(0, 5)
    : [];

  // Mock data if no real data available
  const mockLeaderboard = [
    { id: "1", firstName: "Anna", lastName: "Patel", points: 1586 },
    { id: "2", firstName: "Sarah", lastName: "Chen", points: 1247 },
    { id: "3", firstName: "Mike", lastName: "Johnson", points: 952 },
  ];

  const displayLeaderboard = leaderboard.length > 0 ? leaderboard : mockLeaderboard;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-heading font-semibold">Class Leaderboard</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3" data-testid="leaderboard-list">
          {displayLeaderboard.map((student, index) => (
            <div key={student.id} className="flex items-center justify-between" data-testid={`leaderboard-item-${index}`}>
              <div className="flex items-center space-x-3">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                  index === 0 ? 'bg-secondary' : 'bg-muted'
                }`}>
                  <span className={`text-xs font-bold ${
                    index === 0 ? 'text-secondary-foreground' : 'text-muted-foreground'
                  }`}>
                    {index + 1}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium" data-testid={`text-student-name-${index}`}>
                    {student.firstName} {student.lastName}
                  </p>
                  <p className="text-xs text-muted-foreground" data-testid={`text-student-points-${index}`}>
                    {student.points} pts
                  </p>
                </div>
              </div>
              {index === 0 && (
                <i className="fas fa-crown text-secondary" data-testid="icon-crown"></i>
              )}
              {index > 0 && index <= 2 && (
                <i className="fas fa-medal text-muted-foreground" data-testid={`icon-medal-${index}`}></i>
              )}
            </div>
          ))}
        </div>
        
        <Button 
          variant="ghost" 
          className="w-full mt-4 text-sm text-accent hover:text-accent/80 transition-colors"
          data-testid="button-view-full-leaderboard"
        >
          View Full Leaderboard
        </Button>
      </CardContent>
    </Card>
  );
}
