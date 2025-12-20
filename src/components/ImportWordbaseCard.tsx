import type { ImportResponse } from "../api";

type Props = {
  title: string;
  description: string;
  buttonText: string;
  successText: string;
  importedLabel: string;
  skippedLabel: string;
  durationLabel: string;

  isImporting: boolean;
  importResult: ImportResponse | null;
  onImport: () => void;
};

export default function ImportWordbaseCard({
  title,
  description,
  buttonText,
  successText,
  importedLabel,
  skippedLabel,
  durationLabel,
  isImporting,
  importResult,
  onImport,
}: Props) {
  return (
    <section className="card card--enter card--enter-1">
      <h2>{title}</h2>
      <p className="muted">{description}</p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onImport();
        }}
      >
        <button className="primary" disabled={isImporting} type="submit">
          {isImporting ? "..." : buttonText}
        </button>
      </form>

      {importResult && (
        <div className="result">
          <div>
            <strong>{successText}</strong>
          </div>
          <div>
            {importedLabel}: {importResult.imported}
          </div>
          <div>
            {skippedLabel}: {importResult.skipped}
          </div>
          <div>
            {durationLabel}: {importResult.duration_ms}
          </div>
        </div>
      )}
    </section>
  );
}
