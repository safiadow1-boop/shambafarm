import { Link } from 'react-router-dom';
export default function About() {
  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-12">
      <h1 className="text-4xl font-extrabold text-forest">About ShambaFarm</h1>
      <section><h2 className="text-2xl font-bold">The problem</h2>
        <p className="mt-2">Most Kenyan farmers work small plots, and crop diseases and pests can wipe out a season's effort. Extension officers are few and often far away, so many farmers wait too long or guess at a cause.</p></section>
      <section><h2 className="text-2xl font-bold">What ShambaFarm does</h2>
        <p className="mt-2">ShambaFarm gives farmers quick, practical information. The Symptom Checker matches what you see on your plants to known diseases and pests, Farm Q&A answers common questions, and the Crop Guides cover the basics of five common crops.</p></section>
      <section><h2 className="text-2xl font-bold">Where it helps, and where it stops</h2>
        <p className="mt-2">The information comes from a built-in farming knowledge base, so results are only as complete as that list. ShambaFarm shows possible matches, not diagnoses, never gives pesticide doses, and tells you when nothing matches. It supports extension officers; it does not replace them.</p></section>
      <Link to="/app" className="btn-primary">Open the dashboard</Link>
    </div>
  );
}
