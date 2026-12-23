import type { SiteValues } from '../lib/content';
import { Photo } from './Photo';
import { Emphasis } from './Emphasis';

/** How an exam ends: in a trial frame at the open door, reading the sign from the first screen. */
export function LastTest({ values }: { values: SiteValues }) {
  return (
    <section id="test" className="test" aria-labelledby="test-title">
      {values['test.door'] && <Photo className="test__door" image={values['test.door']} sizes="(max-width: 700px) 100vw, 56vw" />}
      <div className="test__words">
        <h2 id="test-title" className="test__title">
          <Emphasis text={values['test.title']} />
        </h2>
        <p className="test__text">{values['test.text']}</p>
      </div>
      <figure className="test__case">
        {values['test.case'] && <Photo image={values['test.case']} sizes="(max-width: 700px) 88vw, 44vw" />}
        {values['test.caseText'] && <figcaption>{values['test.caseText']}</figcaption>}
      </figure>
    </section>
  );
}
