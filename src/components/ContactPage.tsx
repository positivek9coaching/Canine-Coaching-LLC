import { useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, RotateCcw, Send } from 'lucide-react';
import {
  BUSINESS_EMAIL,
  CONTACT_CONTENT,
  IMAGES,
  SERVICE_AREA_LINE,
} from '../data/siteData';
import { EditorialImage } from './EditorialImage';

const STORAGE_KEY = 'canine_coaching_last_inquiry_v2';

interface InquiryFormData {
  ownerName: string;
  email: string;
  phone: string;
  neighborhood: string;
  dogDetails: string;
  description: string;
}

interface SavedInquiry extends InquiryFormData {
  submittedAt: string;
}

interface FormErrors {
  ownerName?: string;
  email?: string;
  phone?: string;
  neighborhood?: string;
  dogDetails?: string;
  description?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[0-9+().\s-]{7,}$/;

function buildMailtoHref(inquiry: SavedInquiry): string {
  const subject = encodeURIComponent(
    `Free 15-Minute Discovery Call Request — ${inquiry.ownerName}`
  );
  const body = encodeURIComponent(
    [
      `Your Name: ${inquiry.ownerName}`,
      `Email Address: ${inquiry.email}`,
      `Phone Number: ${inquiry.phone}`,
      `Neighborhood / Zip Code: ${inquiry.neighborhood}`,
      `Dog's Name, Age & Breed: ${inquiry.dogDetails}`,
      '',
      'Briefly describe what you are experiencing with your dog:',
      inquiry.description,
    ].join('\n')
  );

  return `mailto:${BUSINESS_EMAIL}?subject=${subject}&body=${body}`;
}

export function ContactPage() {
  const [form, setForm] = useState<InquiryFormData>({
    ownerName: '',
    email: '',
    phone: '',
    neighborhood: '',
    dogDetails: '',
    description: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [savedInquiry, setSavedInquiry] = useState<SavedInquiry | null>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SavedInquiry) : null;
    } catch {
      return null;
    }
  });
  const [showConfirmation, setShowConfirmation] = useState(false);

  const validate = (data: InquiryFormData): FormErrors => {
    const next: FormErrors = {};
    if (!data.ownerName.trim()) {
      next.ownerName = 'Please enter your name.';
    }
    if (!data.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!EMAIL_PATTERN.test(data.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!data.phone.trim()) {
      next.phone = 'Please enter your phone number.';
    } else if (!PHONE_PATTERN.test(data.phone.trim())) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (!data.neighborhood.trim()) {
      next.neighborhood = 'Please enter your neighborhood or zip code.';
    }
    if (!data.dogDetails.trim()) {
      next.dogDetails = 'Please include your dog’s name, age, and breed.';
    }
    if (data.description.trim().length < 10) {
      next.description = 'Please briefly describe what you are experiencing with your dog.';
    }
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const record: SavedInquiry = {
      ownerName: form.ownerName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      neighborhood: form.neighborhood.trim(),
      dogDetails: form.dogDetails.trim(),
      description: form.description.trim(),
      submittedAt: new Date().toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage errors in restricted contexts
    }

    setSavedInquiry(record);
    setShowConfirmation(true);
  };

  const inputClass = (hasError?: boolean) =>
    `w-full rounded-sm border bg-surface px-3.5 py-2.5 text-[15px] text-slate-deep placeholder:text-ink-muted/70 transition-colors focus:border-pine focus:outline-none ${
      hasError ? 'border-red-700' : 'border-line hover:border-ink-muted'
    }`;

  return (
    <div>
      {/* Page title header */}
      <section className="border-b border-line bg-band py-14 sm:py-18">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <p className="text-xs font-semibold tracking-[0.09em] text-pine uppercase">Contact</p>
          <h1 className="font-display mt-2 text-[clamp(2rem,3.6vw,3rem)] font-semibold text-slate-deep">
            {CONTACT_CONTENT.heading}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink-secondary sm:text-lg">
            {CONTACT_CONTENT.intro}
          </p>
        </div>
      </section>

      <section className="bg-surface py-16 sm:py-22">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left column: service area, email, calm consultation image */}
            <div className="space-y-8 lg:col-span-5">
              <div className="space-y-5 border-b border-line pb-8">
                <div>
                  <h2 className="font-display text-lg font-semibold text-slate-deep">Email</h2>
                  <a
                    href={`mailto:${BUSINESS_EMAIL}`}
                    className="mt-2 inline-flex items-center gap-2 text-[15px] font-medium text-pine underline decoration-pine/35 underline-offset-4 hover:text-pine-hover hover:decoration-pine"
                  >
                    <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {BUSINESS_EMAIL}
                  </a>
                </div>

                <div>
                  <h2 className="font-display text-lg font-semibold text-slate-deep">
                    Service Area
                  </h2>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-ink-secondary">
                    {SERVICE_AREA_LINE}
                  </p>
                </div>
              </div>

              <EditorialImage
                src={IMAGES.consultation.src}
                alt={IMAGES.consultation.alt}
                aspectClass="aspect-[4/3]"
                fallbackLabel="Canine Coaching, LLC"
              />

              {savedInquiry && !showConfirmation && (
                <div className="border border-line bg-canvas p-5 text-sm">
                  <p className="font-semibold text-slate-deep">
                    Saved request ({savedInquiry.submittedAt})
                  </p>
                  <p className="mt-1 text-ink-secondary">
                    {savedInquiry.ownerName} · {savedInquiry.dogDetails}
                  </p>
                  <button
                    type="button"
                    onClick={() => setShowConfirmation(true)}
                    className="mt-2.5 text-sm font-medium text-pine underline underline-offset-4 hover:text-pine-hover cursor-pointer"
                  >
                    View summary &amp; email link
                  </button>
                </div>
              )}
            </div>

            {/* Right column: exact 6-field form */}
            <div className="lg:col-span-7">
              <div className="border border-line bg-canvas p-6 sm:p-9">
                {showConfirmation && savedInquiry ? (
                  <div className="animate-panel-fade space-y-6">
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-6 w-6 shrink-0 text-pine"
                        aria-hidden="true"
                      />
                      <div>
                        <h2 className="font-display text-2xl font-semibold text-slate-deep">
                          Your request is ready to send
                        </h2>
                        <p className="mt-1.5 text-[15px] leading-relaxed text-ink-secondary">
                          Your details are saved in this browser. Click below to open your email
                          client with everything pre-filled for{' '}
                          <span className="font-medium text-slate-deep">{BUSINESS_EMAIL}</span>.
                        </p>
                      </div>
                    </div>

                    <dl className="divide-y divide-line border-t border-b border-line text-[15px]">
                      <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3">
                        <dt className="text-ink-muted">Your Name</dt>
                        <dd className="font-medium text-slate-deep sm:col-span-2">
                          {savedInquiry.ownerName}
                        </dd>
                      </div>
                      <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3">
                        <dt className="text-ink-muted">Email Address</dt>
                        <dd className="font-medium text-slate-deep sm:col-span-2">
                          {savedInquiry.email}
                        </dd>
                      </div>
                      <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3">
                        <dt className="text-ink-muted">Phone Number</dt>
                        <dd className="font-medium text-slate-deep tabular-nums sm:col-span-2">
                          {savedInquiry.phone}
                        </dd>
                      </div>
                      <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3">
                        <dt className="text-ink-muted">Neighborhood / Zip</dt>
                        <dd className="font-medium text-slate-deep sm:col-span-2">
                          {savedInquiry.neighborhood}
                        </dd>
                      </div>
                      <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3">
                        <dt className="text-ink-muted">Dog</dt>
                        <dd className="font-medium text-slate-deep sm:col-span-2">
                          {savedInquiry.dogDetails}
                        </dd>
                      </div>
                      <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3">
                        <dt className="text-ink-muted">Details</dt>
                        <dd className="leading-relaxed text-ink-secondary sm:col-span-2">
                          {savedInquiry.description}
                        </dd>
                      </div>
                    </dl>

                    <div className="flex flex-wrap items-center gap-5">
                      <a
                        href={buildMailtoHref(savedInquiry)}
                        className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm bg-pine px-5 py-2.5 text-[15px] font-medium text-white transition-colors hover:bg-pine-hover whitespace-nowrap"
                      >
                        <Send className="h-4 w-4" aria-hidden="true" />
                        Send via Email App
                      </a>
                      <button
                        type="button"
                        onClick={() => setShowConfirmation(false)}
                        className="inline-flex min-h-[44px] items-center gap-2 text-[15px] font-medium text-ink-secondary transition-colors hover:text-slate-deep cursor-pointer"
                      >
                        <RotateCcw className="h-4 w-4" aria-hidden="true" />
                        Edit Details
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div>
                      <label
                        htmlFor="ownerName"
                        className="mb-1.5 block text-sm font-medium text-slate-deep"
                      >
                        Your Name
                      </label>
                      <input
                        id="ownerName"
                        type="text"
                        autoComplete="name"
                        value={form.ownerName}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, ownerName: e.target.value }))
                        }
                        aria-invalid={Boolean(errors.ownerName)}
                        className={inputClass(Boolean(errors.ownerName))}
                      />
                      {errors.ownerName && (
                        <p className="mt-1.5 text-xs font-medium text-red-800">{errors.ownerName}</p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="email"
                          className="mb-1.5 block text-sm font-medium text-slate-deep"
                        >
                          Email Address
                        </label>
                        <input
                          id="email"
                          type="email"
                          autoComplete="email"
                          value={form.email}
                          onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                          aria-invalid={Boolean(errors.email)}
                          className={inputClass(Boolean(errors.email))}
                        />
                        {errors.email && (
                          <p className="mt-1.5 text-xs font-medium text-red-800">{errors.email}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="phone"
                          className="mb-1.5 block text-sm font-medium text-slate-deep"
                        >
                          Phone Number
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          autoComplete="tel"
                          value={form.phone}
                          onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                          aria-invalid={Boolean(errors.phone)}
                          className={inputClass(Boolean(errors.phone))}
                        />
                        {errors.phone && (
                          <p className="mt-1.5 text-xs font-medium text-red-800">{errors.phone}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="neighborhood"
                          className="mb-1.5 block text-sm font-medium text-slate-deep"
                        >
                          Neighborhood / Zip Code
                        </label>
                        <input
                          id="neighborhood"
                          type="text"
                          value={form.neighborhood}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, neighborhood: e.target.value }))
                          }
                          aria-invalid={Boolean(errors.neighborhood)}
                          className={inputClass(Boolean(errors.neighborhood))}
                        />
                        {errors.neighborhood && (
                          <p className="mt-1.5 text-xs font-medium text-red-800">
                            {errors.neighborhood}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="dogDetails"
                          className="mb-1.5 block text-sm font-medium text-slate-deep"
                        >
                          Dog’s Name, Age &amp; Breed
                        </label>
                        <input
                          id="dogDetails"
                          type="text"
                          value={form.dogDetails}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, dogDetails: e.target.value }))
                          }
                          aria-invalid={Boolean(errors.dogDetails)}
                          className={inputClass(Boolean(errors.dogDetails))}
                        />
                        {errors.dogDetails && (
                          <p className="mt-1.5 text-xs font-medium text-red-800">
                            {errors.dogDetails}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="description"
                        className="mb-1.5 block text-sm font-medium text-slate-deep"
                      >
                        Briefly describe what you are experiencing with your dog:
                      </label>
                      <textarea
                        id="description"
                        rows={5}
                        value={form.description}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, description: e.target.value }))
                        }
                        aria-invalid={Boolean(errors.description)}
                        className={`${inputClass(Boolean(errors.description))} resize-y`}
                      />
                      {errors.description && (
                        <p className="mt-1.5 text-xs font-medium text-red-800">
                          {errors.description}
                        </p>
                      )}
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="inline-flex min-h-[46px] w-full items-center justify-center rounded-sm bg-pine px-6 py-3 text-[15px] font-medium text-white transition-colors hover:bg-pine-hover sm:w-auto cursor-pointer whitespace-nowrap"
                      >
                        {CONTACT_CONTENT.submitButton}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
