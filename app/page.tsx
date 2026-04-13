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
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h1>AI Landing Page Personalizer</h1>

      <textarea
        placeholder="Paste Ad Creative..."
        value={ad}
        onChange={(e) => setAd(e.target.value)}
        style={{ width: "100%", height: "100px", marginBottom: "10px" }}
      />

      <input
        placeholder="Paste Landing Page URL..."
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
      />

      <button onClick={generate} disabled={loading}>
        {loading ? "Generating..." : "Generate"}
      </button>

      {result && (
        <div style={{ marginTop: "30px" }}>
          <h2>✨ Personalized Output</h2>

          <p><strong>Headline:</strong> {result.headline}</p>
          <p><strong>CTA:</strong> {result.cta}</p>
          <p><strong>Banner:</strong> {result.banner}</p>
        </div>
      )}
    </div>
  );
}