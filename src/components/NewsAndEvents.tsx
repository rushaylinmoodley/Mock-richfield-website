import React, { useState } from 'react';
import { NewsArticle, UniversityEvent } from '../types';
import { 
  Newspaper, 
  Calendar, 
  Clock, 
  MapPin, 
  ArrowRight, 
  CheckCircle2, 
  X,
  Share2
} from 'lucide-react';

interface NewsAndEventsProps {
  news: NewsArticle[];
  events: UniversityEvent[];
  darkMode: boolean;
}

export const NewsAndEvents: React.FC<NewsAndEventsProps> = ({
  news,
  events,
  darkMode
}) => {
  const [selectedTab, setSelectedTab] = useState<'news' | 'events'>('news');
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);
  const [rsvpEvent, setRsvpEvent] = useState<UniversityEvent | null>(null);
  const [rsvpSubmitted, setRsvpSubmitted] = useState(false);

  const handleRSVP = (e: React.FormEvent) => {
    e.preventDefault();
    setRsvpSubmitted(true);
    setTimeout(() => {
      setRsvpSubmitted(false);
      setRsvpEvent(null);
    }, 2000);
  };

  return (
    <section id="news-events-section" className={`py-16 transition-colors font-sans ${
      darkMode ? 'bg-slate-950 text-white' : 'bg-white text-slate-900'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header with Tab Switcher */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-12 border-b border-slate-200 dark:border-slate-800 pb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/10 text-sky-600 dark:text-sky-400 font-bold text-xs uppercase tracking-wider border border-sky-500/20 mb-2">
              <Newspaper className="w-3.5 h-3.5" /> Campus Life & Research
            </div>
            <h2 className="text-3xl font-extrabold font-serif">
              Latest News & Upcoming Events
            </h2>
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
            <button
              onClick={() => setSelectedTab('news')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                selectedTab === 'news'
                  ? 'bg-blue-600 text-white shadow'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Latest Articles ({news.length})
            </button>

            <button
              onClick={() => setSelectedTab('events')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                selectedTab === 'events'
                  ? 'bg-blue-600 text-white shadow'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Upcoming Events ({events.length})
            </button>
          </div>
        </div>

        {/* NEWS TAB CONTENT */}
        {selectedTab === 'news' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {news.map((item) => (
              <div
                key={item.id}
                className="rounded-3xl border overflow-hidden transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between glass-card"
              >
                <div>
                  <div className="relative h-48 overflow-hidden">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                    <span className="absolute top-3 left-3 bg-sky-500 text-slate-950 font-bold text-[10px] uppercase px-2.5 py-0.5 rounded-full">
                      {item.category}
                    </span>
                  </div>

                  <div className="p-6 space-y-3">
                    <div className="flex items-center gap-3 text-[11px] text-slate-400">
                      <span>{item.date}</span>
                      <span>•</span>
                      <span>{item.readTime}</span>
                    </div>

                    <h3 className="text-lg font-bold font-serif leading-snug">
                      {item.title}
                    </h3>

                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-3">
                      {item.summary}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <button
                    onClick={() => setSelectedArticle(item)}
                    className="text-xs font-bold text-sky-600 dark:text-sky-400 hover:underline flex items-center gap-1"
                  >
                    <span>Read Full Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* EVENTS TAB CONTENT */}
        {selectedTab === 'events' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {events.map((ev) => (
              <div
                key={ev.id}
                className="rounded-3xl border overflow-hidden transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between glass-card"
              >
                <div>
                  <div className="relative h-48 overflow-hidden">
                    <img src={ev.image} alt={ev.title} className="w-full h-full object-cover" />
                    <span className="absolute top-3 left-3 bg-amber-400 text-slate-950 font-extrabold text-[10px] uppercase px-2.5 py-0.5 rounded-full">
                      {ev.type}
                    </span>
                  </div>

                  <div className="p-6 space-y-3 text-xs">
                    <div className="flex items-center gap-2 font-bold text-sky-500">
                      <Calendar className="w-4 h-4" />
                      <span>{ev.date}</span>
                    </div>

                    <h3 className="text-lg font-bold font-serif text-slate-900 dark:text-white leading-snug">
                      {ev.title}
                    </h3>

                    <p className="text-slate-500 line-clamp-2">{ev.description}</p>

                    <div className="space-y-1 text-slate-400 pt-2 border-t border-slate-200 dark:border-slate-800">
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-sky-400" />
                        <span>{ev.time}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-rose-400" />
                        <span>{ev.location}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <button
                    onClick={() => setRsvpEvent(ev)}
                    className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow transition-all"
                  >
                    RSVP / Reserve Free Spot
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>

      {/* RSVP Event Modal */}
      {rsvpEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className={`p-6 sm:p-8 rounded-3xl border shadow-2xl max-w-md w-full space-y-4 ${
            darkMode ? 'bg-slate-900 text-white border-slate-800' : 'bg-white text-slate-900 border-slate-200'
          }`}>
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="text-base font-bold font-serif">RSVP for {rsvpEvent.type}</h3>
              <button onClick={() => setRsvpEvent(null)}><X className="w-5 h-5 text-slate-400" /></button>
            </div>

            {rsvpSubmitted ? (
              <div className="py-6 text-center text-emerald-500 space-y-2">
                <CheckCircle2 className="w-12 h-12 mx-auto" />
                <div className="font-bold text-sm">RSVP Confirmed!</div>
                <p className="text-xs text-slate-400">An invitation ticket has been emailed to you.</p>
              </div>
            ) : (
              <form onSubmit={handleRSVP} className="space-y-3 text-xs">
                <div>
                  <label className="font-bold block mb-1">Full Name</label>
                  <input type="text" required placeholder="Thabo Sibusiso" className="w-full p-2.5 rounded-xl border" />
                </div>
                <div>
                  <label className="font-bold block mb-1">Email Address</label>
                  <input type="email" required placeholder="thabo@gmail.com" className="w-full p-2.5 rounded-xl border" />
                </div>
                <button type="submit" className="w-full py-3 bg-blue-600 text-white font-bold rounded-xl mt-2">
                  Confirm Free Event Registration
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Article Detail Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className={`p-6 sm:p-8 rounded-3xl border shadow-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto space-y-4 ${
            darkMode ? 'bg-slate-900 text-white border-slate-800' : 'bg-white text-slate-900 border-slate-200'
          }`}>
            <div className="flex items-center justify-between border-b pb-3">
              <span className="text-xs font-bold text-sky-500 uppercase">{selectedArticle.category}</span>
              <button onClick={() => setSelectedArticle(null)}><X className="w-5 h-5 text-slate-400" /></button>
            </div>

            <h2 className="text-2xl font-bold font-serif">{selectedArticle.title}</h2>
            <img src={selectedArticle.image} alt={selectedArticle.title} className="w-full h-56 object-cover rounded-2xl" />
            <p className="text-xs text-slate-300 leading-relaxed whitespace-pre-line">{selectedArticle.content}</p>

            <div className="pt-4 border-t flex justify-between text-xs text-slate-400">
              <span>Author: {selectedArticle.author}</span>
              <span>Published: {selectedArticle.date}</span>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};
