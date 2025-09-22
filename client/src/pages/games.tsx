import { NavigationHeader } from "@/components/navigation-header";
import { MobileNavigation } from "@/components/mobile-navigation";
import { GamesLibrary } from "@/components/games-library";
import { useQuery } from "@tanstack/react-query";
import type { Game } from "@shared/schema";

export default function Games() {
  const { data: games = [], isLoading } = useQuery<Game[]>({
    queryKey: ["/api/games"],
  });

  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="mb-6">
          <h1 className="font-heading font-bold text-3xl text-primary mb-2">
            STEM Games Library
          </h1>
          <p className="text-muted-foreground">
            Explore interactive games across mathematics, science, and technology
          </p>
        </div>

        <GamesLibrary showAllGames={true} />
      </div>

      <MobileNavigation />
    </div>
  );
}
