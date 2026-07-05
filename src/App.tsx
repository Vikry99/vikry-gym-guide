import { useMemo, useState } from 'react';
import {
  Activity,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  Download,
  Dumbbell,
  Flame,
  HeartPulse,
  Home,
  Info,
  Search,
  RotateCcw,
  Save,
  Settings,
  ShieldAlert,
  Sparkles,
  Trash2,
  Upload,
  X,
  Watch
} from 'lucide-react';
import { phases, rules, schedule } from './data/program';
import { syllabusSections } from './data/syllabus';
import { exportPayload, importPayload, loadLogs, loadSettings, saveLogs, saveSettings } from './lib/storage';
import { getExercise, getTodaySchedule, getWorkout, getWorkoutExercises } from './lib/schedule';
import type { Exercise, ExerciseLog, SessionLog, SetLog, UserSettings, WorkoutId } from './types';

type Page = 'today' | 'program' | 'syllabus' | 'tracker' | 'logs' | 'settings';

const pageItems: Array<{ id: Page; label: string; icon: typeof Home }> = [
  { id: 'today', label: 'Hari Ini', icon: Home },
  { id: 'program', label: 'Program', icon: Dumbbell },
  { id: 'syllabus', label: 'Silabus', icon: BookOpen },
  { id: 'tracker', label: 'Tracker', icon: ClipboardList },
  { id: 'logs', label: 'Progress', icon: Activity },
  { id: 'settings', label: 'Setting', icon: Settings }
];

const workoutTabs: WorkoutId[] = ['A', 'B', 'C', 'REHAB'];

function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ');
}

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

function newSet(): SetLog {
  return { weight: '', reps: '', rpe: '', pain: '', done: false };
}

function buildInitialItems(workoutId: WorkoutId): ExerciseLog[] {
  return getWorkoutExercises(workoutId).map((exercise) => ({
    exerciseId: exercise.id,
    sets: Array.from({ length: Math.max(1, exercise.sets) }, () => newSet())
  }));
}

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/85 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-5xl min-w-0 items-center justify-between gap-3 px-3 py-3 sm:px-4 sm:py-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="shrink-0 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 p-2 text-slate-950 shadow-lg shadow-amber-500/20">
              <Dumbbell size={20} />
            </span>
            <div className="min-w-0">
              <h1 className="truncate text-base font-black tracking-tight text-white sm:text-lg">Vikry Gym Guide</h1>
              <p className="truncate text-[11px] text-slate-400 sm:text-xs">Full body 3–4 bulan · localStorage only</p>
            </div>
          </div>
        </div>
        <div className="hidden rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-bold text-emerald-200 sm:block">
          Personal use aman
        </div>
      </div>
    </header>
  );
}

function BottomNav({ page, setPage }: { page: Page; setPage: (page: Page) => void }) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-white/10 bg-slate-950/95 px-2 pb-[calc(env(safe-area-inset-bottom)+0.55rem)] pt-2 backdrop-blur-xl md:hidden">
      <div className="no-scrollbar flex snap-x gap-2 overflow-x-auto overscroll-x-contain px-1 pb-1">
        {pageItems.map((item) => {
          const Icon = item.icon;
          const active = item.id === page;
          return (
            <button
              key={item.id}
              onClick={() => setPage(item.id)}
              aria-label={item.label}
              className={cx(
                'flex min-w-[82px] flex-none snap-center flex-col items-center justify-center gap-1 rounded-2xl px-3 py-2.5 text-[10px] font-bold transition active:scale-[0.98]',
                active ? 'min-w-[96px] bg-amber-400 text-slate-950 shadow-lg shadow-amber-500/20' : 'border border-white/10 bg-white/[0.04] text-slate-400 hover:bg-white/8 hover:text-white'
              )}
            >
              <Icon size={19} className="shrink-0" />
              <span className="whitespace-nowrap leading-none">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

function DesktopNav({ page, setPage }: { page: Page; setPage: (page: Page) => void }) {
  return (
    <aside className="sticky top-24 hidden h-fit rounded-3xl border border-white/10 bg-white/[0.03] p-2 md:block">
      {pageItems.map((item) => {
        const Icon = item.icon;
        const active = item.id === page;
        return (
          <button
            key={item.id}
            onClick={() => setPage(item.id)}
            className={cx(
              'mb-1 flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-bold transition',
              active ? 'bg-amber-400 text-slate-950 shadow-lg shadow-amber-500/20' : 'text-slate-300 hover:bg-white/5 hover:text-white'
            )}
          >
            <Icon size={18} />
            {item.label}
          </button>
        );
      })}
    </aside>
  );
}

function SectionTitle({ icon, title, subtitle }: { icon: React.ReactNode; title: string; subtitle?: string }) {
  return (
    <div className="mb-4 flex min-w-0 items-start gap-3">
      <div className="shrink-0 rounded-2xl bg-white/10 p-2 text-amber-300">{icon}</div>
      <div className="min-w-0">
        <h2 className="text-lg font-black tracking-tight text-white sm:text-xl">{title}</h2>
        {subtitle ? <p className="mt-1 max-w-full text-sm leading-relaxed text-slate-400">{subtitle}</p> : null}
      </div>
    </div>
  );
}

function RuleCard({ children, tone = 'amber' }: { children: React.ReactNode; tone?: 'amber' | 'red' | 'cyan' }) {
  const styles = {
    amber: 'border-amber-400/20 bg-amber-400/10 text-amber-100',
    red: 'border-rose-400/20 bg-rose-400/10 text-rose-100',
    cyan: 'border-cyan-400/20 bg-cyan-400/10 text-cyan-100'
  };
  return <div className={cx('rounded-2xl border p-4 text-sm leading-relaxed', styles[tone])}>{children}</div>;
}

function WorkoutHero({ workoutId }: { workoutId: WorkoutId }) {
  const workout = getWorkout(workoutId);
  if (!workout) {
    return (
      <div className="min-w-0 rounded-3xl border border-white/10 bg-white/[0.03] p-4 sm:p-5">
        <div className="flex items-center gap-3 text-slate-300">
          <Watch />
          <div>
            <p className="font-black text-white">Rest Day</p>
            <p className="text-sm text-slate-400">Recovery dulu. Ini bagian dari program, bukan bolos.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={cx('min-w-0 overflow-hidden rounded-3xl bg-gradient-to-br p-[1px]', workout.color)}>
      <div className="min-w-0 rounded-3xl bg-slate-950/92 p-4 sm:p-5">
        <div className="flex min-w-0 items-start justify-between gap-3 sm:gap-4">
          <div className="min-w-0">
            <p className="mb-2 text-[11px] font-black uppercase tracking-[0.18em] text-amber-300 sm:text-xs sm:tracking-[0.2em]">Workout {workout.id}</p>
            <h2 className="break-words text-xl font-black leading-tight text-white sm:text-2xl">{workout.title}</h2>
            <p className="mt-1 break-words text-sm leading-relaxed text-slate-300">{workout.subtitle}</p>
          </div>
          <div className="hidden shrink-0 rounded-2xl bg-white/10 p-3 text-white sm:block">
            <Flame />
          </div>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl bg-white/5 p-3">
            <p className="text-[11px] font-black uppercase tracking-wider text-slate-500">Target</p>
            <p className="mt-1 text-sm font-semibold text-slate-200">{workout.goal}</p>
          </div>
          <div className="rounded-2xl bg-white/5 p-3">
            <p className="text-[11px] font-black uppercase tracking-wider text-slate-500">Durasi</p>
            <p className="mt-1 text-sm font-semibold text-slate-200">{workout.duration}</p>
          </div>
          <div className="rounded-2xl bg-white/5 p-3">
            <p className="text-[11px] font-black uppercase tracking-wider text-slate-500">Mood</p>
            <p className="mt-1 text-sm font-semibold text-slate-200">{workout.vibe}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ExerciseCard({ exercise, index }: { exercise: Exercise & { workoutNote?: string }; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <article className="min-w-0 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.035]">
      <button className="flex w-full min-w-0 items-center gap-3 p-3 text-left sm:p-4" onClick={() => setOpen(!open)}>
        <div className={cx(
          'flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-sm font-black text-slate-950',
          exercise.priority === 'rehab' ? 'bg-cyan-300' : exercise.priority === 'main' ? 'bg-amber-300' : 'bg-slate-300'
        )}>
          {index + 1}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="break-words text-sm font-black text-white sm:text-base">{exercise.name}</h3>
            {exercise.priority === 'rehab' ? <span className="rounded-full bg-cyan-400/10 px-2 py-0.5 text-[10px] font-black text-cyan-200">REHAB</span> : null}
            {exercise.kneeNote ? <span className="rounded-full bg-rose-400/10 px-2 py-0.5 text-[10px] font-black text-rose-200">KNEE CHECK</span> : null}
          </div>
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-400">{exercise.target} · {exercise.equipment}</p>
        </div>
        <div className="shrink-0 text-right">
          <p className="whitespace-nowrap text-xs font-black text-amber-300 sm:text-sm">{exercise.sets}× {exercise.reps}</p>
          <ChevronDown className={cx('ml-auto mt-1 text-slate-500 transition', open && 'rotate-180')} size={18} />
        </div>
      </button>
      {open ? (
        <div className="space-y-4 border-t border-white/10 p-3 pt-4 sm:p-4 sm:pt-5">
          <div className="grid gap-3 sm:grid-cols-3">
            <InfoBox label="Tempo" value={exercise.tempo} />
            <InfoBox label="Rest" value={exercise.rest} />
            <InfoBox label="Intensity" value={exercise.intensity} />
          </div>
          {exercise.kneeNote ? (
            <RuleCard tone="red">
              <strong>Catatan lutut:</strong> {exercise.kneeNote}
            </RuleCard>
          ) : null}
          <div>
            <p className="mb-2 text-xs font-black uppercase tracking-[0.18em] text-slate-500">Cara melakukan</p>
            <ol className="space-y-2 text-sm leading-relaxed text-slate-300">
              {exercise.instructions.map((step) => <li key={step} className="flex gap-2"><span className="text-amber-300">•</span><span>{step}</span></li>)}
            </ol>
          </div>
          <div>
            <p className="mb-2 text-xs font-black uppercase tracking-[0.18em] text-slate-500">Cue singkat</p>
            <div className="flex flex-wrap gap-2">
              {exercise.cues.map((cue) => <span key={cue} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-bold text-slate-300">{cue}</span>)}
            </div>
          </div>
          {exercise.alternatives?.length ? (
            <div>
              <p className="mb-2 text-xs font-black uppercase tracking-[0.18em] text-slate-500">Alternatif kalau alat penuh</p>
              <div className="flex flex-wrap gap-2">
                {exercise.alternatives.map((alt) => <span key={alt} className="rounded-full bg-amber-400/10 px-3 py-1 text-xs font-bold text-amber-100">{alt}</span>)}
              </div>
            </div>
          ) : null}
        </div>
      ) : null}
    </article>
  );
}

function InfoBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0 rounded-2xl border border-white/10 bg-white/5 p-3">
      <p className="text-[10px] font-black uppercase tracking-[0.18em] text-slate-500">{label}</p>
      <p className="mt-1 break-words text-sm font-bold text-slate-200">{value}</p>
    </div>
  );
}


function SearchField({ value, onChange, placeholder }: { value: string; onChange: (value: string) => void; placeholder: string }) {
  return (
    <div className="relative min-w-0">
      <Search className="pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2 text-slate-500" size={18} />
      <input
        className="input search-input"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
      />
      {value ? (
        <button
          onClick={() => onChange('')}
          className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 p-1.5 text-slate-300 hover:bg-white/15"
          aria-label="Clear search"
        >
          <X size={16} />
        </button>
      ) : null}
    </div>
  );
}

function PickerField({ label, type, value, onChange }: { label: string; type: 'date' | 'time'; value: string; onChange: (value: string) => void }) {
  return (
    <label className="block">
      <span className="label">{label}</span>
      <div className="picker-wrap">
        <input className="input picker-input" type={type} value={value} onChange={(event) => onChange(event.target.value)} />
        <ChevronDown className="picker-icon" size={20} />
      </div>
    </label>
  );
}

function TodayPage({ setPage, setTrackerWorkout }: { setPage: (page: Page) => void; setTrackerWorkout: (id: WorkoutId) => void }) {
  const today = getTodaySchedule();
  const workout = getWorkout(today.workoutId);
  const todayExercises = workout ? getWorkoutExercises(workout.id) : [];

  return (
    <div className="min-w-0 space-y-5 sm:space-y-6">
      <SectionTitle icon={<CalendarDays />} title="Jadwal Hari Ini" subtitle="Buka app, langsung tahu harus ngapain. No more bengong depan mesin kayak NPC." />
      <div className="min-w-0 rounded-3xl border border-white/10 bg-white/[0.03] p-4 sm:p-5">
        <p className="text-sm font-bold text-slate-400">{today.label}</p>
        <h2 className="mt-1 break-words text-2xl font-black leading-tight text-white sm:text-3xl">{workout ? workout.title : 'Rest Day'}</h2>
        <p className="mt-2 break-words text-sm leading-relaxed text-slate-300 sm:text-base">{today.description}</p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          {workout ? (
            <button
              onClick={() => { setTrackerWorkout(workout.id); setPage('tracker'); }}
              className="w-full rounded-2xl bg-amber-400 px-5 py-3 text-center font-black text-slate-950 shadow-lg shadow-amber-500/20 transition hover:bg-amber-300 sm:w-auto"
            >
              Mulai / Catat Workout
            </button>
          ) : null}
          <button onClick={() => setPage('program')} className="w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-center font-bold text-white transition hover:bg-white/10 sm:w-auto">
            Lihat Program
          </button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <WorkoutHero workoutId={today.workoutId} />
        <div className="min-w-0 rounded-3xl border border-white/10 bg-white/[0.03] p-4 sm:p-5">
          <div className="mb-4 flex items-center gap-2 text-cyan-200">
            <ShieldAlert size={20} />
            <h3 className="font-black text-white">Rules hari ini</h3>
          </div>
          <ul className="space-y-3 text-sm leading-relaxed text-slate-300">
            {rules.slice(0, 5).map((rule) => (
              <li key={rule} className="flex gap-2"><CheckCircle2 className="mt-0.5 shrink-0 text-cyan-300" size={16} />{rule}</li>
            ))}
          </ul>
        </div>
      </div>

      {todayExercises.length ? (
        <div className="space-y-3">
          <SectionTitle icon={<Sparkles />} title="Checklist Workout" subtitle="Tap kartu buat detail teknik. Yang penting rapi dulu, beban belakangan." />
          {todayExercises.map((exercise, index) => <ExerciseCard key={exercise.id} exercise={exercise} index={index} />)}
        </div>
      ) : (
        <RuleCard tone="cyan">Hari ini recovery. Kalau gatel pengen gerak, cukup jalan santai atau mini rehab 10 menit. Jangan bikin lutut meeting darurat.</RuleCard>
      )}
    </div>
  );
}

function ProgramPage() {
  const [activeWorkout, setActiveWorkout] = useState<WorkoutId>('A');
  const [query, setQuery] = useState('');
  const workout = getWorkout(activeWorkout);
  const items = workout ? getWorkoutExercises(activeWorkout) : [];

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;

    return items.filter((exercise) => {
      const haystack = [
        exercise.name,
        exercise.target,
        exercise.equipment,
        exercise.tempo,
        exercise.rest,
        exercise.intensity,
        exercise.kneeNote ?? '',
        ...(exercise.instructions ?? []),
        ...(exercise.cues ?? []),
        ...(exercise.alternatives ?? [])
      ].join(' ').toLowerCase();
      return haystack.includes(q);
    });
  }, [items, query]);

  return (
    <div className="min-w-0 space-y-5 sm:space-y-6">
      <SectionTitle icon={<Dumbbell />} title="Program 3–4 Bulan" subtitle="Disesuaikan dengan alat gym lu: no ankle strap, no matras area, leg curl belum confirmed." />

      <div className="no-scrollbar flex max-w-full gap-2 overflow-x-auto pb-2">
        {workoutTabs.map((id) => {
          const active = id === activeWorkout;
          const label = id === 'REHAB' ? 'Mini Rehab' : `Full Body ${id}`;
          return (
            <button
              key={id}
              onClick={() => {
                setActiveWorkout(id);
                setQuery('');
              }}
              className={cx('shrink-0 rounded-2xl px-3 py-2.5 text-xs font-black transition sm:px-4 sm:py-3 sm:text-sm', active ? 'bg-amber-400 text-slate-950 shadow-lg shadow-amber-500/20' : 'border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10')}
            >
              {label}
            </button>
          );
        })}
      </div>

      <WorkoutHero workoutId={activeWorkout} />

      <SearchField value={query} onChange={setQuery} placeholder="Cari gerakan: calf, bicep, row, lutut, treadmill..." />
      {query ? (
        <p className="text-sm font-semibold text-slate-400">
          {filteredItems.length ? `${filteredItems.length} latihan ditemukan di ${workout?.title ?? 'program'} untuk “${query}”.` : `Nggak ada latihan yang cocok untuk “${query}” di tab ini.`}
        </p>
      ) : null}

      {!query ? (
        <div className="grid gap-3 sm:grid-cols-3">
          {phases.map((phase) => (
            <div key={phase.name} className="rounded-3xl border border-white/10 bg-white/[0.03] p-4">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-amber-300">{phase.weeks}</p>
              <h3 className="mt-2 font-black text-white">{phase.name}</h3>
              <p className="mt-2 text-sm text-slate-300">{phase.focus}</p>
              <p className="mt-3 text-xs leading-relaxed text-slate-400">{phase.rule}</p>
            </div>
          ))}
        </div>
      ) : null}

      <div className="space-y-3">
        {filteredItems.length ? filteredItems.map((exercise, index) => <ExerciseCard key={exercise.id} exercise={exercise} index={index} />) : (
          <RuleCard tone="cyan">Coba keyword lain, bro. Misal: “calf”, “bicep”, “row”, “core”, “lutut”, atau nama alatnya.</RuleCard>
        )}
      </div>

      {!query ? (
        <div className="min-w-0 rounded-3xl border border-white/10 bg-white/[0.03] p-4 sm:p-5">
          <SectionTitle icon={<CalendarDays />} title="Jadwal Mingguan" subtitle="Minggu C itu optional. Kalau skip, 2x gym + boxing tetap valid." />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {schedule.map((day) => (
              <div key={day.day} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-black text-white">{day.label}</p>
                  <span className={cx('rounded-full px-3 py-1 text-xs font-black', day.workoutId === 'REST' ? 'bg-slate-500/20 text-slate-300' : 'bg-amber-400/10 text-amber-200')}>{day.workoutId}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{day.description}</p>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

function SyllabusPage() {
  const [query, setQuery] = useState('');
  const [openSection, setOpenSection] = useState<string | null>('read-program');
  const [openTopic, setOpenTopic] = useState<string | null>(null);

  const filteredSections = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return syllabusSections;

    return syllabusSections.map((section) => {
      const sectionMatch = `${section.title} ${section.icon}`.toLowerCase().includes(q);
      const topics = section.topics?.filter((topic) => `${topic.title} ${topic.body}`.toLowerCase().includes(q));
      const glossary = section.glossary?.filter((item) => `${item.term} ${item.description}`.toLowerCase().includes(q));

      if (sectionMatch) return section;
      if (topics?.length) return { ...section, topics };
      if (glossary?.length) return { ...section, glossary };
      return null;
    }).filter(Boolean) as typeof syllabusSections;
  }, [query]);

  const hasQuery = query.trim().length > 0;

  return (
    <div className="min-w-0 space-y-5 sm:space-y-6">
      <SectionTitle icon={<BookOpen />} title="Silabus Pemula" subtitle="Bagian teori biar lu nggak cuma tahu gerakan, tapi juga paham kenapa dan gimana cara pakainya." />

      <div className="min-w-0 rounded-3xl border border-cyan-400/20 bg-cyan-400/10 p-4 sm:p-5">
        <h3 className="font-black text-white">Mode beginner friendly</h3>
        <p className="mt-2 text-sm leading-relaxed text-cyan-100/85">
          Isi silabus ini buat dibaca pelan-pelan: arti set/reps, cara pilih beban, etika gym, cara atur mesin, sampai glosarium istilah. Ini bukan wajib dibaca sekali duduk. Buka pas butuh aja, kayak Stack Overflow tapi versi otot.
        </p>
      </div>

      <SearchField
        value={query}
        onChange={(nextQuery) => {
          setQuery(nextQuery);
          setOpenSection(null);
          setOpenTopic(null);
        }}
        placeholder="Cari: set, beban, lat pulldown, etika, RPE..."
      />

      {hasQuery ? (
        <p className="text-sm font-semibold text-slate-400">
          {filteredSections.length ? `${filteredSections.length} bagian ditemukan untuk “${query}”.` : `Nggak ada hasil untuk “${query}”.`}
        </p>
      ) : null}

      <div className="space-y-3">
        {filteredSections.map((section) => {
          const isOpen = hasQuery || openSection === section.id;
          const sectionId = section.id;

          return (
            <article key={section.id} className="min-w-0 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.035]">
              <button
                onClick={() => {
                  if (hasQuery) return;
                  setOpenSection(isOpen ? null : section.id);
                  setOpenTopic(null);
                }}
                className="flex w-full min-w-0 items-center gap-3 p-4 text-left sm:p-5"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-xl">{section.icon}</span>
                <h3 className="min-w-0 flex-1 break-words text-sm font-black text-white sm:text-base">{section.title}</h3>
                {!hasQuery ? <ChevronDown className={cx('shrink-0 text-slate-500 transition', isOpen && 'rotate-180')} size={18} /> : null}
              </button>

              {isOpen ? (
                <div className="space-y-3 border-t border-white/10 p-3 sm:p-4">
                  {section.topics?.map((topic, topicIndex) => {
                    const topicKey = `${sectionId}-${topicIndex}`;
                    const topicOpen = hasQuery || openTopic === topicKey;
                    return (
                      <div key={topic.title} className="overflow-hidden rounded-2xl border border-white/10 bg-slate-950/35">
                        <button
                          onClick={() => {
                            if (hasQuery) return;
                            setOpenTopic(topicOpen ? null : topicKey);
                          }}
                          className="flex w-full items-center gap-3 p-3 text-left sm:p-4"
                        >
                          <p className="min-w-0 flex-1 break-words text-sm font-bold text-slate-100">{topic.title}</p>
                          {!hasQuery ? <ChevronDown className={cx('shrink-0 text-slate-500 transition', topicOpen && 'rotate-180')} size={16} /> : null}
                        </button>
                        {topicOpen ? (
                          <div className="border-t border-white/10 p-3 pt-4 sm:p-4 sm:pt-5">
                            <p className="whitespace-pre-line text-sm leading-relaxed text-slate-300">{topic.body}</p>
                          </div>
                        ) : null}
                      </div>
                    );
                  })}

                  {section.glossary?.length ? (
                    <div className="grid gap-3 sm:grid-cols-2">
                      {section.glossary.map((item) => (
                        <div key={item.term} className="rounded-2xl border border-white/10 bg-slate-950/35 p-4">
                          <p className="font-black text-amber-300">{item.term}</p>
                          <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.description}</p>
                        </div>
                      ))}
                    </div>
                  ) : null}
                </div>
              ) : null}
            </article>
          );
        })}
      </div>
    </div>
  );
}

function TrackerPage({ workoutId, setWorkoutId, logs, setLogs }: { workoutId: WorkoutId; setWorkoutId: (id: WorkoutId) => void; logs: SessionLog[]; setLogs: (logs: SessionLog[]) => void }) {
  const [date, setDate] = useState(todayIso());
  const [energy, setEnergy] = useState('');
  const [kneePainBefore, setKneePainBefore] = useState('');
  const [kneePainAfter, setKneePainAfter] = useState('');
  const [notes, setNotes] = useState('');
  const [items, setItems] = useState<ExerciseLog[]>(() => buildInitialItems(workoutId));
  const [saved, setSaved] = useState(false);

  function changeWorkout(next: WorkoutId) {
    setWorkoutId(next);
    setItems(buildInitialItems(next));
    setSaved(false);
  }

  function updateSet(exerciseId: string, setIndex: number, patch: Partial<SetLog>) {
    setItems((current) => current.map((item) => {
      if (item.exerciseId !== exerciseId) return item;
      return {
        ...item,
        sets: item.sets.map((set, index) => index === setIndex ? { ...set, ...patch } : set)
      };
    }));
  }

  function markAllDone(exerciseId: string) {
    setItems((current) => current.map((item) => item.exerciseId === exerciseId ? { ...item, sets: item.sets.map((set) => ({ ...set, done: true })) } : item));
  }

  function saveSession() {
    const nextLog: SessionLog = {
      id: crypto.randomUUID(),
      date,
      workoutId,
      notes,
      energy,
      kneePainBefore,
      kneePainAfter,
      items
    };
    const nextLogs = [nextLog, ...logs];
    saveLogs(nextLogs);
    setLogs(nextLogs);
    setSaved(true);
  }

  const workout = getWorkout(workoutId);

  return (
    <div className="min-w-0 space-y-5 sm:space-y-6">
      <SectionTitle icon={<ClipboardList />} title="Workout Tracker" subtitle="Catat beban, reps, RPE, dan pain. Ini yang bikin progress nggak halu." />

      <div className="min-w-0 rounded-3xl border border-white/10 bg-white/[0.03] p-4 sm:p-5">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <label className="block">
            <span className="label">Tanggal</span>
            <input className="input" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </label>
          <label className="block">
            <span className="label">Workout</span>
            <select className="input" value={workoutId} onChange={(e) => changeWorkout(e.target.value as WorkoutId)}>
              <option value="A">Full Body A</option>
              <option value="B">Full Body B</option>
              <option value="C">Full Body C Optional</option>
              <option value="BOXING">Boxing + Rehab</option>
              <option value="REHAB">Mini Rehab</option>
            </select>
          </label>
          <label className="block">
            <span className="label">Energy 1–10</span>
            <input className="input" inputMode="numeric" value={energy} onChange={(e) => setEnergy(e.target.value)} placeholder="7" />
          </label>
          <label className="block">
            <span className="label">Pain before</span>
            <input className="input" inputMode="numeric" value={kneePainBefore} onChange={(e) => setKneePainBefore(e.target.value)} placeholder="0–10" />
          </label>
          <label className="block">
            <span className="label">Pain after</span>
            <input className="input" inputMode="numeric" value={kneePainAfter} onChange={(e) => setKneePainAfter(e.target.value)} placeholder="0–10" />
          </label>
        </div>
        {workout ? <p className="mt-4 rounded-2xl bg-white/5 p-3 text-sm text-slate-300"><strong className="text-white">{workout.title}:</strong> {workout.goal}</p> : null}
      </div>

      <div className="space-y-4">
        {items.map((item, exerciseIndex) => {
          const exercise = getExercise(item.exerciseId);
          return (
            <div key={item.exerciseId} className="rounded-3xl border border-white/10 bg-white/[0.03] p-4">
              <div className="mb-4 flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.18em] text-slate-500">#{exerciseIndex + 1} · {exercise.equipment}</p>
                  <h3 className="mt-1 font-black text-white">{exercise.name}</h3>
                  <p className="mt-1 text-xs text-slate-400">Target: {exercise.sets}× {exercise.reps} · {exercise.intensity}</p>
                </div>
                <button onClick={() => markAllDone(item.exerciseId)} className="rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-black text-slate-200 hover:bg-white/10">
                  Done all
                </button>
              </div>
              {exercise.kneeNote ? <RuleCard tone="red"><strong>Knee check:</strong> {exercise.kneeNote}</RuleCard> : null}
              <div className="mt-4 space-y-3">
                {item.sets.map((set, setIndex) => (
                  <div key={setIndex} className="grid grid-cols-2 gap-2 rounded-2xl border border-white/10 bg-slate-950/40 p-3 sm:grid-cols-[72px_1fr_1fr_1fr_1fr_80px] sm:items-end">
                    <div className="col-span-2 text-sm font-black text-amber-300 sm:col-span-1">Set {setIndex + 1}</div>
                    <label>
                      <span className="label">Beban</span>
                      <input className="input" value={set.weight} onChange={(e) => updateSet(item.exerciseId, setIndex, { weight: e.target.value })} placeholder="kg / level" />
                    </label>
                    <label>
                      <span className="label">Reps</span>
                      <input className="input" inputMode="numeric" value={set.reps} onChange={(e) => updateSet(item.exerciseId, setIndex, { reps: e.target.value })} placeholder="12" />
                    </label>
                    <label>
                      <span className="label">RPE</span>
                      <input className="input" inputMode="numeric" value={set.rpe} onChange={(e) => updateSet(item.exerciseId, setIndex, { rpe: e.target.value })} placeholder="6–8" />
                    </label>
                    <label>
                      <span className="label">Pain</span>
                      <input className="input" inputMode="numeric" value={set.pain} onChange={(e) => updateSet(item.exerciseId, setIndex, { pain: e.target.value })} placeholder="0–10" />
                    </label>
                    <label className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-3 text-xs font-black text-slate-200 sm:py-2.5">
                      <input type="checkbox" checked={set.done} onChange={(e) => updateSet(item.exerciseId, setIndex, { done: e.target.checked })} />
                      Done
                    </label>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="min-w-0 rounded-3xl border border-white/10 bg-white/[0.03] p-4 sm:p-5">
        <label>
          <span className="label">Catatan sesi</span>
          <textarea className="input min-h-28" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Contoh: leg press aman, hack squat agak kerasa di lutut kanan, treadmill incline 6 aja." />
        </label>
        <button onClick={saveSession} className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-amber-400 px-5 py-3 font-black text-slate-950 shadow-lg shadow-amber-500/20 hover:bg-amber-300 sm:w-auto">
          <Save size={18} /> Simpan Session
        </button>
        {saved ? <p className="mt-3 text-sm font-bold text-emerald-300">Saved. Progress lu sekarang punya bukti, bukan cuma feeling.</p> : null}
      </div>
    </div>
  );
}

function LogsPage({ logs, setLogs }: { logs: SessionLog[]; setLogs: (logs: SessionLog[]) => void }) {
  const summary = useMemo(() => {
    const byExercise = new Map<string, { count: number; lastDate: string; lastWeight: string; lastReps: string }>();
    logs.forEach((log) => {
      log.items.forEach((item) => {
        const filled = item.sets.find((set) => set.weight || set.reps);
        if (!filled) return;
        const current = byExercise.get(item.exerciseId);
        if (!current || log.date > current.lastDate) {
          byExercise.set(item.exerciseId, {
            count: (current?.count ?? 0) + 1,
            lastDate: log.date,
            lastWeight: filled.weight,
            lastReps: filled.reps
          });
        } else {
          current.count += 1;
        }
      });
    });
    return Array.from(byExercise.entries()).map(([exerciseId, value]) => ({ exerciseId, ...value }));
  }, [logs]);

  function remove(id: string) {
    const next = logs.filter((log) => log.id !== id);
    saveLogs(next);
    setLogs(next);
  }

  return (
    <div className="min-w-0 space-y-5 sm:space-y-6">
      <SectionTitle icon={<Activity />} title="Progress & History" subtitle="Cari pola: beban naik, reps naik, atau lutut mulai rewel di gerakan tertentu." />

      <div className="grid gap-3 sm:grid-cols-3">
        <InfoBox label="Total session" value={`${logs.length}`} />
        <InfoBox label="Latihan tercatat" value={`${summary.length}`} />
        <InfoBox label="Last workout" value={logs[0] ? `${logs[0].date} · ${logs[0].workoutId}` : '-'} />
      </div>

      <div className="min-w-0 rounded-3xl border border-white/10 bg-white/[0.03] p-4 sm:p-5">
        <h3 className="mb-4 font-black text-white">Ringkasan Exercise</h3>
        {summary.length ? (
          <div className="grid gap-3 sm:grid-cols-2">
            {summary.map((item) => {
              const exercise = getExercise(item.exerciseId);
              return (
                <div key={item.exerciseId} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="font-black text-white">{exercise.name}</p>
                  <p className="mt-1 text-sm text-slate-400">Terakhir: {item.lastWeight || '-'} · {item.lastReps || '-'} reps</p>
                  <p className="mt-1 text-xs text-slate-500">{item.lastDate}</p>
                </div>
              );
            })}
          </div>
        ) : <p className="text-sm text-slate-400">Belum ada data. Isi tracker dulu, bro.</p>}
      </div>

      <div className="space-y-3">
        <h3 className="font-black text-white">History Session</h3>
        {logs.length ? logs.map((log) => (
          <div key={log.id} className="rounded-3xl border border-white/10 bg-white/[0.03] p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.18em] text-amber-300">{log.date}</p>
                <h4 className="mt-1 font-black text-white">Workout {log.workoutId}</h4>
                <p className="mt-1 text-sm text-slate-400">Energy {log.energy || '-'} · Pain {log.kneePainBefore || '-'} → {log.kneePainAfter || '-'}</p>
              </div>
              <button onClick={() => remove(log.id)} className="rounded-2xl border border-rose-400/20 bg-rose-400/10 p-2 text-rose-200 hover:bg-rose-400/20"><Trash2 size={18} /></button>
            </div>
            {log.notes ? <p className="mt-3 rounded-2xl bg-white/5 p-3 text-sm leading-relaxed text-slate-300">{log.notes}</p> : null}
          </div>
        )) : <RuleCard tone="cyan">Belum ada history. Begitu lu simpan session pertama, bagian ini mulai hidup.</RuleCard>}
      </div>
    </div>
  );
}

function SettingsPage({ settings, setSettings, logs, setLogs }: { settings: UserSettings; setSettings: (settings: UserSettings) => void; logs: SessionLog[]; setLogs: (logs: SessionLog[]) => void }) {
  const [draft, setDraft] = useState(settings);
  const [payload, setPayload] = useState('');
  const [message, setMessage] = useState('');

  function save() {
    saveSettings(draft);
    setSettings(draft);
    setMessage('Setting tersimpan di browser ini. LocalStorage gang, no database drama.');
  }

  function copyExport() {
    const data = JSON.stringify(exportPayload(), null, 2);
    setPayload(data);
    navigator.clipboard?.writeText(data).catch(() => undefined);
    setMessage('Backup JSON sudah dibuat. Copy dan simpan kalau mau pindah browser/device.');
  }

  function doImport() {
    try {
      importPayload(payload);
      setSettings(loadSettings());
      setLogs(loadLogs());
      setMessage('Import berhasil. Data masuk ke localStorage browser ini.');
    } catch {
      setMessage('Import gagal. JSON-nya kayaknya typo/korup, bro.');
    }
  }

  function resetLogs() {
    if (!confirm('Yakin hapus semua log? Program latihan tetap ada, history hilang.')) return;
    saveLogs([]);
    setLogs([]);
    setMessage('Semua log dihapus. Clean slate, tapi jangan clean slate tiap minggu ya wkwk.');
  }

  return (
    <div className="min-w-0 space-y-5 sm:space-y-6">
      <SectionTitle icon={<Settings />} title="Setting & Backup" subtitle="Semua data disimpan di localStorage browser. Tidak ada server, login, atau database." />

      <RuleCard tone="amber">
        Jangan taruh nama lengkap, ID rekam medis, atau detail medis sensitif di repo publik. App ini sengaja pakai nama pendek dan data program aja.
      </RuleCard>

      <div className="min-w-0 rounded-3xl border border-white/10 bg-white/[0.03] p-4 sm:p-5">
        <div className="grid gap-3 sm:grid-cols-2">
          <PickerField label="Tanggal mulai program" type="date" value={draft.startDate} onChange={(value) => setDraft({ ...draft, startDate: value })} />
          <label>
            <span className="label">Berat badan terakhir</span>
            <input className="input" value={draft.bodyWeightKg} onChange={(e) => setDraft({ ...draft, bodyWeightKg: e.target.value })} placeholder="74" />
          </label>
          <PickerField label="Jam biasa sampai gym" type="time" value={draft.gymStartHour} onChange={(value) => setDraft({ ...draft, gymStartHour: value })} />
          <label>
            <span className="label">Default treadmill</span>
            <input className="input" value={draft.treadmillDefault} onChange={(e) => setDraft({ ...draft, treadmillDefault: e.target.value })} />
          </label>
        </div>
        <button onClick={save} className="mt-4 flex items-center gap-2 rounded-2xl bg-amber-400 px-5 py-3 font-black text-slate-950 hover:bg-amber-300"><Save size={18} /> Simpan Setting</button>
      </div>

      <div className="min-w-0 rounded-3xl border border-white/10 bg-white/[0.03] p-4 sm:p-5">
        <h3 className="font-black text-white">Backup / Restore JSON</h3>
        <p className="mt-1 text-sm text-slate-400">Buat jaga-jaga kalau ganti browser/device. Ini manual, tapi gratis dan cukup aman buat personal use.</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <button onClick={copyExport} className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 font-bold text-white hover:bg-white/10"><Download size={18} /> Export</button>
          <button onClick={doImport} className="flex items-center gap-2 rounded-2xl border border-cyan-400/20 bg-cyan-400/10 px-4 py-3 font-bold text-cyan-100 hover:bg-cyan-400/20"><Upload size={18} /> Import</button>
          <button onClick={resetLogs} className="flex items-center gap-2 rounded-2xl border border-rose-400/20 bg-rose-400/10 px-4 py-3 font-bold text-rose-100 hover:bg-rose-400/20"><RotateCcw size={18} /> Reset Log</button>
        </div>
        <textarea className="input mt-4 min-h-44 font-mono text-xs" value={payload} onChange={(e) => setPayload(e.target.value)} placeholder="Export JSON muncul di sini. Untuk restore, paste JSON backup lalu klik Import." />
        {message ? <p className="mt-3 text-sm font-bold text-emerald-300">{message}</p> : null}
        <p className="mt-3 text-xs text-slate-500">Log saat ini: {logs.length} session.</p>
      </div>
    </div>
  );
}

export default function App() {
  const today = getTodaySchedule();
  const [page, setPage] = useState<Page>('today');
  const [trackerWorkout, setTrackerWorkout] = useState<WorkoutId>(today.workoutId === 'REST' ? 'A' : today.workoutId);
  const [logs, setLogs] = useState<SessionLog[]>(() => loadLogs());
  const [settings, setSettings] = useState<UserSettings>(() => loadSettings());

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(245,158,11,0.18),transparent_30%),radial-gradient(circle_at_top_right,rgba(34,211,238,0.12),transparent_32%),linear-gradient(180deg,#020617,#0f172a)]" />
      <Header />
      <main className="mx-auto grid w-full max-w-5xl min-w-0 gap-5 overflow-x-hidden px-3 pb-36 pt-5 sm:px-4 sm:pt-6 md:grid-cols-[220px_minmax(0,1fr)] md:gap-6 md:pb-12">
        <DesktopNav page={page} setPage={setPage} />
        <section className="min-w-0 overflow-x-hidden">
          {page === 'today' ? <TodayPage setPage={setPage} setTrackerWorkout={setTrackerWorkout} /> : null}
          {page === 'program' ? <ProgramPage /> : null}
          {page === 'syllabus' ? <SyllabusPage /> : null}
          {page === 'tracker' ? <TrackerPage workoutId={trackerWorkout} setWorkoutId={setTrackerWorkout} logs={logs} setLogs={setLogs} /> : null}
          {page === 'logs' ? <LogsPage logs={logs} setLogs={setLogs} /> : null}
          {page === 'settings' ? <SettingsPage settings={settings} setSettings={setSettings} logs={logs} setLogs={setLogs} /> : null}
        </section>
      </main>
      <BottomNav page={page} setPage={setPage} />
    </div>
  );
}
