import type { SiteImage } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { PHOTO_VARIANTS } from '../content/photoVariants';
import { bookLink } from '../lib/bookLink';
import { chartLines } from '../lib/chart';
import type { SiteValues } from '../lib/content';
import { useTrialLens } from '../lib/trialLens';
import { Chart } from './Chart';
import { Photo } from './Photo';

const STREET = '/photos/street-1200.webp';
const PHONE = '(orientation: portrait)';
const WIDE_SIZES = 'max(100vw, 178vh)';
const RIM = PHOTO_VARIANTS['/photos/ring-450.webp'];

/**
 * The first screen: an eye chart hung in front of a street the visitor can't quite see, and a trial lens that
 * makes both sharp. The site's own street has a second, properly defocused version (with the sign unreadable);
 * an owner's picture is blurred by the browser instead. Everything in the lens is a copy for the eyes only.
 */
export function Hero({ values, onBook }: { values: SiteValues; onBook: StartBooking }) {
  const lines = chartLines(values['hero.title']);
  const { stage, lens, world, ring, range, toStop } = useTrialLens(lines.length);
  const photo = values['hero.photo'];
  const intro = values['hero.intro'] ? <span className="chart__intro">{values['hero.intro']}</span> : null;
  return (
    <section id="top" className="hero" aria-labelledby="hero-title" ref={stage}>
      {photo && <Far image={photo} />}
      <Chart lines={lines} as="h1" id="hero-title">
        <p className="chart__five">
          {intro}
          <a className="btn" href="#book" onClick={bookLink(onBook)}>
            {values['hero.cta']}
          </a>
        </p>
        {values['hero.small'] && <p className="chart__six">{values['hero.small']}</p>}
      </Chart>

      <div className="lens" ref={lens}>
        <div className="lens__glass" aria-hidden="true">
          <div className="lens__world" ref={world}>
            {photo && <Photo image={{ ...photo, alt: '' }} sizes={WIDE_SIZES} priority small={{ key: '/photos/street-tall-780.webp', media: PHONE, sizes: '540px' }} />}
            <Chart lines={lines}>
              <p className="chart__five">
                {intro}
                <span className="btn">{values['hero.cta']}</span>
              </p>
              {values['hero.small'] && <p className="chart__six">{values['hero.small']}</p>}
            </Chart>
          </div>
        </div>
        <div className="lens__rim" ref={ring} aria-hidden="true">
          <picture>
            <source type="image/avif" srcSet={RIM?.avif} sizes="(orientation: portrait) 240px, 360px" />
            <img src="/photos/ring-450.webp" alt="" width={450} height={492} draggable={false} decoding="async" />
          </picture>
        </div>
        <input
          ref={range}
          className="lens__range"
          type="range"
          min={0}
          max={lines.length}
          step={1}
          defaultValue={0}
          aria-label="Move the trial lens"
          aria-valuetext="On the street sign"
          onChange={(e) => {
            const n = Number(e.target.value);
            e.target.setAttribute('aria-valuetext', n === 0 ? 'On the street sign' : `On line ${n}: ${lines[n - 1]?.text ?? ''}`);
            toStop(n);
          }}
        />
        <div className="lens__grab" aria-hidden="true" />
        <div className="lens__grab lens__grab--tab" aria-hidden="true" />
      </div>
    </section>
  );
}

/** The street without glasses on. */
function Far({ image }: { image: SiteImage }) {
  const own = image.src === STREET;
  return (
    <div className={`hero__far${own ? '' : ' hero__far--blur'}`}>
      <Photo
        image={own ? { ...image, src: '/photos/street-far-640.webp' } : image}
        sizes="100vw"
        priority
        small={own ? { key: '/photos/street-tall-far-360.webp', media: PHONE, sizes: '100vw' } : undefined}
      />
    </div>
  );
}
