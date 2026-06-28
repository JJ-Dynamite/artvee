"use client";
import { useState } from "react";
export default function Home() {
  const [query, setQuery] = useState("");
  const [artworks, setArtworks] = useState<any[]>([]);
  const [selected, setSelected] = useState<any>(null);
  const search = async () => {
    const res = await fetch(`/api/art?q=${encodeURIComponent(query)}`);
    const data = await res.json();
    setArtworks(data.artworks || []);
  };
  return (
    <main className="min-h-screen bg-gradient-to-br from-amber-900 via-black to-yellow-900 text-white p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-amber-400 to-yellow-400 bg-clip-text text-transparent">artvee</h1>
        <p className="text-xl text-gray-300 mb-8">Free hi-res public-domain art</p>
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 mb-8 flex gap-4">
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search artworks..."
            className="flex-1 bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-amber-400"
            onKeyDown={(e) => e.key === "Enter" && search()} />
          <button onClick={search}
            className="px-8 py-3 bg-gradient-to-r from-amber-600 to-yellow-600 rounded-xl font-semibold hover:opacity-90 transition">Search</button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {artworks.map((art) => (
            <div key={art.id} onClick={() => setSelected(art)}
              className="bg-white/10 backdrop-blur rounded-xl overflow-hidden hover:scale-105 transition cursor-pointer">
              <div className="aspect-square bg-white/20 flex items-center justify-center text-5xl">🖼️</div>
              <div className="p-3">
                <p className="font-semibold text-sm">{art.title}</p>
                <p className="text-xs text-gray-400">{art.artist}, {art.year}</p>
              </div>
            </div>
          ))}
        </div>
        {selected && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-8" onClick={() => setSelected(null)}>
            <div className="bg-white/10 backdrop-blur rounded-2xl p-8 max-w-3xl w-full" onClick={(e) => e.stopPropagation()}>
              <img src={selected.thumbnail} alt={selected.title} className="w-full rounded-lg mb-4" />
              <h2 className="text-2xl font-bold">{selected.title}</h2>
              <p className="text-gray-300">{selected.artist}, {selected.year}</p>
              <p className="text-sm text-amber-400 mt-1">{selected.style}</p>
              <button onClick={() => setSelected(null)} className="mt-4 px-6 py-2 bg-amber-600 rounded-full">Close</button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}