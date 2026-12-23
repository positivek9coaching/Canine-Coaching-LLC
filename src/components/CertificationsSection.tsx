import { useState, type FormEvent } from 'react';
import { Pencil, Plus, RotateCcw, Trash2, X } from 'lucide-react';
import { DEFAULT_CERTIFICATIONS, type CertificationItem } from '../data/siteData';
import { Reveal } from './Reveal';
import { CertificationMarquee } from './CertificationMarquee';

const STORAGE_KEY = 'canine_coaching_certifications_v2';

interface FormState {
  code: string;
  title: string;
  issuer: string;
  year: string;
  description: string;
}

const EMPTY_FORM: FormState = {
  code: '',
  title: '',
  issuer: '',
  year: '',
  description: '',
};

function loadSavedCertifications(): CertificationItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_CERTIFICATIONS;
    const parsed = JSON.parse(raw) as CertificationItem[];
    return Array.isArray(parsed) ? parsed : DEFAULT_CERTIFICATIONS;
  } catch {
    return DEFAULT_CERTIFICATIONS;
  }
}

export function CertificationsSection() {
  const [items, setItems] = useState<CertificationItem[]>(() => loadSavedCertifications());
  const [managing, setManaging] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [error, setError] = useState('');

  const persist = (next: CertificationItem[]) => {
    setItems(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors in restricted contexts
    }
  };

  const handleStartAdd = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setError('');
  };

  const handleStartEdit = (item: CertificationItem) => {
    setEditingId(item.id);
    setForm({
      code: item.code,
      title: item.title,
      issuer: item.issuer,
      year: item.year,
      description: item.description,
    });
    setError('');
    setManaging(true);
  };

  const handleDelete = (id: string) => {
    persist(items.filter((item) => item.id !== id));
    if (editingId === id) {
      handleStartAdd();
    }
  };

  const handleReset = () => {
    persist(DEFAULT_CERTIFICATIONS);
    handleStartAdd();
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.title.trim() || !form.issuer.trim()) {
      setError('Please enter both the certification title and issuing organization.');
      return;
    }

    setError('');
    const cleaned: CertificationItem = {
      id: editingId ?? `cert-${Date.now()}`,
      code: form.code.trim() || 'Credential',
      title: form.title.trim(),
      issuer: form.issuer.trim(),
      year: form.year.trim(),
      description: form.description.trim(),
    };

    if (editingId) {
      persist(items.map((item) => (item.id === editingId ? cleaned : item)));
    } else {
      persist([...items, cleaned]);
    }
    handleStartAdd();
  };

  const inputClass =
    'w-full rounded-sm border border-line bg-surface px-3 py-2 text-sm text-slate-deep placeholder:text-ink-muted/75 transition-colors focus:border-pine focus:outline-none';

  return (
    <section
      id="certifications"
      className="scroll-mt-20 border-t border-line bg-canvas pt-16 sm:pt-22"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.09em] text-pine uppercase">
                Credentials
              </p>
              <h2 className="font-display mt-2 text-[clamp(1.65rem,2.6vw,2.2rem)] font-semibold text-slate-deep">
                Certifications &amp; Continuing Education
              </h2>
            </div>

            <button
              type="button"
              onClick={() => {
                setManaging((prev) => !prev);
                setError('');
              }}
              className="inline-flex min-h-[40px] items-center gap-2 self-start rounded-sm border border-line bg-surface px-3.5 py-2 text-sm font-medium text-slate-deep transition-colors hover:border-slate-deep cursor-pointer whitespace-nowrap sm:self-auto"
            >
              {managing ? (
                <>
                  <X className="h-4 w-4" aria-hidden="true" />
                  Done Editing
                </>
              ) : (
                <>
                  <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                  Manage List
                </>
              )}
            </button>
          </div>
        </Reveal>
      </div>

      {/* Full-width continuous scrolling certification badge banner */}
      <div className="mt-10">
        <CertificationMarquee />
      </div>

      <div className="mx-auto max-w-[1160px] px-5 pb-16 sm:px-8 sm:pb-22">
        {/* Clean hairline-ruled certification list */}
        <div className="mt-10 divide-y divide-line border-t border-b border-line">
          {items.length === 0 ? (
            <div className="py-10 text-center">
              <p className="text-[15px] text-ink-secondary">
                No certifications listed yet. Click &ldquo;Manage List&rdquo; to add your
                credentials.
              </p>
            </div>
          ) : (
            items.map((item, idx) => (
              <Reveal key={item.id} delayMs={Math.min(idx * 50, 200)}>
                <div className="grid grid-cols-1 gap-4 py-7 md:grid-cols-12 md:gap-8">
                  <div className="md:col-span-3">
                    <p className="font-display text-xl font-semibold tracking-tight text-pine">
                      {item.code}
                    </p>
                    {item.year && (
                      <p className="mt-1 text-sm text-ink-muted tabular-nums">{item.year}</p>
                    )}
                  </div>

                  <div className={managing ? 'md:col-span-7' : 'md:col-span-9'}>
                    <h3 className="font-display text-xl font-medium text-slate-deep">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-ink-secondary">{item.issuer}</p>
                    {item.description && (
                      <p className="mt-2.5 max-w-[62ch] text-[15px] leading-relaxed text-ink-muted">
                        {item.description}
                      </p>
                    )}
                  </div>

                  {managing && (
                    <div className="flex items-start gap-2 md:col-span-2 md:justify-end">
                      <button
                        type="button"
                        onClick={() => handleStartEdit(item)}
                        aria-label={`Edit ${item.title}`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-line bg-surface text-ink-secondary transition-colors hover:border-slate-deep hover:text-slate-deep cursor-pointer"
                      >
                        <Pencil className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(item.id)}
                        aria-label={`Remove ${item.title}`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-line bg-surface text-ink-secondary transition-colors hover:border-red-700 hover:text-red-800 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  )}
                </div>
              </Reveal>
            ))
          )}
        </div>

        {/* Owner management panel */}
        {managing && (
          <div className="animate-panel-fade mt-8 border border-line bg-surface p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4">
              <div>
                <h3 className="font-display text-xl font-medium text-slate-deep">
                  {editingId ? 'Edit Certification' : 'Add a Certification'}
                </h3>
                <p className="mt-1 text-sm text-ink-muted">
                  Changes are saved right in this browser so you can preview your full list.
                </p>
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-secondary underline decoration-line underline-offset-4 hover:text-slate-deep cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset Samples
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                <div className="sm:col-span-3">
                  <label htmlFor="cert-code" className="mb-1 block text-sm font-medium text-slate-deep">
                    Abbreviation
                  </label>
                  <input
                    id="cert-code"
                    type="text"
                    value={form.code}
                    onChange={(e) => setForm((prev) => ({ ...prev, code: e.target.value }))}
                    placeholder="e.g. CPDT-KA"
                    className={inputClass}
                  />
                </div>
                <div className="sm:col-span-6">
                  <label htmlFor="cert-title" className="mb-1 block text-sm font-medium text-slate-deep">
                    Full Title
                  </label>
                  <input
                    id="cert-title"
                    type="text"
                    value={form.title}
                    onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
                    placeholder="e.g. Certified Professional Dog Trainer"
                    className={inputClass}
                  />
                </div>
                <div className="sm:col-span-3">
                  <label htmlFor="cert-year" className="mb-1 block text-sm font-medium text-slate-deep">
                    Year
                  </label>
                  <input
                    id="cert-year"
                    type="text"
                    value={form.year}
                    onChange={(e) => setForm((prev) => ({ ...prev, year: e.target.value }))}
                    placeholder="2025"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="cert-issuer" className="mb-1 block text-sm font-medium text-slate-deep">
                  Issuing Organization
                </label>
                <input
                  id="cert-issuer"
                  type="text"
                  value={form.issuer}
                  onChange={(e) => setForm((prev) => ({ ...prev, issuer: e.target.value }))}
                  placeholder="e.g. Certification Council for Professional Dog Trainers"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="cert-desc" className="mb-1 block text-sm font-medium text-slate-deep">
                  Short Note <span className="font-normal text-ink-muted">(optional)</span>
                </label>
                <textarea
                  id="cert-desc"
                  rows={2}
                  value={form.description}
                  onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
                  placeholder="Briefly describe what this certification covers for prospective clients."
                  className={`${inputClass} resize-y`}
                />
              </div>

              {error && <p className="text-xs font-medium text-red-800">{error}</p>}

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-sm bg-pine px-4.5 py-2 text-sm font-medium text-white transition-colors hover:bg-pine-hover cursor-pointer"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  {editingId ? 'Save Changes' : 'Add Certification'}
                </button>
                {editingId && (
                  <button
                    type="button"
                    onClick={handleStartAdd}
                    className="min-h-[42px] px-3 text-sm font-medium text-ink-secondary hover:text-slate-deep cursor-pointer"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}
