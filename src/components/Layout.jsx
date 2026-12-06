import { Home as HomeIcon, BookOpen, TrendingUp, Camera, Globe } from "lucide-react";
import { motion } from "motion/react";
import { T } from "../lib/i18n.js";

export default function Layout({
  tab,
  setTab,
  isEmpty,
  onLoadDemo,
  onReset,
  lang,
  onChangeLanguage,
  children,
}) {
  const app = (T[lang] || T.en).app;
  const tabs = [
    { id: "home", label: app.home, Icon: HomeIcon },
    { id: "books", label: app.books, Icon: BookOpen },
    { id: "grow", label: app.grow, Icon: TrendingUp },
  ];
  return (
    <div className="min-h-screen bg-surface">
      {/* ===== DESKTOP SIDEBAR (hidden on <1024px) ===== */}
      <aside className="hidden lg:flex fixed inset-y-0 left-0 w-64 bg-econet text-white flex-col z-20 shadow-xl">
        {/* Logo */}
        <div className="flex items-center gap-3 px-5 py-6 border-b border-white/10">
          <div className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center font-bold text-lg">
            M
          </div>
          <div className="flex-1">
            <div className="text-sm font-semibold leading-tight">Mubhuku AI</div>
            <div className="text-xs opacity-70 leading-tight">
              {app.tagline}
            </div>
            <button
              onClick={onChangeLanguage}
              className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center hover:bg-white/20"
              aria-label={app.changeLanguage}
              title={app.changeLanguage}
            >
              <Globe size={17} />
            </button>
          </div>
        </div>

        {/* Scan CTA */}
        <div className="px-3 py-4">
          <button
            onClick={() => setTab("home")}
            className="w-full bg-white text-econet font-semibold py-3 rounded-xl flex items-center justify-center gap-2 active:scale-95 transition-transform"
          >
            <Camera size={18} /> {app.scanBook}
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-2">
          {tabs.map(({ id, label, Icon }) => {
            const active = tab === id;
            return (
              <button
                key={id}
                onClick={() => setTab(id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl mb-1 transition-colors ${
                  active
                    ? "bg-white/15 text-white"
                    : "text-white/70 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon size={20} strokeWidth={active ? 2.5 : 2} />
                <span className={`text-sm ${active ? "font-semibold" : "font-medium"}`}>
                  {label}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Demo controls footer */}
        <div className="px-5 py-4 border-t border-white/10">
          <div className="text-[10px] uppercase tracking-wider text-white/40 font-semibold mb-2">
            {app.demoControls}
          </div>
          {isEmpty ? (
            <button
              onClick={onLoadDemo}
              className="text-xs text-white/70 hover:text-white underline underline-offset-2"
            >
              {app.loadDemo}
            </button>
          ) : (
            <button
              onClick={onReset}
              className="text-xs text-white/70 hover:text-white underline underline-offset-2"
            >
              {app.resetAll}
            </button>
          )}
        </div>
      </aside>

      {/* ===== CONTENT AREA (shifts right on desktop) ===== */}
      <div className="lg:pl-64">
        {/* Mobile header (hidden on >=1024px) */}
        <header className="lg:hidden bg-econet text-white px-4 pt-6 pb-4 sticky top-0 z-10 shadow-sm">
          <div className="max-w-md mx-auto flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center font-bold text-lg">
              M
            </div>
            <div>
              <div className="text-sm font-semibold leading-tight">Mubhuku AI</div>
              <div className="text-xs opacity-70 leading-tight">
                {app.tagline}
              </div>
            </div>
            <button
              onClick={onChangeLanguage}
              className="ml-auto w-9 h-9 rounded-full bg-white/15 flex items-center justify-center hover:bg-white/20"
              aria-label={app.changeLanguage}
              title={app.changeLanguage}
            >
              <Globe size={18} />
            </button>
          </div>
        </header>

        {/* Main content */}
        <main className="pb-24 lg:pb-8">
          <div className="max-w-md mx-auto lg:max-w-7xl lg:mx-auto lg:p-8">
            {children}
          </div>
        </main>
      </div>

      {/* ===== MOBILE BOTTOM NAV (hidden on >=1024px) ===== */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 shadow-lg z-20">
        <div className="max-w-md mx-auto flex">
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
                <span className={`text-xs ${active ? "font-semibold" : "font-medium"}`}>
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}