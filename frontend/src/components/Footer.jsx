import { Link } from 'react-router-dom';
import { Mail, MapPin, Sprout } from 'lucide-react';
export default function Footer() {
  return (
    <footer className="mt-16 bg-forest text-cream">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 md:grid-cols-3">
        <div>
          <p className="flex items-center gap-2 font-display text-xl font-extrabold"><Sprout /> ShambaFarm</p>
          <p className="mt-2 max-w-xs text-leaf">Practical farming information for small-scale farmers in Kenya. Guidance only; always confirm with an extension officer.</p>
        </div>
        <ul className="space-y-2">
          <li><Link className="hover:underline" to="/app">Dashboard</Link></li>
          <li><Link className="hover:underline" to="/app/checker">Symptom Checker</Link></li>
          <li><Link className="hover:underline" to="/app/faq">Farm Q&A</Link></li>
          <li><Link className="hover:underline" to="/app/guides">Crop Guides</Link></li>
        </ul>
        <ul className="space-y-2">
          <li className="flex items-center gap-2"><Mail size={16} /> hello@shambafarm.example</li>
          <li className="flex items-center gap-2"><MapPin size={16} /> Nairobi, Kenya</li>
          <li><Link className="hover:underline" to="/contact">Send us a message</Link></li>
        </ul>
      </div>
    </footer>
  );
}
