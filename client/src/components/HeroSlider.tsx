import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, MapPin, ShieldCheck } from 'lucide-react';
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
    caption: 'Office & Commercial AC',
  },
  {
    id: 'vrf',
    src: '/images/hvac/hero-vrf-rooftop.jpg',
    caption: 'VRF / VRV Systems',
  },
  {
    id: 'chiller',
    src: '/images/hvac/chiller-plant.jpg',
    caption: 'Chillers & Plant Rooms',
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
          // keep default indoor reading
        } finally {
          setLoadingWeather(false);
        }
      },
      () => setLoadingWeather(false),
      { enableHighAccuracy: false, maximumAge: 600_000, timeout: 6000 },
    );
  };

  const coolFactor = Math.max(0, Math.min(1, (30 - targetTemp) / 12));
  const ambientTint = `rgba(30, 77, 107, ${(coolFactor * 0.16).toFixed(3)})`;
  const slide = HERO_MEDIA[activeSlide];

  return (
    <section className="relative border-b border-[#E5E5E0] bg-[#FAFAF8]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:py-16">
        {/* Left: Clear, Friendly Headline & Promise */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#DCE5EC] bg-[#EBF2F7] px-4 py-1.5 text-xs font-semibold text-[#1E4D6B]">
            <ShieldCheck className="h-4 w-4 text-[#E5481E]" aria-hidden="true" />
            <span>{data.company.registrationNote} &middot; Faridabad, Haryana</span>
          </div>

          <h1 className="mt-6 font-display text-[clamp(2.25rem,4.6vw,3.9rem)] leading-[1.08] font-bold tracking-[-0.03em] text-[#181A1F]">
            <HeroLine delay={0.04}>Complete AC &amp; cooling</HeroLine>
            <HeroLine delay={0.12}>solutions, designed and</HeroLine>
            <HeroLine delay={0.2}>
              installed <span className="text-[#E5481E]">right.</span>
            </HeroLine>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: LOUVER_EASE }}
            className="mt-5 max-w-xl text-base leading-relaxed text-[#52555E] sm:text-lg"
          >
            {data.company.heroSubheading}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: LOUVER_EASE }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 rounded-xl bg-[#E5481E] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(229,72,30,0.25)] transition hover:bg-[#C83C16]"
            >
              <SlideLabel>
                <span>Get a Free Quote</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </SlideLabel>
            </Link>

            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-xl border border-[#D8D8D2] bg-white px-7 py-3.5 text-sm font-semibold text-[#181A1F] transition hover:border-[#181A1F]"
            >
              <span>View All Services</span>
            </Link>
          </motion.div>

          {/* Simple Indoor Comfort Temperature Slider */}
          <div className="mt-10 rounded-2xl border border-[#E5E5E0] bg-white p-5 shadow-[0_4px_16px_rgba(24,26,31,0.03)]">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <span className="font-display text-3xl font-bold text-[#181A1F] tabular-nums sm:text-4xl">
                  {targetTemp}&deg;C
                </span>
                <div className="text-sm leading-snug">
                  <div className="font-semibold text-[#181A1F]">
                    {outdoorWeather
                      ? `${outdoorWeather.condition} · ${outdoorWeather.temperature}°C outside`
                      : `Cooling to a comfortable ${targetTemp}°C`}
                  </div>
                  <button
                    type="button"
                    onClick={handleWeatherLookup}
                    disabled={loadingWeather}
                    className="mt-0.5 inline-flex items-center gap-1 text-xs font-medium text-[#1E4D6B] underline underline-offset-2 transition hover:text-[#E5481E]"
                  >
                    <MapPin className="h-3.5 w-3.5" />
                    {loadingWeather ? 'Checking weather...' : 'Check weather near me'}
                  </button>
                </div>
              </div>

              <div className="w-full sm:max-w-[230px]">
                <div className="mb-1.5 flex justify-between text-xs font-medium text-[#6B6F79]">
                  <span>18&deg;C Cooler</span>
                  <span>30&deg;C Mild</span>
                </div>
                <div className="relative flex h-5 items-center">
                  <div className="h-1 w-full rounded-full bg-[#E5E5E0]">
                    <div
                      className="h-full rounded-full bg-[#E5481E] transition-all duration-150"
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
                    aria-label="Preview comfortable indoor cooling temperature"
                    className="thermostat-range absolute inset-0"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Clean Full-Color Photo Stage with Smooth Wipe */}
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-[#E5E5E0] bg-white shadow-[0_14px_36px_rgba(24,26,31,0.08)]">
            <div className="relative aspect-[4/4.2] w-full overflow-hidden bg-[#181A1F]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={slide.id}
                  src={slide.src}
                  alt={slide.caption}
                  initial={{ clipPath: 'inset(0% 0% 0% 100%)', scale: 1.05 }}
                  animate={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
                  exit={{ opacity: 0.6 }}
                  transition={{ duration: 0.75, ease: LOUVER_EASE }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </AnimatePresence>
              <div
                className="pointer-events-none absolute inset-0 transition-colors duration-300"
                style={{ backgroundColor: ambientTint }}
              />
            </div>

            {/* Clean Slide Switcher Tabs */}
            <div className="grid grid-cols-3 divide-x divide-[#E5E5E0] border-t border-[#E5E5E0] bg-white">
              {HERO_MEDIA.map((item, idx) => {
                const active = idx === activeSlide;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    className={`relative px-3 py-3.5 text-center text-xs font-semibold transition ${
                      active ? 'bg-[#FAFAF8] text-[#181A1F]' : 'text-[#6B6F79] hover:text-[#181A1F]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="hero-tab-line"
                        className="absolute inset-x-0 top-0 h-[2.5px] bg-[#E5481E]"
                        transition={{ duration: 0.3, ease: LOUVER_EASE }}
                      />
                    )}
                    <span className="line-clamp-1">{item.caption}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
