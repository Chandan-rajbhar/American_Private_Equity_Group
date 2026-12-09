import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Bell, CheckCheck, Search, Sparkles } from 'lucide-react';
import { BottomSheet, Button, Card, SampleBadge, SkeletonCard } from '../components/UI';
import { useApp } from '../context/AppContext';

const FILTERS = ['All', 'Unread', 'Firm Notice', 'Operations', 'Portal'];

export function UpdatesPage() {
  const {
    updates,
    readIds,
    unreadCount,
    updatesLoading,
    markAsRead,
    toggleRead,
    markAllRead,
  } = useApp();

  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All');
  const [selectedUpdate, setSelectedUpdate] = useState(null);

  const filtered = useMemo(() => {
    return updates.filter((item) => {
      const matchesFilter =
        filter === 'All' ||
        (filter === 'Unread' ? !readIds[item.id] : item.category === filter);
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesFilter && matchesQuery;
    });
  }, [updates, readIds, filter, query]);

  const handleOpenUpdate = (item) => {
    markAsRead(item.id);
    setSelectedUpdate(item);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-4"
    >
      {/* Top sample indicator + mark all read */}
      <div className="flex items-center justify-between gap-2">
        <SampleBadge label="Sample Updates Feed" />
        {unreadCount > 0 && (
          <button
            type="button"
            onClick={markAllRead}
            className="inline-flex items-center gap-1 text-xs font-bold text-[#1E4962] hover:underline"
          >
            <CheckCheck className="h-3.5 w-3.5" />
            <span>Mark all read</span>
          </button>
        )}
      </div>

      {/* Search input */}
      <div className="relative">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search updates or notices…"
          className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm text-[#1B1B1B] placeholder:text-slate-400 focus:border-[#1E4962] focus:outline-none"
        />
      </div>

      {/* Filter pills */}
      <div className="flex gap-2 overflow-x-auto pb-1 mobile-scroll">
        {FILTERS.map((item) => {
          const active = filter === item;
          return (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                active
                  ? 'bg-[#123244] text-white'
                  : 'border border-slate-200 bg-white text-[#595959] hover:border-[#BAC6D1]'
              }`}
            >
              {item}
              {item === 'Unread' && unreadCount > 0 ? ` (${unreadCount})` : ''}
            </button>
          );
        })}
      </div>

      {/* Update list */}
      {updatesLoading ? (
        <div className="space-y-3">
          <SkeletonCard lines={3} />
          <SkeletonCard lines={3} />
        </div>
      ) : filtered.length === 0 ? (
        <Card className="py-10 text-center">
          <Bell className="mx-auto h-8 w-8 text-slate-300" />
          <p className="mt-2 text-sm font-bold text-[#123244]">No matching updates</p>
          <p className="mt-1 text-xs text-[#595959]">
            Try clearing your search or switching the category filter.
          </p>
        </Card>
      ) : (
        <div className="space-y-3">
          {filtered.map((item) => {
            const isRead = Boolean(readIds[item.id]);
            return (
              <Card
                key={item.id}
                interactive
                onClick={() => handleOpenUpdate(item)}
                className={`transition-colors ${
                  !isRead ? 'border-l-4 border-l-[#123244] bg-white' : 'bg-white/85'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {!isRead && (
                      <span
                        aria-label="Unread"
                        className="h-2 w-2 rounded-full bg-[#1E4962]"
                      />
                    )}
                    <span className="rounded-md bg-[#EBF2F7] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#123244]">
                      {item.category}
                    </span>
                  </div>
                  <span className="text-[11px] font-medium text-slate-400">{item.date}</span>
                </div>

                <h3 className="mt-2 text-[15px] font-bold leading-snug text-[#123244]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#595959]">{item.summary}</p>
              </Card>
            );
          })}
        </div>
      )}

      {/* Detail Bottom Sheet */}
      <BottomSheet
        open={Boolean(selectedUpdate)}
        onClose={() => setSelectedUpdate(null)}
        title={selectedUpdate?.title}
        subtitle={
          selectedUpdate ? `${selectedUpdate.category} · ${selectedUpdate.date}` : ''
        }
      >
        {selectedUpdate && (
          <div className="space-y-4">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F8FB] px-3 py-1 text-[11px] font-bold text-[#1E4962]">
              <Sparkles className="h-3 w-3" />
              Sample Demonstration Content
            </div>

            <div className="space-y-3 text-sm leading-relaxed text-[#334155]">
              {selectedUpdate.content.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-2">
              <Button
                variant="secondary"
                onClick={() => {
                  toggleRead(selectedUpdate.id);
                  setSelectedUpdate(null);
                }}
              >
                {readIds[selectedUpdate.id] ? 'Mark as Unread' : 'Mark as Read'}
              </Button>
            </div>
          </div>
        )}
      </BottomSheet>
    </motion.div>
  );
}
