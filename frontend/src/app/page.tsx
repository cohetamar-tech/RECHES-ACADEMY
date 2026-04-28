'use client';
import { useState, useEffect } from 'react';
import { GraduationCap } from 'lucide-react';
import RoleSelection from '@/components/RoleSelection';
import SystemsGrid, { type SystemItem, SYSTEMS } from '@/components/SystemsGrid';
import ContentViewer from '@/components/ContentViewer';
import SearchBar from '@/components/SearchBar';
import SearchResults from '@/components/SearchResults';
import { type SearchResult } from '@/lib/searchIndex';

type UserType = 'משרד' | 'ספק';
type View = 'role' | 'search' | 'systems' | 'content';

export default function Home() {
  const [view, setView] = useState<View>('role');
  const [userType, setUserType] = useState<UserType>('משרד');
  const [selectedSystem, setSelectedSystem] = useState<SystemItem | null>(null);
  const [initialTab, setInitialTab] = useState<'overview' | 'faults' | 'login'>('overview');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [view]);

  const handleRoleSelect = (role: UserType) => {
    setUserType(role);
    setView('systems');
  };

  const handleSystemSelect = (system: SystemItem) => {
    setSelectedSystem(system);
    setInitialTab('overview');
    setView('content');
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setView('search');
  };

  const handleSearchNavigate = (result: SearchResult) => {
    const system = SYSTEMS.find((s) => s.id === result.systemId);
    if (system) {
      setSelectedSystem(system);
      setInitialTab(result.tab);
      setView('content');
    }
  };

  const handleReset = () => {
    setView('role');
    setSelectedSystem(null);
  };

  return (
    <div
      className="min-h-screen flex flex-col"
      dir="rtl"
      style={{
        backgroundImage: `
          radial-gradient(at 0% 0%, hsla(253,16%,7%,1) 0, transparent 50%),
          radial-gradient(at 50% 0%, hsla(225,39%,30%,1) 0, transparent 50%),
          radial-gradient(at 100% 0%, hsla(339,49%,30%,1) 0, transparent 50%)
        `,
        backgroundSize: '100% 100vh',
        backgroundAttachment: 'fixed',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* Header */}
      <header className="text-white pt-4 pb-4">
        <div className="container mx-auto px-6 py-4 grid grid-cols-3 items-center">
          {/* ימין — לוגו */}
          <div className="flex justify-start">
            <img
              src="/minhal harechesh logo.png"
              alt="מינהל הרכש"
              className="h-14 w-auto object-contain cursor-pointer"
              onClick={handleReset}
            />
          </div>

          {/* מרכז — כותרת */}
          <div className="text-center cursor-pointer" onClick={handleReset}>
            <h1 className="text-4xl font-black tracking-tight">אקדמיית הרכש</h1>
            <p className="text-blue-100 text-base font-medium opacity-80">פורטל למידה אינטראקטיבי</p>
          </div>

          {/* שמאל — תמיכה */}
          <div className="flex justify-end">
            <div className="hidden md:flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-sm border border-white/10 text-white">
              <span className="text-sm">תמיכה בהזדהות לאומית:</span>
              <span className="text-white text-lg font-bold">1299</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="flex-grow container mx-auto px-4 py-3 relative z-10 flex flex-col">
        {view === 'role' && (
          <>
            <div className="mb-8 fade-in-up">
              <SearchBar onSearch={handleSearch} />
            </div>
            <RoleSelection onSelect={handleRoleSelect} />
          </>
        )}
        {view === 'search' && (
          <SearchResults
            query={searchQuery}
            onNavigate={handleSearchNavigate}
            onBack={() => setView('role')}
          />
        )}
        {view === 'systems' && (
          <SystemsGrid
            userType={userType}
            onSelect={handleSystemSelect}
            onBack={() => setView('role')}
          />
        )}
        {view === 'content' && selectedSystem && (
          <ContentViewer
            system={selectedSystem}
            userType={userType}
            onBack={() => setView('systems')}
            initialTab={initialTab}
          />
        )}
      </main>

      <footer className="text-center py-8 text-slate-400 text-sm font-medium relative z-10">
        <p>אקדמיית הרכש הממשלתית &copy; 2026</p>
      </footer>
    </div>
  );
}
