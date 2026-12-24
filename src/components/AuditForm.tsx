import { useEffect, useRef, useState } from 'react';
import {
  Sparkles,
  MessageCircle,
  CheckCircle2,
  Copy,
  Share2,
  RotateCcw,
  TrendingUp,
  AlertTriangle,
  Target,
  Languages,
} from 'lucide-react';
import PlannerSteps from './PlannerSteps';
import Words from './Words';
import { prefersReducedMotion } from '../lib/motion';
import {
  diagnose,
  buildReportMessage,
  buildClientMessageEn,
  buildClientMessageUr,
  type AuditInput,
  type Diagnostic,
} from '../lib/auditEngine';
import { whatsappLink, WHATSAPP_DISPLAY } from '../constants';

type Phase = 'form' | 'result';

export default function AuditForm() {
  const [phase, setPhase] = useState<Phase>('form');
  const [form, setForm] = useState<AuditInput | null>(null);
  const resultHeading = useRef<HTMLHeadingElement>(null);
  const planner = useRef<HTMLDivElement>(null);
  const [copyFailed, setCopyFailed] = useState(false);
  const [result, setResult] = useState<Diagnostic | null>(null);
  const [lang, setLang] = useState<'en' | 'ur'>('en');
  const [copied, setCopied] = useState(false);

  const clientMessage = result && form
    ? lang === 'en'
      ? buildClientMessageEn(form, result)
      : buildClientMessageUr(form, result)
    : '';
  useEffect(() => {
    if (phase === 'result') resultHeading.current?.focus();
  }, [phase]);

  const complete = (input: AuditInput) => {
    setForm(input);
    setResult(diagnose(input));
    setPhase('result');
    planner.current?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
  };

  const reset = () => {
    setForm(null);
    setResult(null);
    setCopied(false);
    setCopyFailed(false);
    setPhase('form');
    requestAnimationFrame(() => document.getElementById('brand-name')?.focus());
  };

  const copyMessage = async () => {
    setCopyFailed(false);
    try {
      await navigator.clipboard.writeText(clientMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
      setCopyFailed(true);
    }
  };

  return (
    <section id="audit" className="relative isolate bg-cream py-24 lg:py-32">
      <div className="unfold absolute inset-0 -z-10 bg-forest-800" aria-hidden="true" />
      <div className="shell">
        <div className={phase === 'form' ? 'grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16' : ''}>
          <div className="lg:sticky lg:top-32 lg:self-start">
            <h2 className="title text-cream">
              <Words text="Build your preliminary growth plan" />
            </h2>
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-forest-100">
              Answer a few questions for a free, rule-based recommendation. This tool does not inspect your social page, advertising data or actual performance. Request a manual review for verified findings.
            </p>
          </div>

          <div ref={planner} className={phase === 'form' ? '' : 'mx-auto mt-12 max-w-5xl'}>
            {phase === 'form' && <PlannerSteps onComplete={complete} />}

            {phase === 'result' && result && form && (
              <div className="rise flex flex-col gap-6">
                <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-2">
                  <article className="flex flex-col rounded-[2rem] bg-white p-7 shadow-popular sm:p-8">
                    <div className="flex items-center justify-between gap-3">
                      <h3 ref={resultHeading} tabIndex={-1} className="font-serif text-xl font-semibold text-forest-700">
                        Preliminary Growth Recommendations
                      </h3>
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-forest-700 text-gold-400">
                        <TrendingUp size={19} />
                      </span>
                    </div>

                    <div className="mt-5 flex items-center justify-between rounded-2xl bg-forest-700 px-5 py-4">
                      <div>
                        <p className="font-serif text-xl font-bold text-cream">Based on your answers</p>
                        <p className="text-[13px] font-semibold text-gold-400">
                          {result.scoreLabel}
                        </p>
                      </div>
                      <Sparkles size={26} className="shrink-0 text-gold-400" />
                    </div>

                    <div className="mt-6">
                      <p className="flex items-center gap-2 text-sm font-bold text-forest-800">
                        <AlertTriangle size={16} className="text-gold-600" />
                        3 areas to investigate
                      </p>
                      <ul className="mt-3 flex flex-col gap-3">
                        {result.bottlenecks.map((b, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2.5 rounded-xl border border-sage-100 bg-cream px-4 py-3"
                          >
                            <span className="mt-0.5 font-serif text-sm font-bold text-gold-600">
                              {i + 1}.
                            </span>
                            <span className="text-[14px] leading-snug text-forest-500">Potential issue to verify: {b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6">
                      <p className="flex items-center gap-2 text-sm font-bold text-forest-800">
                        <Target size={16} className="text-sage-600" />
                        Recommended Nexora Growth Plan
                      </p>
                      <div className="mt-3 rounded-2xl border-2 border-sage-600 bg-sage-50 px-5 py-4">
                        <p className="font-serif text-xl font-semibold text-forest-700">
                          {result.planName}
                        </p>
                        <p className="text-sm font-bold text-sage-600">{result.planPrice}</p>
                        <ul className="mt-3 flex flex-col gap-2">
                          {result.planReasons.map((reason) => (
                            <li key={reason} className="flex items-start gap-2">
                              <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-sage-600" />
                              <span className="text-[13px] leading-snug text-forest-500">
                                {reason}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <a
                      href={whatsappLink(buildReportMessage(form, result))}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setCopied(false)}
                      className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-forest-700 px-6 py-3.5 text-center text-sm font-semibold text-cream transition-all duration-300 hover:bg-forest-600"
                    >
                      <MessageCircle size={17} />
                      Send Growth Plan to Nexora WhatsApp ({WHATSAPP_DISPLAY})
                    </a>
                  </article>

                  <article className="flex flex-col rounded-[2rem] border-2 border-gold-500/60 bg-white p-7 shadow-popular sm:p-8">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-serif text-xl font-semibold text-forest-700">
                        Draft Discussion Message
                      </h3>
                      <span className="flex items-center gap-1.5 rounded-full bg-forest-700 px-3 py-1.5 text-[11px] font-bold text-cream">
                        <Sparkles size={12} className="text-gold-400" />
                        REVIEW FIRST
                      </span>
                    </div>

                    <div className="mt-5 flex w-fit flex-wrap items-center gap-1 rounded-full border border-sage-200 bg-cream p-1">
                      <Languages size={14} className="ml-2 text-sage-600" />
                      {(['en', 'ur'] as const).map((code) => (
                        <button
                          key={code}
                          onClick={() => { setLang(code); setCopied(false); setCopyFailed(false); }}
                          aria-pressed={lang === code}
                          className={`rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-all duration-300 ${
                            lang === code
                              ? 'bg-forest-700 text-cream'
                              : 'text-forest-500 hover:text-sage-600'
                          }`}
                        >
                          {code === 'en' ? 'Professional English' : 'Natural Roman Urdu'}
                        </button>
                      ))}
                    </div>

                    <div className="mt-4 max-h-80 flex-1 overflow-y-auto rounded-2xl border border-sage-200 bg-cream p-5">
                      <p className="whitespace-pre-line text-left text-[13.5px] leading-relaxed text-forest-500">
                        {clientMessage}
                      </p>
                    </div>

                    <div className="mt-5 grid gap-3 sm:grid-cols-2">
                      <button
                        onClick={copyMessage}
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-forest-300 bg-white px-4 py-3 text-[13px] font-semibold text-forest-700 transition-all duration-300 hover:border-sage-600 hover:text-sage-600"
                      >
                        <Copy size={15} />
                        Copy Client Response
                      </button>
                      <a
                        href={`https://wa.me/?text=${encodeURIComponent(clientMessage)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-sage-600 px-4 py-3 text-[13px] font-semibold text-white transition-all duration-300 hover:bg-sage-500"
                      >
                        <Share2 size={15} />
                        Share via WhatsApp
                      </a>
                    </div>

                    {copyFailed && <p role="alert" className="mt-3 text-sm text-forest-700">Copy is unavailable in this browser. Select the message text and copy it manually, or use WhatsApp sharing.</p>}
                    {copied && (
                      <p role="status" className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-sage-50 px-4 py-2.5 text-[13px] font-semibold text-sage-700">
                        <CheckCircle2 size={15} />
                        Copied to Clipboard!
                      </p>
                    )}

                    <p className="mt-4 text-center text-[12px] text-forest-500">
                      Verify the suggested issues manually before sharing this draft with a client.
                    </p>
                  </article>
                </div>

                <div className="flex flex-col items-center gap-3">
                  <button
                    onClick={reset}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-forest-100 transition-colors duration-300 hover:text-gold-400"
                  >
                    <RotateCcw size={15} />
                    Start Another Growth Plan
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

