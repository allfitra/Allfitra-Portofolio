import { useState } from 'react';
import { SendHorizontal, Shuffle, X } from 'lucide-react';

import { Reveal } from '@/components/Reveal';

import { SUGGESTED_QUESTIONS } from './suggestions';

const MIN_WORDS = 3;
const MAX_LENGTH = 1000;

// Format ini juga dibaca halaman pesan masuk untuk memisahkan pertanyaan dan jawaban.
const withQuestion = (question, message) => (question ? `${question}\n>>>\n${message}` : message);

/** Dipakai di beranda dan /send-message. `children` tampil di bawah teks pengantar. */
export const MessagePanel = ({ heading: Heading = 'h2', ideaCount = 2, children }) => {
  const [firstIdea, setFirstIdea] = useState(0);
  const [question, setQuestion] = useState(''); // kosong berarti pesan bebas
  const [name, setName] = useState('');
  const [text, setText] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [hint, setHint] = useState('');

  const ideas = Array.from(
    { length: ideaCount },
    (_, offset) => SUGGESTED_QUESTIONS[(firstIdea + offset) % SUGGESTED_QUESTIONS.length]
  );

  const pickQuestion = (idea) => {
    setQuestion(idea);
    document.getElementById('secret-message').focus();
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const message = text.trim();
    if (message.split(/\s+/).filter(Boolean).length < MIN_WORDS) {
      setHint(`Pesannya kependekan, tulis minimal ${MIN_WORDS} kata ya.`);
      return;
    }
    setHint('');
    setStatus('sending');
    try {
      // Firebase baru diunduh saat ada pesan yang dikirim.
      const { postMessage } = await import('@/database/fetch-api');
      await postMessage({
        username: name.trim() || 'anonymous',
        message: withQuestion(question, message),
        createdAt: new Date().toISOString(),
      });
      setText('');
      setQuestion('');
      setName('');
      setStatus('sent');
    } catch {
      setStatus('error');
      setHint('Pesan gagal terkirim. Tulisanmu masih ada, coba kirim lagi.');
    }
  };

  return (
    <section id="message" className="flex min-h-[100svh] p-2 md:p-3">
      <div className="flex w-full items-center rounded-[36px] bg-[var(--coral)] text-[#081311] md:rounded-[52px]">
        <div className="shell grid !max-w-7xl grid-cols-1 gap-8 pb-8 pt-20 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16">
          <Reveal>
            <Heading className="text-4xl font-black leading-[0.95] sm:text-5xl lg:text-6xl xl:text-7xl">
              Kirim pesan rahasia
            </Heading>
            <p className="mt-4 max-w-md font-medium leading-relaxed lg:mt-6 lg:text-lg">
              Kritik, curhat, atau pertanyaan yang malu kamu tanyakan langsung. Namamu tidak perlu
              ditulis.
            </p>
            {children}
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={handleSubmit} noValidate className="rounded-[28px] bg-white p-3">
              {question && (
                <div className="flex items-start gap-2 rounded-2xl bg-[#e9efec] py-1.5 pl-4 pr-1.5 text-sm">
                  <p className="flex-1 py-1.5 leading-snug">{question}</p>
                  <button
                    type="button"
                    onClick={() => setQuestion('')}
                    aria-label="Batal pakai pertanyaan"
                    className="grid h-8 w-8 shrink-0 place-items-center rounded-full transition-colors hover:bg-white"
                  >
                    <X size={16} aria-hidden="true" />
                  </button>
                </div>
              )}
              <label htmlFor="secret-message" className="sr-only">
                Pesan
              </label>
              <textarea
                id="secret-message"
                rows={question ? 2 : 3}
                maxLength={MAX_LENGTH - withQuestion(question, '').length}
                value={text}
                onChange={(event) => {
                  setText(event.target.value);
                  if (status !== 'sending') setStatus('idle');
                }}
                placeholder={question ? 'Tulis jawabanmu di sini' : 'Tulis apa saja di sini'}
                className="block w-full resize-none border-0 bg-transparent px-4 pb-2 pt-3 text-lg placeholder:text-[#5c6e68] focus:ring-0"
              />
              <div className="flex items-center gap-3 border-t border-[#dfe6e3] pl-4 pt-3">
                <label htmlFor="secret-name" className="sr-only">
                  Nama samaran (opsional)
                </label>
                <input
                  id="secret-name"
                  maxLength={50}
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Nama samaran (opsional)"
                  className="min-w-0 flex-1 border-0 bg-transparent p-0 text-sm placeholder:text-[#5c6e68] focus:ring-0"
                />
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="pill-btn bg-[#081311] text-white disabled:opacity-60"
                >
                  {status === 'sending' ? 'Mengirim…' : 'Kirim'}
                  <SendHorizontal size={18} aria-hidden="true" />
                </button>
              </div>
            </form>
            <p role="status" className="mt-3 px-1 font-semibold empty:hidden">
              {status === 'sent' ? 'Pesan terkirim. Terima kasih!' : hint}
            </p>

            <div className="mt-4 flex items-center justify-between gap-4 px-1 text-sm font-semibold">
              <p>Bingung mau nulis apa? Coba salah satu ide ini.</p>
              <button
                type="button"
                onClick={() =>
                  setFirstIdea((current) => (current + ideaCount) % SUGGESTED_QUESTIONS.length)
                }
                className="flex shrink-0 items-center gap-2 py-1 underline-offset-4 hover:underline"
              >
                <Shuffle size={16} aria-hidden="true" /> Ide lain
              </button>
            </div>
            <ul className="mt-2 grid gap-2 sm:grid-cols-2">
              {ideas.map((idea) => (
                <li key={idea}>
                  <button
                    type="button"
                    onClick={() => pickQuestion(idea)}
                    aria-pressed={question === idea}
                    className="h-full w-full rounded-2xl bg-[#ff9279] px-4 py-3 text-left text-sm font-medium leading-snug transition-colors hover:bg-[#ffb3a1] aria-pressed:bg-[#081311] aria-pressed:text-white"
                  >
                    {idea}
                  </button>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
