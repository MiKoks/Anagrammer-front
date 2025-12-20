import type { AnagramsResponse } from "../api";

type Props = {
  title: string;
  wordLabel: string;
  excludeLabel: string;
  searchButtonText: string;
  resultsTitle: string;
  countLabel: string;

  word: string;
  onWordChange: (value: string) => void;

  exclude: boolean;
  onExcludeChange: (value: boolean) => void;

  isSearching: boolean;
  onSearch: (e: React.FormEvent) => void;

  searchResult: AnagramsResponse | null;
};

export default function FindAnagramsCard({
  title,
  wordLabel,
  excludeLabel,
  searchButtonText,
  resultsTitle,
  countLabel,
  word,
  onWordChange,
  exclude,
  onExcludeChange,
  isSearching,
  onSearch,
  searchResult,
}: Props) {
  return (
    <section className="card card--enter card--enter-2">
      <h2>{title}</h2>

      <form onSubmit={onSearch} className="form">
        <label className="label">
          {wordLabel}
          <input
            value={word}
            onChange={(e) => onWordChange(e.target.value)}
            className="input"
            placeholder="e.g. listen"
          />
        </label>

        <div className="toggle-block">
          <span className="toggle-label">{excludeLabel}</span>

          <label className="toggle">
            <input
              type="checkbox"
              checked={exclude}
              onChange={(e) => onExcludeChange(e.target.checked)}
            />
            <span className="toggle__track">
              <span className="toggle__thumb" />
            </span>
          </label>
        </div>

        <button
          className="primary"
          disabled={isSearching || word.trim().length === 0}
          type="submit"
        >
          {isSearching ? "..." : searchButtonText}
        </button>
      </form>

      {searchResult && (
        <div className="result">
          <div>
            <strong>{resultsTitle}</strong>
          </div>
          <div>
            {countLabel}: {searchResult.count}
          </div>

          {searchResult.anagrams.length > 0 ? (
            <ul className="list">
              {searchResult.anagrams.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : (
            <div className="muted">—</div>
          )}
        </div>
      )}
    </section>
  );
}
