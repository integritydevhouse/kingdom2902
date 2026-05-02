import React from 'react';
import { Star, Calendar, Bell } from 'lucide-react';

function generateGoogleCalendarUrl(): string {
  const alarmTime = new Date('2026-01-09T14:31:00Z');
  const endTime = new Date('2026-01-09T18:31:00Z');

  const formatDate = (date: Date) => date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: '[NOM] King\'s Land Opens!',
    dates: `${formatDate(alarmTime)}/${formatDate(endTime)}`,
    details: 'King\'s Land is our moment to shine and claim the star!\n\n3v3 KL Battle\nBe ready 1 hour before!\n\nKingdom #2902 - NOM Alliance',
    location: 'King\'s Land'
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export default function BattleCalendar() {
  return (
    <section id="calendar" className="py-12 px-4 bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="max-w-4xl mx-auto">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-amber-500/10 via-yellow-500/5 to-orange-500/10 border border-amber-500/30 p-8 md:p-10">
          <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

          <div className="relative z-10">
            <div className="flex items-center justify-center gap-2 mb-6">
              <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
              <span className="text-amber-400 text-sm font-bold uppercase tracking-widest">King's Land</span>
              <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-4">
              Our Moment to <span className="text-yellow-400">Shine</span> and Claim the Star
            </h2>

            <p className="text-slate-300 text-center text-lg mb-8 max-w-2xl mx-auto">
              We are preparing for a <span className="text-amber-400 font-semibold">3v3 KL</span> starting in 3 days.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <div className="flex items-center gap-3 bg-slate-800/60 backdrop-blur-sm px-6 py-4 rounded-xl border border-slate-700/50">
                <Calendar className="w-5 h-5 text-amber-400" />
                <div>
                  <div className="text-xs text-slate-400 uppercase tracking-wider">KL Opens</div>
                  <div className="text-white font-bold">January 9th, 15:31 UTC</div>
                </div>
              </div>

              <a
                href={generateGoogleCalendarUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-6 py-4 bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-slate-900 rounded-xl font-bold transition-all duration-200 shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 hover:scale-105"
              >
                <Bell className="w-5 h-5" />
                <span>Set Alarm (1hr before)</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
