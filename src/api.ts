export type ImportResponse = {
  imported: number;
  skipped: number;
  duration_ms: number;
};

export type AnagramsResponse = {
  word: string;
  count: number;
  anagrams: string[];
};

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "";

function apiUrl(path: string) {
  if (!API_BASE_URL) return path;
  return `${API_BASE_URL}${path}`;
}

export async function importWordbase(language: string): Promise<ImportResponse> {
  const res = await fetch(apiUrl("/api/wordbase/import"), {
    method: "POST",
    headers: {
      "Accept-Language": language,
    },
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `HTTP ${res.status}`);
  }

  return res.json();
}

export async function findAnagrams(
  word: string,
  exclude: boolean,
  language: string
): Promise<AnagramsResponse> {
  const params = new URLSearchParams();
  params.set("word", word);
  params.set("exclude", String(exclude));

  const res = await fetch(apiUrl(`/api/anagrams?${params.toString()}`), {
    headers: {
      "Accept-Language": language,
    },
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `HTTP ${res.status}`);
  }

  return res.json();
}
