import { Link, useLocation } from "wouter";

export function MobileNavigation() {
  const [location] = useLocation();

  const navItems = [
    { path: "/", icon: "home", label: "Home" },
    { path: "/games", icon: "gamepad", label: "Games" },
    { path: "/analytics", icon: "chart-bar", label: "Progress" },
    { path: "/chat", icon: "robot", label: "AI Tutor" },
    { path: "/profile", icon: "user", label: "Profile" },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border lg:hidden z-50">
      <div className="grid grid-cols-5 py-2">
        {navItems.map((item) => (
          <Link key={item.path} href={item.path}>
            <button 
              className={`flex flex-col items-center py-2 transition-colors ${
                location === item.path ? "text-primary" : "text-muted-foreground"
              }`}
              data-testid={`nav-${item.label.toLowerCase()}`}
            >
              <i className={`fas fa-${item.icon} text-lg`}></i>
              <span className="text-xs mt-1">{item.label}</span>
            </button>
          </Link>
        ))}
      </div>
    </div>
  );
}
