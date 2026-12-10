'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { workshopTopics } from '@/data/workshop-topics';
import { useUIStore } from '@/stores/uiStore';

export default function Sidebar() {
  const pathname = usePathname();
  const { sidebarCollapsed, toggleSidebar } = useUIStore();

  return (
    <motion.aside
      animate={{ width: sidebarCollapsed ? 64 : 256 }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="bg-navy-800 border-r border-white/10 h-screen overflow-hidden flex flex-col flex-shrink-0"
    >
      {/* Header + Toggle */}
      <div className="border-b border-white/10 flex items-center">
        <Link href="/" className="flex-1 min-w-0 p-4">
          {sidebarCollapsed ? (
            <span className="text-lg font-bold text-accent-blue">W</span>
          ) : (
            <>
              <h1 className="text-lg font-bold text-accent-blue whitespace-nowrap">Workshop Visualiser</h1>
              <p className="text-xs text-white/40 mt-1 whitespace-nowrap">OpenAI API Workshop</p>
            </>
          )}
        </Link>
        <button
          onClick={toggleSidebar}
          className="p-2 mr-1 text-white/40 hover:text-white/80 transition-colors flex-shrink-0"
          title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          <motion.span
            animate={{ rotate: sidebarCollapsed ? 180 : 0 }}
            transition={{ type: 'spring', damping: 20 }}
            className="block text-sm"
          >
            ◀
          </motion.span>
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-2 overflow-y-auto overflow-x-hidden">
        {workshopTopics.map(topic => <details key={topic.id} open={!sidebarCollapsed && topic.lessons.some(l => l.href === pathname)}>
          <summary className="cursor-pointer font-semibold py-2" onClick={sidebarCollapsed ? (event) => { event.preventDefault(); toggleSidebar(); event.currentTarget.parentElement?.setAttribute('open', ''); } : undefined} title={topic.name}>{sidebarCollapsed ? ({ foundations: 'Fdn', 'api-basics': 'API', agents: 'Agt' }[topic.id]) : topic.name}</summary>
          <ul>{topic.lessons.map(lesson => <li key={lesson.href}><Link href={lesson.href} title={lesson.name} aria-current={pathname === lesson.href ? 'page' : undefined}
            className="block py-2 px-2 text-sm text-white/80 hover:bg-white/10">{lesson.name}</Link></li>)}</ul>
        </details>)}
      </nav>
      {!sidebarCollapsed && (
        <div className="p-4 border-t border-white/10 text-xs text-white/20 whitespace-nowrap">
          Built with Next.js + Framer Motion
        </div>
      )}
    </motion.aside>
  );
}
