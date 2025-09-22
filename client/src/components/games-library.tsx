import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useQuery } from "@tanstack/react-query";
import { GameCard } from "./game-card";
import { useState } from "react";
import type { Game } from "@shared/schema";

interface GamesLibraryProps {
  showAllGames?: boolean;
}

export function GamesLibrary({ showAllGames = false }: GamesLibraryProps) {
  const [subjectFilter, setSubjectFilter] = useState<string>("all");

  const { data: allGames = [], isLoading } = useQuery<Game[]>({
    queryKey: ["/api/games"],
  });

  const filteredGames = subjectFilter === "all" 
    ? allGames 
    : allGames.filter(game => game.subject === subjectFilter);

  const displayGames = showAllGames ? filteredGames : filteredGames.slice(0, 6);

  if (isLoading) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="animate-pulse space-y-4">
            <div className="h-6 bg-muted rounded w-1/3"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-32 bg-muted rounded"></div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle className="font-heading font-bold text-xl">
            Interactive STEM Games
          </CardTitle>
          <div className="flex space-x-2">
            <Select value={subjectFilter} onValueChange={setSubjectFilter}>
              <SelectTrigger className="w-32" data-testid="select-subject-filter">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Subjects</SelectItem>
                <SelectItem value="math">Mathematics</SelectItem>
                <SelectItem value="science">Science</SelectItem>
                <SelectItem value="technology">Technology</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" data-testid="games-grid">
          {displayGames.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>

        {!showAllGames && filteredGames.length > 6 && (
          <div className="mt-6 text-center">
            <Button variant="outline" data-testid="button-load-more">
              Load More Games
            </Button>
          </div>
        )}

        {displayGames.length === 0 && (
          <div className="text-center py-8">
            <p className="text-muted-foreground">No games found for the selected filter.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
