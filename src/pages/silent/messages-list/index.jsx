import { useCallback, useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { RefreshCw, Search } from 'lucide-react';

import { MainLayout } from '@/components/Layouts';
import { getMessages } from '@/database/fetch-api';

import { formatDate, parseMessage, readLastSeen, saveLastSeen } from './utils/message';

export const MessagesListPage = () => (
  <MainLayout title="Pesan masuk">
    <Helmet>
      <meta name="robots" content="noindex, nofollow" />
    </Helmet>
    <Inbox />
  </MainLayout>
);

const Inbox = () => {
  const [messages, setMessages] = useState([]);
  const [status, setStatus] = useState('loading'); // loading | ready | error
  const [query, setQuery] = useState('');
  const [lastSeen] = useState(readLastSeen);

  const load = useCallback(async () => {
    setStatus('loading');
    try {
      const latest = (await getMessages()).map(parseMessage).sort((a, b) => b.time - a.time);
      setMessages(latest);
      setStatus('ready');
      if (latest.length) saveLastSeen(latest[0].time);
    } catch {
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const isLoading = status === 'loading';
  const keyword = query.trim().toLowerCase();
  const visible = messages.filter((item) =>
    `${item.username} ${item.prompt} ${item.text}`.toLowerCase().includes(keyword)
  );
  const isNew = (item) => lastSeen > 0 && item.time > lastSeen;
  const newCount = messages.filter(isNew).length;

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-extrabold leading-none sm:text-5xl">Pesan masuk</h1>
          <p className="mt-3 text-[var(--text-secondary)]" role="status">
            {isLoading && 'Memuat pesan…'}
            {status === 'ready' &&
              `${messages.length} pesan${newCount ? `, ${newCount} baru sejak kunjungan terakhir` : ''}`}
          </p>
        </div>

        <div className="flex w-full gap-2 sm:w-auto">
          <label className="flex flex-1 items-center gap-3 rounded-full border border-[var(--glass-border)] bg-[var(--card-bg)] px-5 focus-within:border-[var(--accent-primary)]">
            <Search size={18} aria-hidden="true" className="shrink-0" />
            <span className="sr-only">Cari pesan</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Cari pesan atau nama"
              className="w-full min-w-0 border-0 bg-transparent px-0 py-3 placeholder:text-[var(--text-tertiary)] focus:ring-0 sm:w-56"
            />
          </label>
          <button
            type="button"
            onClick={load}
            disabled={isLoading}
            aria-label="Muat ulang pesan"
            className="grid h-[50px] w-[50px] shrink-0 place-items-center rounded-full bg-[var(--accent-primary)] text-[var(--accent-on)] transition-transform active:scale-90 disabled:opacity-60"
          >
            <RefreshCw size={18} aria-hidden="true" className={isLoading ? 'animate-spin' : ''} />
          </button>
        </div>
      </div>

      {status === 'error' && (
        <Notice title="Pesan gagal dimuat">
          Periksa koneksi internetmu, lalu tekan tombol muat ulang.
        </Notice>
      )}
      {status === 'ready' && messages.length === 0 && (
        <Notice title="Belum ada pesan">Bagikan link webmu supaya ada yang mengirim pesan.</Notice>
      )}
      {status === 'ready' && messages.length > 0 && visible.length === 0 && (
        <Notice title="Tidak ada yang cocok">Coba kata kunci lain.</Notice>
      )}

      {status !== 'error' && (
        <ul className="mt-10 gap-4 sm:columns-2 lg:columns-3">
          {visible.map((item) => (
            <MessageCard key={item.id} item={item} isNew={isNew(item)} />
          ))}
        </ul>
      )}
    </>
  );
};

const MessageCard = ({ item, isNew }) => (
  <li
    className={`mb-4 break-inside-avoid rounded-3xl rounded-bl-md border p-5 ${
      isNew
        ? 'border-transparent bg-[var(--coral)] text-[#081311]'
        : 'border-[var(--glass-border)] bg-[var(--card-bg)]'
    }`}
  >
    {item.prompt && <p className="mb-3 border-b border-current pb-3 text-sm">{item.prompt}</p>}
    <p className="whitespace-pre-wrap break-words text-lg font-medium leading-snug">{item.text}</p>
    <p className="mt-5 flex flex-wrap items-center justify-between gap-x-4 text-sm">
      <strong className="min-w-0 break-words">{item.username}</strong>
      <time dateTime={item.createdAt}>{formatDate(item.time)}</time>
    </p>
  </li>
);

const Notice = ({ title, children }) => (
  <div className="mt-10 rounded-3xl border border-dashed border-[var(--glass-border)] px-6 py-16 text-center">
    <h2 className="text-2xl font-extrabold">{title}</h2>
    <p className="mt-2 text-[var(--text-secondary)]">{children}</p>
  </div>
);
