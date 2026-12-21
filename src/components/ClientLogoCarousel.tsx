import { useContentStore } from '../store/useContentStore';
import OptimizedImage from './OptimizedImage';

export default function ClientLogoCarousel() {
  const logos = useContentStore((state) => state.clientLogos);

  if (logos.length === 0) return null;

  const logoGroup = (duplicate = false) => (
    <div
      className="client-logo-group"
      aria-hidden={duplicate ? true : undefined}
    >
      {logos.map((logo) => (
        <div
          key={`${duplicate ? 'duplicate-' : ''}${logo.id}`}
          className="flex h-24 w-48 shrink-0 items-center justify-center px-3 sm:w-56"
        >
          <OptimizedImage
            src={logo.imageUrl}
            alt={duplicate ? '' : logo.name}
            width={224}
            height={80}
            sizes="224px"
            loading="lazy"
            className="max-h-20 max-w-full object-contain grayscale opacity-60 transition duration-300 hover:grayscale-0 hover:opacity-100 dark:brightness-0 dark:invert"
          />
        </div>
      ))}
    </div>
  );

  return (
    <section
      className="overflow-hidden border-y border-gray-100 bg-gray-50 py-2 dark:border-dark-800 dark:bg-dark-900/40 sm:py-3"
      aria-label="Client logos"
      aria-roledescription="carousel"
    >
      <div className="client-logo-viewport">
        <div
          className={`client-logo-track ${logos.length > 1 ? 'client-logo-track-moving' : ''}`}
        >
          {logoGroup()}
          {logos.length > 1 && logoGroup(true)}
        </div>
      </div>
    </section>
  );
}
