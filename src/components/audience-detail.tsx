import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export function AudienceDetail({
  kicker,
  storyTitle,
  storyEm,
  answers,
  pointsTitle,
  pointsEm,
  pointsLead,
  points,
  questions,
}: {
  kicker: string;
  storyTitle: string;
  storyEm: string;
  answers: { title: string; text: string }[];
  pointsTitle: string;
  pointsEm: string;
  pointsLead: string;
  points: { kicker: string; title: string; text: string }[];
  questions: { q: string; a: string }[];
}) {
  return (
    <>
      <div className="audience-answer">
        <div className="jq-heading">
          <span className="section-number">{kicker}</span>
          <h2>
            {storyTitle} <em>{storyEm}</em>
          </h2>
        </div>
        <div className="about-cards audience-answers audience-points">
          {answers.map((item, index) => (
            <article key={item.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h2>{item.title}</h2>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
      <div className="jq-heading">
        <h2>
          {pointsTitle} <em>{pointsEm}</em>
        </h2>
        <p>{pointsLead}</p>
      </div>
      <div className="about-cards audience-points">
        {points.map((item) => (
          <article key={item.title}>
            <span>{item.kicker}</span>
            <h2>{item.title}</h2>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
      <div className="jq-heading">
        <h2>
          Вопросы <em>по разделу</em>
        </h2>
        <p>Коротко о том, что обычно спрашивают до заявки. Точный расчёт — по размеру, цветам и объёму.</p>
      </div>
      <Accordion className="faq-list audience-faq">
        {questions.map((item, index) => (
          <AccordionItem value={`q-${index}`} key={item.q} className="faq-item">
            <AccordionTrigger className="faq-trigger">
              <span className="faq-index">{String(index + 1).padStart(2, "0")}</span>
              <span className="faq-q">{item.q}</span>
            </AccordionTrigger>
            <AccordionContent className="faq-content">{item.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </>
  );
}
