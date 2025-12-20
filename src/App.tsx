import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import ImportWordbaseCard from "./components/ImportWordbaseCard.tsx";
import FindAnagramsCard from "./components/FindAnagramsCard";
import {
  findAnagrams,
  importWordbase,
  type AnagramsResponse,
  type ImportResponse,
} from "./api.ts";

export default function App() {
  const { t, i18n } = useTranslation();

  const [isImporting, setIsImporting] = useState(false);
  const [importResult, setImportResult] = useState<ImportResponse | null>(null);

  const [word, setWord] = useState("");
  const [exclude, setExclude] = useState(true);
  const [isSearching, setIsSearching] = useState(false);
  const [searchResult, setSearchResult] =
    useState<AnagramsResponse | null>(null);

  const [error, setError] = useState<string | null>(null);

  const language = useMemo(
    () => i18n.language ?? "en",
    [i18n.language]
  );

  async function handleImport() {
    setError(null);
    setImportResult(null);

    try {
      setIsImporting(true);
      const res = await importWordbase(language);
      setImportResult(res);
    } catch (e) {
      setError(e instanceof Error ? e.message : t("errorGeneric"));
    } finally {
      setIsImporting(false);
    }
  }

  async function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSearchResult(null);

    try {
      setIsSearching(true);
      const res = await findAnagrams(word.trim(), exclude, language);
      setSearchResult(res);
    } catch (e2) {
      setError(e2 instanceof Error ? e2.message : t("errorGeneric"));
    } finally {
      setIsSearching(false);
    }
  }

  return (
    <div className="page">
      <header className="header header--enter">
        <h1 className="title">{t("appTitle")}</h1>

        <div className="lang">
          <button
            className={language.startsWith("en") ? "btn btn--active" : "btn"}
            onClick={() => i18n.changeLanguage("en")}
            type="button"
          >
            EN
          </button>
          <button
            className={language.startsWith("et") ? "btn btn--active" : "btn"}
            onClick={() => i18n.changeLanguage("et")}
            type="button"
          >
            ET
          </button>
        </div>
      </header>

      {error && <div className="alert">{error}</div>}

      <main className="grid">
        <ImportWordbaseCard
        title={t("importTitle")}
        description={t("importDescription")}
        buttonText={t("importButton")}
        successText={t("importSuccess")}
        importedLabel={t("imported")}
        skippedLabel={t("skipped")}
        durationLabel={t("duration")}
        isImporting={isImporting}
        importResult={importResult}
        onImport={handleImport}
      />
      <FindAnagramsCard
        title={t("anagramTitle")}
        wordLabel={t("wordLabel")}
        excludeLabel={t("excludeLabel")}
        searchButtonText={t("searchButton")}
        resultsTitle={t("resultsTitle")}
        countLabel={t("count")}
        word={word}
        onWordChange={setWord}
        exclude={exclude}
        onExcludeChange={setExclude}
        isSearching={isSearching}
        onSearch={handleSearch}
        searchResult={searchResult}
      />
      </main>
    </div>
  );
}
