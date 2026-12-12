import { Link } from 'react-router-dom';
import { Stethoscope, HelpCircle, BookOpen, Smartphone, Languages, ShieldCheck, MousePointerClick, ListChecks, Sprout } from 'lucide-react';

const steps = [
  { icon: MousePointerClick, title: 'Pick your crop', text: 'Choose the crop you are growing and tick the symptoms you can see.' },
  { icon: ListChecks, title: 'See likely matches', text: 'ShambaFarm compares your symptoms with its guide of common diseases and pests.' },
  { icon: Sprout, title: 'Act early', text: 'Read causes, prevention tips and when to call an extension officer.' },
];
const features = [
  { icon: Stethoscope, title: 'Symptom Checker', text: 'Tick what you see on your plants and get the most likely diseases, pests and nutrient problems.', to: '/app/checker' },
  { icon: HelpCircle, title: 'Farm Q&A', text: 'Search short, practical answers on planting, water, pests, compost and storage.', to: '/app/faq' },
  { icon: BookOpen, title: 'Crop Guides', text: 'Growing guides for maize, tomatoes, potatoes, beans and kale.', to: '/app/guides' },
];
const benefits = [
  { icon: Smartphone, title: 'Works on a basic smartphone', text: 'Large buttons, plain language and a layout built for small screens.' },
  { icon: Languages, title: 'Simple, local advice', text: 'Written for Kenyan crops and seasons, with Kiswahili crop names.' },
  { icon: ShieldCheck, title: 'Honest about limits', text: 'When nothing matches, it says so and sends you to an extension officer. No guaranteed diagnoses, no chemical doses.' },
];

export default function Landing() {
  return (
    <>
      <section className="field-rows bg-mint">
        <div className="mx-auto max-w-7xl px-4 py-16 md:py-28">
          <h1 className="max-w-3xl text-5xl font-extrabold leading-[1.05] text-forest md:text-7xl">Grow Smarter.</h1>
          <p className="mt-5 max-w-xl text-xl">Your farming assistant for healthier crops and better harvests.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/app" className="btn-sun text-lg">Get Started</Link>
            <Link to="/app/guides" className="btn-ghost text-lg">Browse crop guides</Link>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="text-3xl font-bold md:text-4xl">How ShambaFarm works</h2>
        <ol className="mt-8 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="flex gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-forest font-display text-xl font-bold text-sun">{i + 1}</span>
              <div><h3 className="text-xl font-bold">{s.title}</h3><p className="mt-1">{s.text}</p></div>
            </li>
          ))}
        </ol>
      </section>
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-3xl font-bold md:text-4xl">Three tools for your shamba</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {features.map((f) => (
              <Link key={f.title} to={f.to} className="card block bg-cream hover:border-forest">
                <f.icon className="text-forest" size={32} /><h3 className="mt-3 text-xl font-bold">{f.title}</h3><p className="mt-1">{f.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="text-3xl font-bold md:text-4xl">Built for small-scale farmers</h2>
        <ul className="mt-8 grid gap-6 md:grid-cols-3">
          {benefits.map((b) => <li key={b.title}><b.icon className="text-forest" size={28} /><h3 className="mt-2 text-lg font-bold">{b.title}</h3><p>{b.text}</p></li>)}
        </ul>
        <div className="mt-12 rounded-3xl bg-forest p-8 text-cream md:p-12">
          <h2 className="text-3xl font-bold">Ready to check on your crops?</h2>
          <Link to="/app/checker" className="btn-sun mt-5">Try the Symptom Checker</Link>
        </div>
      </section>
    </>
  );
}
