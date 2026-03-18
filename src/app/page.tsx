import Link from "next/link";
import { examples } from "@/lib/examples";

const categoryColors = {
  Basic: "bg-green-600",
  Intermediate: "bg-yellow-600",
  Advanced: "bg-red-600",
};

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <header className="py-12 px-8 text-center">
        <h1 className="text-4xl font-bold mb-2">Three.js Playground</h1>
        <p className="text-gray-400">
          React Three Fiber examples - from basic to advanced
        </p>
      </header>
      <main className="max-w-6xl mx-auto px-8 pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {examples.map((ex) => (
            <Link
              key={ex.slug}
              href={ex.path}
              className="group block bg-gray-900 rounded-xl overflow-hidden border border-gray-800 hover:border-gray-600 transition-colors"
            >
              {/* Placeholder preview area */}
              <div className="h-40 bg-gray-800 flex items-center justify-center text-gray-500 group-hover:bg-gray-700 transition-colors">
                <span className="text-3xl font-mono">{ex.slug.split("-")[0]}</span>
              </div>
              <div className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full text-white ${categoryColors[ex.category]}`}
                  >
                    {ex.category}
                  </span>
                </div>
                <h2 className="text-lg font-semibold mb-1">{ex.title}</h2>
                <p className="text-sm text-gray-400">{ex.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
