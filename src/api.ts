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

export async function importWordbase(language: string): Promise<ImportResponse> {
  const res = await fetch("/api/wordbase/import", {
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

  const res = await fetch(`/api/anagrams?${params.toString()}`, {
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
