import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

interface NavItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  href?: string;
  onClick?: () => void;
  active?: boolean;
}

interface GlassNavigationProps {
  items: NavItem[];
  className?: string;
  variant?: 'horizontal' | 'vertical';
}

export function GlassNavigation({
  items,
  className,
  variant = 'horizontal',
}: GlassNavigationProps) {
  return (
    <nav
      className={cn(
        'glass-subtle rounded-2xl p-1.5',
        variant === 'horizontal' ? 'flex items-center gap-1' : 'flex flex-col gap-1',
        className
      )}
    >
      {items.map((item) => (
        <NavButton key={item.id} item={item} />
      ))}
    </nav>
  );
}

function NavButton({ item }: { item: NavItem }) {
  const handleClick = () => {
    if (item.onClick) item.onClick();
  };

  return (
    <motion.button
      onClick={handleClick}
      className={cn(
        'relative px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300',
        'flex items-center gap-2',
        item.active
          ? 'text-white'
          : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
      )}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {item.active && (
        <motion.div
          layoutId="activeNav"
          className="absolute inset-0 bg-white/10 rounded-xl"
          transition={{
            type: 'spring',
            stiffness: 400,
            damping: 30,
          }}
        />
      )}
      <span className="relative z-10 flex items-center gap-2">
        {item.icon && <span className="w-4 h-4 opacity-80">{item.icon}</span>}
        {item.label}
      </span>
    </motion.button>
  );
}

interface GlassTabsProps {
  tabs: { id: string; label: string; badge?: number }[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
  className?: string;
}

export function GlassTabs({
  tabs,
  activeTab,
  onTabChange,
  className,
}: GlassTabsProps) {
  return (
    <div
      className={cn(
        'glass-subtle rounded-2xl p-1.5 inline-flex items-center gap-1',
        className
      )}
    >
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={cn(
            'relative px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300',
            activeTab === tab.id ? 'text-white' : 'text-slate-400 hover:text-slate-200'
          )}
        >
          {activeTab === tab.id && (
            <motion.div
              layoutId="activeTab"
              className="absolute inset-0 bg-white/10 rounded-xl"
              transition={{
                type: 'spring',
                stiffness: 400,
                damping: 30,
              }}
            />
          )}
          <span className="relative z-10 flex items-center gap-2">
            {tab.label}
            {tab.badge !== undefined && tab.badge > 0 && (
              <span className="bg-cyan-500/30 text-cyan-200 text-xs px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
                {tab.badge}
              </span>
            )}
          </span>
        </button>
      ))}
    </div>
  );
}
