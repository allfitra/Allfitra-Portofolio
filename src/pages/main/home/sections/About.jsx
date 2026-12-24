import { useEffect, useState } from 'react';

import * as logos from '@/assets/images/ImagesProject';
import { Reveal } from '@/components/Reveal';
import { photos } from '@/pages/main/contact/data/database';
import { educations } from '@/pages/main/education/data/database';
import StackImages from '@/utils/Animation/stack-images';

const TOOLS = [
  ['React', logos.ReactLogo],
  ['JavaScript', logos.JavascriptLogo],
  ['Node.js', logos.NodejsLogo],
  ['Tailwind CSS', logos.TailwindLogo],
  ['Laravel', logos.LaravelLogo],
  ['Kotlin', logos.KotlinLogo],
  ['Expo', logos.ExpoLogo],
  ['Python', logos.PythonLogo],
  ['Bootstrap', logos.BootstrapLogo],
];

const [education] = educations;
const cards = photos.map((photo, index) => ({ id: index + 1, img: photo.src, alt: photo.alt }));

const jakartaTime = () =>
  new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Jakarta',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date());

// Foto mengisi kotaknya (cqw/cqh); sisa di kanan untuk ujung kartu di belakangnya.
const PHOTO_SIZE = { width: 'calc(100cqw - 8cqh)', height: '100cqh' };
const TILE = 'tile flex h-full flex-col justify-between !rounded-3xl !p-4 sm:!p-5';

/** Di layar lebar, seluruh bagian ini muat dalam satu layar. */
export const About = () => (
  <section id="education" className="section !pb-3 !pt-20 md:!pt-24 lg:!pb-6 lg:h-[100svh] lg:min-h-[560px]">
    <div className="shell flex h-full !max-w-7xl flex-col lg:justify-center">
      <Reveal>
        <h2 className="section-title !mb-4 !text-[26px] sm:!text-4xl lg:!mb-5 lg:!text-5xl">
          Off the clock, on the record
        </h2>
      </Reveal>

      <div className="grid grid-cols-2 gap-2 sm:gap-3 lg:max-h-[580px] lg:min-h-0 lg:flex-1 lg:grid-cols-12 lg:grid-rows-2">
        <Reveal className="col-span-2 min-h-0 lg:col-span-6">
          <div className={`${TILE} gap-3`}>
            <div className="flex items-center gap-4">
              <img
                src={education.icon}
                alt=""
                loading="lazy"
                className="h-12 w-12 shrink-0 object-contain"
              />
              <div>
                <h3 className="text-lg font-extrabold leading-tight sm:text-2xl">
                  {education.school}
                </h3>
                <p className="text-sm sm:text-base">
                  {education.degree}, {education.date}
                </p>
              </div>
            </div>
            <p className="max-w-[62ch] text-[13px] leading-snug text-[var(--text-secondary)] sm:text-base sm:leading-relaxed">
              Thesis: {education.thesis}
            </p>
          </div>
        </Reveal>

        <Reveal className="min-h-0 lg:col-span-3" delay={0.05}>
          <div className={`${TILE} !border-0 !bg-[var(--marker)] text-[#081311]`}>
            <p className="font-semibold">GPA</p>
            <p className="font-heading text-4xl font-black tracking-[-0.05em] lg:text-6xl">
              {education.gpa}
            </p>
          </div>
        </Reveal>

        <Reveal className="order-1 min-h-0 lg:order-none lg:col-span-3 lg:row-span-2" delay={0.1}>
          <div className={`${TILE} items-center !p-3`}>
            <div
              className="h-[180px] w-full lg:h-auto lg:min-h-0 lg:flex-1"
              style={{ containerType: 'size' }}
            >
              <StackImages
                sensitivity={90}
                sendToBackOnClick
                cardDimensions={PHOTO_SIZE}
                cardsData={cards}
              />
            </div>
            <p className="mt-2 text-center text-xs text-[var(--text-secondary)]">
              Tap or drag to flip
            </p>
          </div>
        </Reveal>

        <Reveal className="order-3 col-span-2 min-h-0 lg:order-none lg:col-span-4" delay={0.15}>
          <div className={`${TILE} marquee-wrap gap-3`}>
            <h3 className="!font-sans font-semibold">Tools I’ve built with</h3>
            <div className="mask-gradient -mx-4 overflow-hidden sm:-mx-5">
              <ul className="marquee flex w-max">
                {[...TOOLS, ...TOOLS].map(([name, logo], index) => (
                  <li
                    key={`${name}${index}`}
                    aria-hidden={index >= TOOLS.length}
                    className="mr-2 flex items-center gap-2 rounded-full border border-[var(--glass-border)] px-4 py-2 text-sm font-semibold"
                  >
                    <img src={logo} alt="" className="h-6 w-6 object-contain" />
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        <Reveal className="min-h-0 lg:col-span-2" delay={0.2}>
          <JakartaClock />
        </Reveal>

        <Reveal className="order-2 min-h-0 lg:order-none lg:col-span-3" delay={0.25}>
          <a
            href="#message"
            className={`${TILE} !border-0 !bg-[var(--coral)] text-[#081311] transition-transform duration-300 hover:-rotate-1 hover:scale-[1.02]`}
          >
            <span className="text-3xl lg:text-4xl" aria-hidden="true">
              🤫
            </span>
            <span className="font-heading text-lg font-extrabold leading-tight">
              Tell me something without your name on it
            </span>
          </a>
        </Reveal>
      </div>
    </div>
  </section>
);

const JakartaClock = () => {
  const [time, setTime] = useState(jakartaTime);

  useEffect(() => {
    const timer = setInterval(() => setTime(jakartaTime()), 10_000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className={TILE}>
      <p className="font-semibold">Jakarta time</p>
      <p className="font-heading text-4xl font-black tabular-nums tracking-[-0.04em] text-[var(--accent-primary)]">
        {time}
      </p>
    </div>
  );
};
