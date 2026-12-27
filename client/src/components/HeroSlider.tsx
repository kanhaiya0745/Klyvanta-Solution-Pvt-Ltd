import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSiteData } from '../context/SiteDataContext';
import { fetchCurrentWeather } from '../lib/api';
import type { WeatherReading } from '../types/site';
import { HeroLine, LOUVER_EASE, SlideLabel } from './MotionPrimitives';

const HERO_MEDIA = [
  {
    id: 'commercial',
    src: '/images/hvac/hero-commercial.jpg',
    caption: 'Commercial Air Distribution',
    index: '01',
  },
  {
    id: 'vrf',
    src: '/images/hvac/hero-vrf-rooftop.jpg',
    caption: 'VRF / VRV Systems',
    index: '02',
  },
  {
    id: 'chiller',
    src: '/images/hvac/chiller-plant.jpg',
    caption: 'Chillers & Plant Rooms',
    index: '03',
  },
];

export function HeroSlider() {
  const { data } = useSiteData();
  const [activeSlide, setActiveSlide] = useState(0);
  const [targetTemp, setTargetTemp] = useState(24);
  const [outdoorWeather, setOutdoorWeather] = useState<WeatherReading | null>(null);
  const [loadingWeather, setLoadingWeather] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_MEDIA.length);
    }, 6000);
    return () => window.clearInterval(id);
  }, []);

  const handleWeatherLookup = () => {
    if (!('geolocation' in navigator)) return;
    setLoadingWeather(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const reading = await fetchCurrentWeather(pos.coords.latitude, pos.coords.longitude);
          setOutdoorWeather(reading);
        } catch {
          // leave silent fallback reading
        } finally {
          setLoadingWeather(false);
        }
      },
      () => setLoadingWeather(false),
      { enableHighAccuracy: false, maximumAge: 600_000, timeout: 6000 },
    );
  };

  // Subtle thermal atmosphere shift based on thermostat scrubber (cool ice tint at 18°C -> neutral warm at 30°C)
  const coolFactor = Math.max(0, Math.min(1, (30 - targetTemp) / 12));
  const ambientTint = `rgba(30, 77, 107, ${(coolFactor * 0.22).toFixed(3)})`;
  const slide = HERO_MEDIA[activeSlide];

  return (
    <section className="relative border-b border-[#DDD9D0] bg-[#F5F3EF]">
      <div className="mx-auto grid min-h-[calc(100vh-76px)] max-w-[1440px] grid-cols-1 lg:grid-cols-12">
        {/* Left Editorial Poster Column */}
        <div className="relative flex flex-col justify-between px-5 pt-12 pb-10 sm:px-8 lg:col-span-7 lg:border-r lg:border-[#DDD9D0] lg:pt-16 lg:pb-12">
          {/* Top Metadata Line */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DDD9D0] pb-5">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-[#595B60] uppercase">
              <span className="h-2 w-2 bg-[#E5481E]" />
              {data.company.registrationNote}
            </span>
            <span className="font-mono text-[11px] tracking-[0.12em] text-[#595B60] uppercase">
              Faridabad, Haryana &middot; 28.41&deg;N
            </span>
          </div>

          {/* Monumental Typographic Statement */}
          <div className="my-12 lg:my-16">
            <h1 className="font-display text-[clamp(2.7rem,5.4vw,5.2rem)] leading-[0.98] font-medium tracking-[-0.04em] text-[#111214]">
              <HeroLine delay={0.04}>Complete cooling</HeroLine>
              <HeroLine delay={0.14}>solutions, designed</HeroLine>
              <HeroLine delay={0.24}>
                and installed{' '}
                <em className="font-serif text-[1.12em] font-normal italic tracking-[-0.01em] text-[#E5481E]">
                  right.
                </em>
              </HeroLine>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.36, ease: LOUVER_EASE }}
              className="mt-7 max-w-xl text-[15px] leading-[1.68] text-[#45474B] sm:text-base"
            >
              {data.company.heroSubheading}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.46, ease: LOUVER_EASE }}
              className="mt-9 flex flex-wrap items-center gap-5"
            >
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2.5 bg-[#111214] px-7 py-4 text-sm font-medium text-[#F5F3EF] transition-colors hover:bg-[#E5481E]"
              >
                <SlideLabel>
                  <span>Get a free quote</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </SlideLabel>
              </Link>

              <Link
                to="/services"
                className="group inline-flex items-center gap-2 border-b border-[#111214] pb-1 text-sm font-medium text-[#111214] transition hover:border-[#E5481E] hover:text-[#E5481E]"
              >
                <span>See our services</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>

          {/* Bottom Interactive Thermostat Scrubber (Minimal Braun/Dieter Rams Inspired) */}
          <div className="border-t border-[#DDD9D0] pt-6">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-4xl font-medium tracking-tight text-[#111214] sm:text-5xl">
                  {targetTemp}&deg;C
                </span>
                <div className="text-xs leading-snug text-[#595B60]">
                  <div className="font-medium text-[#111214]">
                    {outdoorWeather
                      ? `${outdoorWeather.condition} · ${outdoorWeather.temperature}°C outside`
                      : `Cooling to a comfortable ${targetTemp}°C`}
                  </div>
                  <button
                    type="button"
                    onClick={handleWeatherLookup}
                    disabled={loadingWeather}
                    className="mt-1 inline-flex items-center gap-1 font-mono text-[10.5px] tracking-wide text-[#1E4D6B] uppercase underline underline-offset-4 transition hover:text-[#E5481E]"
                  >
                    <MapPin className="h-3 w-3" />
                    {loadingWeather ? 'Checking local weather...' : 'Sync local weather'}
                  </button>
                </div>
              </div>

              <div className="w-full sm:max-w-[260px]">
                <div className="mb-2 flex justify-between font-mono text-[10px] tracking-[0.12em] text-[#595B60] uppercase">
                  <span>18&deg; Cool</span>
                  <span>Comfort Dial</span>
                  <span>30&deg; Mild</span>
                </div>
                <div className="relative flex h-5 items-center">
                  <div className="h-[2px] w-full bg-[#D0CCC3]">
                    <div
                      className="h-full bg-[#E5481E] transition-all duration-150"
                      style={{ width: `${((targetTemp - 18) / 12) * 100}%` }}
                    />
                  </div>
                  <input
                    type="range"
                    min={18}
                    max={30}
                    step={1}
                    value={targetTemp}
                    onChange={(e) => setTargetTemp(Number(e.target.value))}
                    aria-label="Adjust target indoor cooling temperature"
                    className="thermostat-range absolute inset-0"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Architectural Image Curtain Stage */}
        <div className="relative flex min-h-[420px] flex-col bg-[#111214] lg:col-span-5 lg:min-h-full">
          <div className="relative flex-1 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={{ clipPath: 'inset(0% 0% 0% 100%)', scale: 1.06 }}
                animate={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
                exit={{ clipPath: 'inset(0% 100% 0% 0%)', opacity: 0.7 }}
                transition={{ duration: 0.85, ease: LOUVER_EASE }}
                className="absolute inset-0"
              >
                <img
                  src={slide.src}
                  alt={slide.caption}
                  className="h-full w-full object-cover"
                />
              </motion.div>
            </AnimatePresence>

            {/* Live Thermal Atmosphere Wash driven by Thermostat Scrubber */}
            <div
              className="pointer-events-none absolute inset-0 transition-colors duration-300"
              style={{ backgroundColor: ambientTint }}
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#111214]/75 to-transparent" />
          </div>

          {/* Slide Selector Strip */}
          <div className="grid grid-cols-3 divide-x divide-[#F5F3EF]/15 border-t border-[#F5F3EF]/15 bg-[#111214] text-[#F5F3EF]">
            {HERO_MEDIA.map((item, idx) => {
              const active = idx === activeSlide;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  className="relative px-4 py-4 text-left transition hover:bg-white/5"
                >
                  {active && (
                    <motion.span
                      layoutId="hero-slide-bar"
                      className="absolute inset-x-0 top-0 h-[2px] bg-[#E5481E]"
                      transition={{ duration: 0.4, ease: LOUVER_EASE }}
                    />
                  )}
                  <span className={`block font-mono text-[10px] ${active ? 'text-[#E5481E]' : 'text-[#F5F3EF]/45'}`}>
                    {item.index}
                  </span>
                  <span className={`mt-1 block truncate text-xs font-medium ${active ? 'text-white' : 'text-[#F5F3EF]/65'}`}>
                    {item.caption}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
