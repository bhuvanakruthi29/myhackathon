import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useUser } from "@/hooks/use-user";

export function NavigationHeader() {
  const { user } = useUser();

  return (
    <header className="bg-card shadow-sm border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo and Brand */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
              <i className="fas fa-atom text-primary-foreground text-lg"></i>
            </div>
            <div>
              <h1 className="font-heading font-bold text-xl text-primary">STEM Learn</h1>
              <p className="text-xs text-muted-foreground">Gamified Learning</p>
            </div>
          </div>

          {/* Navigation and Controls */}
          <div className="flex items-center space-x-4">
            {/* Offline Indicator */}
            <div className="flex items-center space-x-2 bg-success/10 px-3 py-1 rounded-full">
              <div className="w-2 h-2 bg-success rounded-full offline-indicator"></div>
              <span className="text-xs font-medium text-success">Online</span>
            </div>

            {/* Language Switcher */}
            <Select defaultValue="en">
              <SelectTrigger className="w-32" data-testid="select-language">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en">🇺🇸 English</SelectItem>
                <SelectItem value="es">🇪🇸 Español</SelectItem>
                <SelectItem value="fr">🇫🇷 Français</SelectItem>
                <SelectItem value="hi">🇮🇳 हिंदी</SelectItem>
              </SelectContent>
            </Select>

            {/* User Profile */}
            <div className="flex items-center space-x-3">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium" data-testid="text-user-name">
                  {user ? `${user.firstName} ${user.lastName}` : "Sarah Chen"}
                </p>
                <p className="text-xs text-muted-foreground" data-testid="text-user-role">
                  {user ? `Grade ${user.grade} Student` : "Grade 8 Student"}
                </p>
              </div>
              <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
                <i className="fas fa-user text-accent-foreground"></i>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
