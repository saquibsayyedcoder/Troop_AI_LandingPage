"use client";
import { useState } from "react";

type ResultType = {
  headline: string;
  cta: string;
  banner: string;
};

export default function Home() {
  const [ad, setAd] = useState("");
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ResultType | null>(null);

  const generate = async () => {
    setLoading(true);
    setResult(null);

    const res = await fetch("/api/generate", {
      method: "POST",
      body: JSON.stringify({ ad, url }),
    });

    const data = await res.json();
    setResult(data);
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-200 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-3xl bg-white shadow-xl rounded-2xl p-6 md:p-10">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
            AI Landing Page Personalizer
          </h1>
          <p className="text-gray-500 mt-2">
            Turn your ads into high-converting landing page content
          </p>
        </div>

        {/* Form */}
        <div className="space-y-4">
          <textarea
            placeholder="Paste your Ad Creative..."
            value={ad}
            onChange={(e) => setAd(e.target.value)}
            className="text-black w-full h-28 p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-black outline-none resize-none"
          />

          <input
            placeholder="Paste Landing Page URL..."
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="text-black w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-black outline-none"
          />

          <button
            onClick={generate}
            disabled={loading}
            className="w-full bg-black text-white py-3 rounded-xl font-semibold hover:bg-gray-800 transition disabled:opacity-50"
          >
            {loading ? "Generating..." : "Generate Personalized Content"}
          </button>
        </div>

        {/* Result */}
        {result && (
          <div className="mt-10 bg-gray-50 border border-gray-200 rounded-xl p-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">
              ✨ Personalized Output
            </h2>

            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-500">Headline</p>
                <p className="font-medium text-gray-800">
                  {result.headline}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">CTA</p>
                <p className="font-medium text-gray-800">
                  {result.cta}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Banner Copy</p>
                <p className="font-medium text-gray-800">
                  {result.banner}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}