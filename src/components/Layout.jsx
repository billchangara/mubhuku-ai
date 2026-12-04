import { Home as HomeIcon, BookOpen, TrendingUp } from "lucide-react";

export default function Layout({ tab, setTab, children }) {
  const tabs = [
    { id: "home", label: "Home", Icon: HomeIcon },
    { id: "books", label: "Books", Icon: BookOpen },
    { id: "grow", label: "Grow", Icon: TrendingUp },
  ];

  return (
    <div className="min-h-screen bg-surface flex justify-center">
      <div className="w-full max-w-md min-h-screen flex flex-col bg-surface">
        <header className="bg-econet text-white px-4 pt-6 pb-4 sticky top-0 z-10 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center font-bold text-lg">
              M
            </div>
            <div>
              <div className="text-sm font-semibold leading-tight">Mubhuku AI</div>
              <div className="text-xs opacity-70 leading-tight">Your AI Accounting Clerk</div>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto pb-24">{children}</main>

        <nav className="fixed bottom-0 left-0 right-0 flex justify-center">
          <div className="w-full max-w-md bg-white border-t border-gray-100 flex shadow-lg">
            {tabs.map(({ id, label, Icon }) => {
              const active = tab === id;
              return (
                <button
                  key={id}
                  onClick={() => setTab(id)}
                  className={`flex-1 flex flex-col items-center gap-1 py-3 transition-colors ${
                    active ? "text-econet" : "text-gray-400"
                  }`}
                >
                  <Icon size={22} strokeWidth={active ? 2.5 : 2} />
                  <span className={`text-xs ${active ? "font-semibold" : "font-medium"}`}>{label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
}