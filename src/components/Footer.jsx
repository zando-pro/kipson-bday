import { MapPin } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, WHATSAPP_DISPLAY } from '../data/site';
import { waLink } from '../lib/order';
import Logo from './ui/Logo';
import { InstagramIcon, WhatsAppIcon } from './ui/BrandIcons';

const LINKS = [
  ['#home', 'nav.home'],
  ['#shop', 'nav.shop'],
  ['#custom', 'nav.custom'],
  ['#about', 'nav.about'],
  ['#faq', 'faq.title'],
];

export default function Footer() {
  const { t } = useStore();
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="relative overflow-hidden bg-plum px-5 pb-28 pt-16 text-white/80 sm:pb-12">
      <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-[40rem] -translate-x-1/2 rounded-full bg-jpink/25 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr]">
        <div>
          <Logo light className="h-14 w-auto" />
          <p className="mt-3 max-w-xs text-sm leading-relaxed">{t('footer.tagline')}</p>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white">
            <MapPin className="h-4 w-4" /> {t('footer.delivering')}
          </p>
        </div>

        <div>
          <h3 className="mb-4 font-display text-lg font-semibold text-white">{t('footer.quick')}</h3>
          <ul className="space-y-2.5 text-sm">
            {LINKS.map(([href, key]) => (
              <li key={href}>
                <a href={href} className="transition hover:text-jpink">
                  {t(key)}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-display text-lg font-semibold text-white">{t('footer.reach')}</h3>
          <ul className="space-y-3 text-sm">
            <li>
              <a
                href={waLink(t('float.greeting'))}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-3"
              >
                <span className="grid h-10 w-10 place-items-center rounded-full bg-whatsapp text-white">
                  <WhatsAppIcon />
                </span>
                <span>
                  <span className="block font-semibold text-white group-hover:text-jpink">{t('footer.whatsapp')}</span>
                  <span className="block">{WHATSAPP_DISPLAY}</span>
                </span>
              </a>
            </li>
            <li>
              <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-jc-gradient text-white">
                  <InstagramIcon />
                </span>
                <span>
                  <span className="block font-semibold text-white group-hover:text-jpink">{t('footer.instagram')}</span>
                  <span className="block">{INSTAGRAM_HANDLE}</span>
                </span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative mx-auto mt-12 flex max-w-6xl flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-xs sm:flex-row">
        <p>
          © {year} Jen Craftz. {t('footer.rights')}
        </p>
        <p>{t('footer.madeWith')}</p>
      </div>
    </footer>
  );
}
