'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { 
  Sparkles, 
  Calendar, 
  Clock, 
  Users, 
  ArrowLeft, 
  AlertCircle, 
  Check, 
  Flame, 
  MapPin,
  Eye
} from 'lucide-react';
import { createEventSchema, CreateEventFormValues } from '@/lib/schemas/event';
import { apiFetch } from '@/lib/api';

export default function CreateEventPage() {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<CreateEventFormValues>({
    resolver: zodResolver(createEventSchema),
    defaultValues: {
      isTeamEvent: false,
      capacity: 100,
    },
  });

  const formValues = watch();

  async function onSubmit(data: CreateEventFormValues) {
    setServerError(null);
    try {
      await apiFetch('/api/events', {
        method: 'POST',
        body: JSON.stringify({
          ...data,
          startsAt: new Date(data.startsAt).toISOString(),
          endsAt: new Date(data.endsAt).toISOString(),
          registrationDeadline: new Date(data.registrationDeadline).toISOString(),
        }),
      });
      router.push('/organizer');
    } catch (err) {
      setServerError(err instanceof Error ? err.message : 'Failed to publish event');
    }
  }

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="pb-6 border-b border-white/10">
        <Link
          href="/organizer"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white mb-2 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Organizer HQ</span>
        </Link>
        <h1 className="text-3xl font-extrabold text-white tracking-tight flex items-center gap-2.5">
          <Sparkles className="w-7 h-7 text-indigo-400" />
          <span>Launch Campus Event</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Publish an event for your club or department. Once submitted, it enters the moderation queue for admin approval.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8 mt-8">
        {/* Form Container */}
        <div className="lg:col-span-2 glass-card rounded-3xl p-6 sm:p-8 border border-white/10">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            
            {/* Title */}
            <div>
              <label htmlFor="title" className="block text-xs font-bold text-slate-200 uppercase tracking-wider mb-2">
                Event Title *
              </label>
              <input
                id="title"
                type="text"
                placeholder="e.g. CodeForge Hackathon 2026, Neon EDM Night, Badminton Trophy"
                {...register('title')}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-indigo-500 transition-colors"
              />
              {errors.title && (
                <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errors.title.message}
                </p>
              )}
            </div>

            {/* Description */}
            <div>
              <label htmlFor="description" className="block text-xs font-bold text-slate-200 uppercase tracking-wider mb-2">
                Description & Schedule *
              </label>
              <textarea
                id="description"
                rows={4}
                placeholder="Give students all the details: rules, eligibility, prizes, snacks, and what to bring..."
                {...register('description')}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-indigo-500 transition-colors resize-none"
              />
              {errors.description && (
                <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errors.description.message}
                </p>
              )}
            </div>

            {/* Timings Grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="startsAt" className="block text-xs font-bold text-slate-200 uppercase tracking-wider mb-2">
                  Starts At *
                </label>
                <input
                  id="startsAt"
                  type="datetime-local"
                  {...register('startsAt')}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-white text-sm focus:outline-none focus:border-indigo-500 transition-colors"
                />
                {errors.startsAt && (
                  <p className="mt-1 text-xs text-rose-400">{errors.startsAt.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="endsAt" className="block text-xs font-bold text-slate-200 uppercase tracking-wider mb-2">
                  Ends At *
                </label>
                <input
                  id="endsAt"
                  type="datetime-local"
                  {...register('endsAt')}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-white text-sm focus:outline-none focus:border-indigo-500 transition-colors"
                />
                {errors.endsAt && (
                  <p className="mt-1 text-xs text-rose-400">{errors.endsAt.message}</p>
                )}
              </div>
            </div>

            {/* Deadline & Capacity */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="registrationDeadline" className="block text-xs font-bold text-slate-200 uppercase tracking-wider mb-2">
                  RSVP Deadline *
                </label>
                <input
                  id="registrationDeadline"
                  type="datetime-local"
                  {...register('registrationDeadline')}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-white text-sm focus:outline-none focus:border-indigo-500 transition-colors"
                />
                {errors.registrationDeadline && (
                  <p className="mt-1 text-xs text-rose-400">{errors.registrationDeadline.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="capacity" className="block text-xs font-bold text-slate-200 uppercase tracking-wider mb-2">
                  Attendee / Squad Capacity *
                </label>
                <input
                  id="capacity"
                  type="number"
                  min={1}
                  {...register('capacity')}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-white text-sm focus:outline-none focus:border-indigo-500 transition-colors"
                />
                {errors.capacity && (
                  <p className="mt-1 text-xs text-rose-400">{errors.capacity.message}</p>
                )}
              </div>
            </div>

            {/* Squad Event Switch */}
            <div className="p-4 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-between">
              <div>
                <span className="text-sm font-bold text-white block">Team / Squad Event</span>
                <span className="text-xs text-slate-400">
                  Enable if students must form squads to participate together (e.g. Hackathons, Relay, Esports).
                </span>
              </div>
              <input
                id="isTeamEvent"
                type="checkbox"
                {...register('isTeamEvent')}
                className="w-5 h-5 rounded accent-indigo-600 cursor-pointer"
              />
            </div>

            {serverError && (
              <div className="p-4 rounded-2xl bg-rose-950/40 border border-rose-500/30 text-rose-300 text-sm flex items-center gap-2">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <span>{serverError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 px-6 rounded-2xl gradient-button text-sm font-bold shadow-lg shadow-indigo-600/30 transition-all disabled:opacity-50"
            >
              {isSubmitting ? 'Publishing Event...' : 'Submit Event for Moderation'}
            </button>
          </form>
        </div>

        {/* Live Preview Card */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-wider">
            <Eye className="w-4 h-4 text-indigo-400" />
            <span>Student Preview Card</span>
          </div>

          <div className="glass-card rounded-3xl p-6 border border-indigo-500/30 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>

            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-[11px] font-bold px-2.5 py-1 rounded-full badge-cyan">
                Campus Preview
              </span>
              {formValues.isTeamEvent ? (
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-full badge-squad flex items-center gap-1">
                  <Users className="w-3 h-3" />
                  Squad Event
                </span>
              ) : (
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-full badge-live">
                  Solo RSVP
                </span>
              )}
            </div>

            <h3 className="text-xl font-bold text-white mb-2 line-clamp-2">
              {formValues.title ? String(formValues.title) : 'Your Event Title Will Appear Here'}
            </h3>

            <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed mb-4">
              {formValues.description
                ? String(formValues.description)
                : 'Description and rules written by you will preview live here for students...'}
            </p>

            <div className="pt-4 border-t border-white/5 space-y-2 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                <span>
                  {formValues.startsAt
                    ? new Date(String(formValues.startsAt)).toLocaleString()
                    : 'Set start date'}
                </span>
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className="text-[11px]">Campus Venue</span>
                <span className="text-[11px] font-bold text-slate-200">
                  Cap: {String(formValues.capacity ?? 100)}
                </span>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-white/5">
              <div className="w-full py-2 rounded-xl bg-white/5 border border-white/10 text-center text-xs text-slate-500 font-semibold">
                Register FastPass (Active upon approval)
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}