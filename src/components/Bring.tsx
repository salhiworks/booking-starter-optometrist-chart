import type { SiteValues } from '../lib/content';
import { Photo } from './Photo';
import { Emphasis } from './Emphasis';
import { plainText } from '../lib/text';

/** The site's own pair has an upright picture for phones; an owner's pair is turned by the stylesheet. */
const TORTOISE = '/photos/tortoise-1400.webp';

/** Two short lists, each printed inside a lens of one very large pair of glasses. On phones the pair hangs upright. */
export function Bring({ values }: { values: SiteValues }) {
  const photo = values['bring.photo'];
  const lens = (side: 'left' | 'right', title: string, items: readonly { text: string }[]) => (
    <div className={`specs__lens specs__lens--${side}`}>
      <h2>
        <Emphasis text={title} />
      </h2>
      <ul role="list">
        {items.map((item) => (
          <li key={item.text}>{item.text}</li>
        ))}
      </ul>
    </div>
  );
  return (
    <section id="bring" className="bring" aria-label={plainText(`${values['bring.title']}, and ${values['bring.homeTitle'].toLowerCase()}`)}>
      <div className="specs">
        {photo && <Photo className={`specs__photo${photo.src === TORTOISE ? ' specs__photo--upright' : ''}`} image={photo} sizes="min(100vw, 1800px)" small={photo.src === TORTOISE ? { key: '/photos/tortoise-tall-640.webp', media: '(max-width: 860px)', sizes: 'min(100vw, 480px)' } : undefined} />}
        {lens('left', values['bring.title'], values['bring.items'])}
        {lens('right', values['bring.homeTitle'], values['bring.home'])}
      </div>
    </section>
  );
}
