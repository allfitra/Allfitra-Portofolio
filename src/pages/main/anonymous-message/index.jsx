import { MainLayout } from '@/components/Layouts';
import { MessagePanel } from '@/components/MessagePanel';

const VIBES = ['🔋 Survival Mode', '💬 Open for Curhat', '🌱 Social Life'];

export const AnonymousPage = () => (
  <MainLayout title="Kirim pesan rahasia" wide>
    <MessagePanel heading="h1" ideaCount={4}>
      <TodayVibe />
    </MessagePanel>
  </MainLayout>
);

const TodayVibe = () => (
  <div className="mt-6 hidden max-w-md lg:block">
    <p className="font-semibold">Vibe hari ini</p>
    <p className="mt-1 text-sm leading-relaxed">
      Menikmati hari ini dengan santai sambil ditemani segelas kopi hangat. Selalu siap buat
      dengerin cerita atau curhatan seru darimu. Drop a message! ☕
    </p>
    <ul className="mt-3 flex flex-wrap gap-2 text-sm font-medium">
      {VIBES.map((vibe) => (
        <li key={vibe} className="rounded-full bg-[#ff9279] px-3 py-1.5">
          {vibe}
        </li>
      ))}
    </ul>
  </div>
);
