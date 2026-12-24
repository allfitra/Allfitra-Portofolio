const LAST_SEEN_KEY = 'inbox-last-seen';
const PROMPT_SEPARATOR = '>>>';

/** Pesan dari ide acak berbentuk "pertanyaan >>> jawaban"; keduanya dipisah untuk ditampilkan. */
export const parseMessage = ({ id, username, message, createdAt }) => {
  const content = String(message ?? '').trim();
  const index = content.indexOf(PROMPT_SEPARATOR);
  const answer = index > 0 ? content.slice(index + PROMPT_SEPARATOR.length).trim() : '';

  return {
    id,
    username: username || 'anonymous',
    createdAt,
    time: Date.parse(createdAt) || 0,
    prompt: answer ? content.slice(0, index).trim() : '',
    text: answer || content,
  };
};

export const formatDate = (time) =>
  time
    ? new Intl.DateTimeFormat('id-ID', { dateStyle: 'medium', timeStyle: 'short' }).format(time)
    : 'Tanggal tidak diketahui';

export const readLastSeen = () => Number(localStorage.getItem(LAST_SEEN_KEY)) || 0;

export const saveLastSeen = (time) => localStorage.setItem(LAST_SEEN_KEY, String(time));
