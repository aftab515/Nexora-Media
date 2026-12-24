import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { prefersReducedMotion } from '../lib/motion';
import type { AuditInput } from '../lib/auditEngine';

const INDUSTRIES = [
  'Clinic / Healthcare',
  'Clothing / Fashion Brand',
  'Restaurant / Cafe',
  'Salon / Aesthetics',
  'Real Estate / Builders',
  'Academy / Education',
  'E-Commerce / Retail',
  'Other Local Business',
];

const SITUATIONS = [
  'Posting regularly but getting zero sales/inquiries',
  'Inconsistent posting & basic template designs',
  'Boosting posts on FB/IG but wasting ad budget',
  'New brand / Need complete social media setup',
];

const GOALS = [
  'Generate More Sales & WhatsApp Leads',
  'Upgrade Feed & High-Retention Reels',
  'Scale with Targeted Meta Ads',
  'Full End-to-End Social Media Management',
];

const EMPTY: AuditInput = { brandName: '', industry: '', pageLink: '', situation: '', goal: '' };

type Choice = 'industry' | 'situation' | 'goal';

const STEPS: { title: string; field: 'brandName' | Choice; options?: string[]; missing: string }[] = [
  { title: 'What is your business called?', field: 'brandName', missing: 'Enter your business name to continue.' },
  { title: 'What kind of business is it?', field: 'industry', options: INDUSTRIES, missing: 'Pick the closest match to continue.' },
  { title: 'Where are you right now?', field: 'situation', options: SITUATIONS, missing: 'Pick the one that sounds most like you.' },
  { title: 'What do you want most?', field: 'goal', options: GOALS, missing: 'Pick one goal to continue.' },
];

const inputClasses =
  'w-full rounded-2xl border border-forest-700/20 bg-white px-5 py-4 text-lg text-forest-800 outline-none transition-[border-color,box-shadow] duration-300 placeholder:text-forest-400 focus:border-gold-500 focus:ring-4 focus:ring-gold-300/50';

// Keeps "E-Commerce" whole and never starts a line with the slash.
const tidy = (label: string) => label.replace('-', '\u2011').replace(' / ', '\u00a0/ ');

/** The growth planner's questions, one at a time. Picking a tile moves on by itself. */
export default function PlannerSteps({ onComplete }: { onComplete: (input: AuditInput) => void }) {
  const [form, setForm] = useState<AuditInput>(EMPTY);
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [incomplete, setIncomplete] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const byPointer = useRef(false);
  const advance = useRef(0);

  useEffect(() => {
    if (!moved.current) return;
    heading.current?.focus({ preventScroll: true });
    // Steps differ in height, so bring the question back if it slid out of view.
    const top = heading.current?.getBoundingClientRect().top ?? 0;
    if (top < 120 || top > window.innerHeight * 0.6) {
      heading.current?.closest('form')?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    }
  }, [step]);
  useEffect(() => () => clearTimeout(advance.current), []);

  const { title, field, options, missing } = STEPS[step];
  const last = step === STEPS.length - 1;

  const go = (to: number) => {
    clearTimeout(advance.current);
    moved.current = true;
    setIncomplete(false);
    setDirection(to > step ? 1 : -1);
    setStep(to);
  };

  const next = (input: AuditInput) => {
    if (!input[field].trim()) {
      setIncomplete(true);
      return;
    }
    if (last) onComplete({ ...input, brandName: input.brandName.trim(), pageLink: input.pageLink.trim() });
    else go(step + 1);
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    next(form);
  };

  // A tap or click moves on after the tick is seen. Arrow keys only change the
  // selection, so keyboard users press Enter or Next when they are ready.
  const pick = (value: string) => {
    const input = { ...form, [field]: value };
    setForm(input);
    setIncomplete(false);
    if (!byPointer.current) return;
    byPointer.current = false;
    clearTimeout(advance.current);
    advance.current = window.setTimeout(() => next(input), 380);
  };

  return (
    <form onSubmit={submit} noValidate className="flex min-h-[560px] flex-col [overflow-anchor:none] overflow-hidden rounded-[2rem] bg-cream p-6 text-forest-700 shadow-popular sm:p-10">
      <div className="flex items-center gap-2" aria-hidden="true">
        {STEPS.map(({ field: name }, i) => (
          <div key={name} className="h-1.5 flex-1 overflow-hidden rounded-full bg-forest-700/10">
            <div className="h-full origin-left rounded-full bg-gold-500 transition-transform duration-700 ease-out" style={{ transform: `scaleX(${i <= step ? 1 : 0})` }} />
          </div>
        ))}
      </div>
      <p className="mt-4 text-sm text-forest-500">Question {step + 1} of {STEPS.length}</p>

      <div key={step} className={`mt-6 flex-1 ${moved.current ? (direction > 0 ? 'slide-next' : 'slide-back') : ''}`}>
        <h3 ref={heading} tabIndex={-1} id="planner-question" className="font-serif text-3xl font-medium leading-tight outline-none sm:text-4xl">
          {title}
        </h3>

        {!options && (
          <div className="mt-8 space-y-6">
            <div>
              <label htmlFor="brand-name" className="mb-2 block font-semibold">Business or brand name</label>
              <input
                id="brand-name"
                type="text"
                name="brandName"
                autoComplete="organization"
                maxLength={120}
                aria-required="true"
                aria-invalid={incomplete}
                aria-describedby={incomplete ? 'planner-error' : undefined}
                value={form.brandName}
                onChange={(e) => { setForm({ ...form, brandName: e.target.value }); setIncomplete(false); }}
                className={inputClasses}
              />
            </div>
            <div>
              <label htmlFor="page-link" className="mb-2 block font-semibold">
                Instagram or Facebook page <span className="font-normal text-forest-500">(optional)</span>
              </label>
              <input
                id="page-link"
                type="text"
                name="pageLink"
                maxLength={300}
                value={form.pageLink}
                onChange={(e) => setForm({ ...form, pageLink: e.target.value })}
                placeholder="@yourbrand"
                className={inputClasses}
              />
            </div>
          </div>
        )}

        {options && (
          <div role="radiogroup" aria-labelledby="planner-question" className={`mt-8 grid gap-3 ${options.length > 4 ? 'grid-cols-2' : ''}`}>
            {options.map((option, i) => {
              const checked = form[field] === option;
              return (
                <label
                  key={option}
                  onPointerDown={() => { byPointer.current = true; }}
                  className={`rise group relative flex min-h-[60px] cursor-pointer items-center justify-between gap-3 rounded-2xl border px-3.5 py-3 text-[15px] leading-snug sm:text-base transition-[background-color,border-color,color] duration-300 has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-gold-500 sm:px-5 ${checked ? 'border-forest-700 bg-forest-700 text-cream' : 'border-forest-700/20 bg-white hover:border-gold-500'}`}
                  style={{ '--d': `${0.08 + i * 0.045}s` } as React.CSSProperties}
                >
                  <input
                    type="radio"
                    name={field}
                    value={option}
                    checked={checked}
                    onChange={() => undefined}
                    onClick={() => pick(option)}
                    className="sr-only"
                  />
                  <span className="min-w-0">{tidy(option)}</span>
                  <Check size={18} aria-hidden="true" className={`shrink-0 transition-[scale,opacity] duration-300 ease-out ${checked ? 'text-gold-400' : 'scale-0 opacity-0'}`} />
                </label>
              );
            })}
          </div>
        )}
      </div>

      {incomplete && <p id="planner-error" role="alert" className="mt-5 font-medium text-[#9B2C1F]">{missing}</p>}

      <div className="mt-8 flex items-center justify-between gap-3">
        {step > 0 ? (
          <button type="button" onClick={() => go(step - 1)} className="inline-flex min-h-[48px] items-center gap-2 font-semibold text-forest-700 hover:text-gold-600">
            <ArrowLeft size={17} aria-hidden="true" /> Back
          </button>
        ) : <span />}
        <button type="submit" className="btn btn-green">
          {last ? 'Show my growth plan' : 'Next'} <ArrowRight size={17} className="btn-arrow" aria-hidden="true" />
        </button>
      </div>
      <p className="mt-6 text-sm leading-relaxed text-forest-500">
        Free, no sign-up. Answers stay in your browser until you choose to share or copy them. Do not enter sensitive information.
      </p>
    </form>
  );
}
