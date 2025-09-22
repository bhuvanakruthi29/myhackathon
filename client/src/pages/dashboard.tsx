import { NavigationHeader } from "@/components/navigation-header";
import { MobileNavigation } from "@/components/mobile-navigation";
import { ProgressOverview } from "@/components/progress-overview";
import { GamesLibrary } from "@/components/games-library";
import { AIChatbot } from "@/components/ai-chatbot";
import { QuickStats } from "@/components/quick-stats";
import { Leaderboard } from "@/components/leaderboard";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Content Area */}
          <div className="lg:col-span-3 space-y-6">
            <ProgressOverview />
            <GamesLibrary />
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <AIChatbot />
            <QuickStats />
            <Leaderboard />
          </div>
        </div>
      </div>

      <MobileNavigation />
    </div>
  );
}
