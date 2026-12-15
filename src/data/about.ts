/**
 * About page content.
 *
 * TODO before publishing: the professional stages below are a content outline
 * from the plan. Verify the exact dates and job titles against the LinkedIn
 * profile, then replace `period` and `title` here.
 */

export const aboutIntro = {
  headline: 'My story',
  lead: 'One step at a time — from a computer engineering classroom in Ankara to distributed systems in production.',
};

export type TimelineItem = {
  period: string;
  kind: 'Education' | 'Experience';
  title: string;
  subtitle?: string;
  text: string;
};

export const timeline: TimelineItem[] = [
  {
    period: '2015 — 2020',
    kind: 'Education',
    title: 'Computer Engineering — Çankaya University',
    text: 'Studied Computer Engineering, building a foundation in software development, programming, algorithms, and computer science.',
  },
  {
    period: 'Where it started',
    kind: 'Experience',
    title: 'First steps in software engineering',
    text: 'Began the professional journey in backend development and enterprise applications, learning how large systems are actually built and maintained.',
  },
  {
    period: 'Growing deeper',
    kind: 'Experience',
    title: 'Growing as a backend engineer',
    text: 'Worked with Java, backend services, integrations, and the database technologies that sit behind them.',
  },
  {
    period: 'Today',
    kind: 'Experience',
    title: 'Growing as a software engineer',
    text: 'Building backend solutions around distributed systems, event-driven architectures, and modern software technologies — with an eye on what comes next.',
  },
];

export const skills: { category: string; items: string[] }[] = [
  { category: 'Languages', items: ['Java', 'JavaScript'] },
  { category: 'Backend', items: ['Spring Boot', 'Hibernate', 'JPA', 'REST', 'SOAP'] },
  { category: 'Databases', items: ['PostgreSQL', 'Oracle', 'Couchbase', 'Redis'] },
  { category: 'Messaging & Search', items: ['Kafka', 'RabbitMQ', 'Elasticsearch'] },
  { category: 'Architecture', items: ['Microservices', 'Event-Driven Architecture'] },
  { category: 'Frontend', items: ['React', 'Vue.js', 'Nuxt.js'] },
  { category: 'Tools & Platforms', items: ['Git', 'Docker', 'OpenShift', 'Kibana'] },
];
