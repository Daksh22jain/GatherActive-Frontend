'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { 
  Sparkles, 
  Calendar, 
  QrCode, 
  Plus, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  Flame, 
  Users, 
  ArrowRight,
  TrendingUp,
  LayoutDashboard
} from 'lucide-react';
import { apiFetch } from '@/lib/api';

interface MyEvent {
  id: string;
  title: string;
  status: 'DRAFT' | 'PENDING_APPROVAL' | 'APPROVED' | 'REJECTED' | 'CANCELLED' | 'COMPLETED';
  startsAt: string;
  endsAt: string;
  capacity: number;
}

export default function OrganizerDashboard() {
  const [events, setEvents] = useState<MyEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const data = await apiFetch<MyEvent[]>('/api/events/mine');
        setEvents(data || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load organizer events');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const approvedCount = events.filter((e) => e.status === 'APPROVED').length;
  const pendingCount = events.filter((e) => e.status === 'PENDING_APPROVAL').length;

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-2">
            <LayoutDashboard className="w-4 h-4 text-indigo-400" />
            <span>Club Lead & Organizer Command Center</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Organizer HQ
          </h1>
          <p className="text-sm text-slate-400 mt-1 max-w-xl">
            Launch campus events, track registrations, verify attendance, and run high-speed QR check-in stations.
          </p>
        </div>

        <Link
          href="/organizer/events/new"
          className="px-6 py-3 rounded-2xl gradient-button text-xs font-bold flex items-center gap-2 self-start md:self-auto shadow-lg shadow-indigo-600/30 group"
        >
          <Plus className="w-4 h-4 transition-transform group-hover:rotate-90 duration-200" />
          <span>Launch New Event</span>
        </Link>
      </div>

      {/* Analytics Ticker */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8">
        <div className="glass-card p-5 rounded-2xl border border-white/10">
          <div className="text-xs text-slate-400 font-medium">Total Events Hosted</div>
          <div className="text-2xl sm:text-3xl font-black text-white mt-1">
            {loading ? '...' : events.length}
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-white/10">
          <div className="text-xs text-emerald-400 font-medium flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            Approved & Live
          </div>
          <div className="text-2xl sm:text-3xl font-black text-emerald-400 mt-1">
            {loading ? '...' : approvedCount}
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-white/10">
          <div className="text-xs text-amber-400 font-medium flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            Awaiting Admin Review
          </div>
          <div className="text-2xl sm:text-3xl font-black text-amber-400 mt-1">
            {loading ? '...' : pendingCount}
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-white/10">
          <div className="text-xs text-indigo-400 font-medium flex items-center gap-1">
            <QrCode className="w-3.5 h-3.5" />
            QR Check-in Station
          </div>
          <div className="text-sm font-bold text-slate-200 mt-2">
            Instant Camera & Barcode Scan Ready
          </div>
        </div>
      </div>

      {/* Events Listing */}
      <div className="mt-10">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <span>Your Managed Events</span>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-white/10 text-slate-300">
              {events.length}
            </span>
          </h2>
        </div>

        {error && (
          <div className="p-4 rounded-2xl bg-rose-950/40 border border-rose-500/30 text-rose-300 text-sm flex items-center gap-2 mb-6">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-24 rounded-2xl glass-card animate-shimmer"></div>
            ))}
          </div>
        ) : events.length === 0 ? (
          <div className="text-center py-20 glass-card rounded-3xl border border-white/10">
            <Calendar className="w-12 h-12 text-slate-600 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-white">No events published yet</h3>
            <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
              Ready to host an event for your club or college department? Launch your first event now!
            </p>
            <Link
              href="/organizer/events/new"
              className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl gradient-button text-xs font-bold"
            >
              <Plus className="w-4 h-4" />
              <span>Create First Event</span>
            </Link>
          </div>
        ) : (
          <div className="space-y-3.5">
            {events.map((event) => {
              const isApproved = event.status === 'APPROVED';
              const isPending = event.status === 'PENDING_APPROVAL';

              return (
                <div
                  key={event.id}
                  className="glass-card glass-card-hover rounded-2xl p-5 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-bold text-white">{event.title}</h3>
                      {isApproved ? (
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full badge-live flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" />
                          LIVE & APPROVED
                        </span>
                      ) : isPending ? (
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full badge-warning flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          IN ADMIN QUEUE
                        </span>
                      ) : (
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-white/10">
                          {event.status}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                        <span>{new Date(event.startsAt).toLocaleString()}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-purple-400" />
                        <span>Max Capacity: {event.capacity} attendees</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 self-end sm:self-auto">
                    {isApproved && (
                      <Link
                        href={`/organizer/events/${event.id}/checkin`}
                        className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold flex items-center gap-2 shadow-md shadow-emerald-600/20 transition-all"
                      >
                        <QrCode className="w-4 h-4" />
                        <span>Open Check-in Station</span>
                      </Link>
                    )}

                    <Link
                      href="/events"
                      className="px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white text-xs font-medium transition-colors"
                    >
                      View in Directory
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}