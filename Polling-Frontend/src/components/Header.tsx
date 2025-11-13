import { NavLink } from 'react-router-dom';
import { SparklesIcon, PencilSquareIcon, ChartBarIcon } from '@heroicons/react/24/outline';

const Header = () => {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all duration-300 ${isActive
      ? 'bg-secondary text-text-dark shadow-lg'
      : 'text-gray-200 hover:bg-white/20 hover:text-white'
    }`;

  return (
    <header className="bg-slate-800 text-white shadow-2xl sticky top-0 z-50 border-secondary">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img src="/pmi.png" alt="Logo PMI" className="h-12 w-12 animate-bounce-slow" />
            <NavLink to="/" className="text-3xl font-black tracking-wider text-white hover:text-secondary transition-colors">
              PMI AWARDS
            </NavLink>
          </div>
          <div className="flex items-center space-x-2">
            <NavLink to="/" className={linkClass}>
              <SparklesIcon className="h-5 w-5" />
              Vote
            </NavLink>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
