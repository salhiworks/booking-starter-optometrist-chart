import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';

/** The small print at reading-chart size: question and answer run on in one line of thought. */
export function Questions({ values }: { values: SiteValues }) {
  return (
    <section id="questions" className="print" aria-labelledby="questions-title">
      <h2 id="questions-title" className="print__title">
        <Emphasis text={values['questions.title']} />
      </h2>
      <div className="print__body">
        {values['questions.items'].map((item) => (
          <div className="print__item" key={item.question}>
            <h3>{item.question}</h3> <p>{item.answer}</p>
          </div>
        ))}
        {values['questions.urgent'] && <p className="print__urgent">{values['questions.urgent']}</p>}
      </div>
    </section>
  );
}
