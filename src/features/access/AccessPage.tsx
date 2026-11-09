import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useId, useState, type FormEvent } from 'react';

import { access, type LibraryItem } from '@/shared/content';
import { Button, ButtonLink, cn, ContentRow, Eyebrow, ShortPage } from '@/shared/design-system';
import { duration, easing, libraryItem, libraryList } from '@/shared/motion/tokens';
import { navigate, useLocation } from '@/shared/router';

import { clearSession, readSession, writeSession, type Session } from './session';

type View = 'signIn' | 'sent' | 'expired' | 'empty' | 'library';

/**
 * Estados de demonstração por URL: ?token=demo (link válido), ?token=expired, ?order=pending, ?download=fail.
 */
export function AccessPage() {
  const { search } = useLocation();
  const [, setSignedOut] = useState(0);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const token = search.get('token');
  const pending = search.get('order') === 'pending';

  // Link mágico válido: abre a sessão e tira o token da URL (não fica no histórico).
  useEffect(() => {
    if (token !== 'demo') return;
    writeSession(sentTo ?? readSession()?.email ?? 'sam@example.com');
    navigate('/access', { replace: true });
  }, [token, sentTo]);

  // A sessão é relida a cada render: o link mágico pode tê-la acabado de gravar.
  const current = readSession();
  let view: View = 'signIn';
  if (token === 'expired') view = 'expired';
  else if (pending) view = 'empty';
  else if (current) view = 'library';
  else if (sentTo) view = 'sent';

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={view}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: duration.reduced } }}
      >
        {view === 'signIn' && <SignIn onSent={setSentTo} />}
        {view === 'sent' && sentTo && (
          <Simple title={access.sent.title} body={access.sent.body(sentTo)}>
            <ButtonLink href="/access?token=demo">{access.sent.demo}</ButtonLink>
            <Button variant="secondary" onClick={() => setSentTo(null)}>
              {access.sent.other}
            </Button>
          </Simple>
        )}
        {view === 'expired' && (
          <Simple title={access.expired.title} body={access.expired.body}>
            <ButtonLink href="/access">{access.expired.cta}</ButtonLink>
          </Simple>
        )}
        {view === 'empty' && <Empty />}
        {view === 'library' && current && (
          <Library
            session={current}
            fail={search.get('download') === 'fail'}
            onSignOut={() => {
              clearSession();
              setSentTo(null);
              setSignedOut((n) => n + 1);
            }}
          />
        )}
      </motion.div>
    </AnimatePresence>
  );
}

function Simple({ title, body, children }: { title: string; body: string; children?: React.ReactNode }) {
  return (
    <ShortPage>
      <div className="max-w-[40rem]">
        <ShortPage.Item>
          <Eyebrow>{access.eyebrow}</Eyebrow>
        </ShortPage.Item>
        <ShortPage.Item as="h1" className="mt-4 display text-display-l">
          {title}
        </ShortPage.Item>
        <ShortPage.Item as="p" className="mt-5 text-body-l text-on-deep-muted">
          <span role="status">{body}</span>
        </ShortPage.Item>
        {children && <ShortPage.Item className="mt-8 flex flex-col gap-4 sm:flex-row">{children}</ShortPage.Item>}
      </div>
    </ShortPage>
  );
}

function SignIn({ onSent }: { onSent: (email: string) => void }) {
  const id = useId();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setError(access.signIn.error);
      return;
    }
    setSending(true);
    window.setTimeout(() => onSent(email.trim()), 900);
  }

  return (
    <ShortPage>
      <div className="max-w-[36rem]">
        <ShortPage.Item>
          <Eyebrow>{access.eyebrow}</Eyebrow>
        </ShortPage.Item>
        <ShortPage.Item as="h1" className="mt-4 display text-display-m">
          {access.signIn.title}
        </ShortPage.Item>
        <ShortPage.Item>
          <form noValidate onSubmit={submit} className="mt-8">
            <label htmlFor={id} className="mb-2 block label text-sky">
              {access.signIn.label}
            </label>
            <input
              id={id}
              type="email"
              autoComplete="email"
              inputMode="email"
              placeholder={access.signIn.placeholder}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError('');
              }}
              aria-invalid={!!error}
              aria-describedby={error ? `${id}-err` : `${id}-note`}
              disabled={sending}
              className={cn(
                'block min-h-14 w-full rounded-sm border-2 bg-white px-4 text-body-m text-ink transition-colors duration-(--motion-duration-fast) placeholder:text-ink-muted focus:border-line focus:outline-none',
                error ? 'border-error' : 'border-white',
              )}
            />
            <AnimatePresence>
              {error && (
                <motion.p
                  id={`${id}-err`}
                  className="mt-2 text-body-s font-bold text-line"
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: duration.fast }}
                >
                  {error}
                </motion.p>
              )}
            </AnimatePresence>
            <Button type="submit" disabled={sending} aria-busy={sending} className="mt-6 w-full sm:w-auto">
              {sending ? access.signIn.sending : access.signIn.submit}
            </Button>
            <p id={`${id}-note`} className="mt-4 text-body-s text-on-deep-muted">
              {access.signIn.note}
            </p>
          </form>
        </ShortPage.Item>
      </div>
    </ShortPage>
  );
}

// Demonstração: na primeira verificação (10 s) o pagamento "confirma" e a biblioteca abre.
function Empty() {
  useEffect(() => {
    const t = window.setTimeout(() => {
      writeSession(readSession()?.email ?? 'sam@example.com');
      navigate('/access', { replace: true });
    }, 10_000);
    return () => window.clearTimeout(t);
  }, []);
  return (
    <Simple title={access.empty.title} body={access.empty.body}>
      <p className="text-body-s text-on-deep-muted">{access.empty.checking}</p>
    </Simple>
  );
}

function Library({ session, onSignOut, fail }: { session: Session; onSignOut: () => void; fail: boolean }) {
  return (
    <ShortPage>
      <div className="max-w-[52rem]">
        <ShortPage.Item>
          <Eyebrow>{access.eyebrow}</Eyebrow>
        </ShortPage.Item>
        <ShortPage.Item as="h1" className="mt-4 display text-display-l">
          {access.library.title}
        </ShortPage.Item>
        <ShortPage.Item className="mt-4 flex flex-wrap items-center gap-x-3 text-body-s text-on-deep-muted">
          <span>{access.library.signedIn(session.email)}</span>
          <button type="button" onClick={onSignOut} className="min-h-11 underline underline-offset-4 hover:text-white">
            {access.library.signOut}
          </button>
        </ShortPage.Item>
        <motion.ul variants={libraryList} className="mt-4">
          {access.library.items.map((it) => (
            <motion.li key={it.title} variants={libraryItem}>
              <ContentRow title={it.title} sub={it.sub} format={it.format} action={<Action item={it} fail={fail} />} />
            </motion.li>
          ))}
        </motion.ul>
        <ShortPage.Item as="p" className="mt-6 text-body-s text-on-deep-muted">
          {access.library.changelog}
        </ShortPage.Item>
      </div>
    </ShortPage>
  );
}

function Action({ item, fail }: { item: LibraryItem; fail: boolean }) {
  const [status, setStatus] = useState<'idle' | 'preparing' | 'ready' | 'failed'>('idle');
  const label = access.library.actions[item.action];
  const text = {
    idle: label,
    preparing: access.library.preparing,
    ready: access.library.ready,
    failed: access.library.failed,
  }[status];

  function run() {
    if (status === 'preparing') return;
    setStatus('preparing');
    window.setTimeout(() => setStatus(fail ? 'failed' : 'ready'), 1100);
  }

  return (
    <Button variant="secondary" size="sm" onClick={run} aria-label={`${label}: ${item.title}`} className="min-w-[9rem]">
      <span className="sr-only" aria-live="polite">
        {status !== 'idle' ? text : ''}
      </span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={status}
          aria-hidden
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 4 }}
          transition={{ duration: duration.fast, ease: easing.out }}
        >
          {text}
        </motion.span>
      </AnimatePresence>
    </Button>
  );
}
