interface SummaryDetail {
  label: string;
  value: string;
  tabular?: boolean;
}

interface SuccessConfirmationProps {
  kicker: string;
  referenceId: string;
  message: string;
  disclaimer: string;
  details: SummaryDetail[];
  onReset: () => void;
  resetLabel: string;
  onClose: () => void;
  closeLabel?: string;
}

export function SuccessConfirmation({
  kicker,
  referenceId,
  message,
  disclaimer,
  details,
  onReset,
  resetLabel,
  onClose,
  closeLabel = 'Return to Page',
}: SuccessConfirmationProps) {
  return (
    <div className="flex flex-col gap-6">
      <div
        role="status"
        aria-live="polite"
        className="rounded-lg bg-soft-mint border border-outline p-6 flex flex-col gap-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              className="material-symbols-outlined text-title-lg text-deep-teal"
              aria-hidden="true"
            >
              check_circle
            </span>
            <span className="font-label text-label-md uppercase text-deep-teal">
              {kicker}
            </span>
          </div>
          <span className="font-body text-body-sm font-semibold text-deep-teal tabular-nums">
            Ref: {referenceId}
          </span>
        </div>

        <p className="font-body text-body-md text-deep-teal text-pretty">
          {message}
        </p>

        {details.length > 0 && (
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-outline text-body-sm">
            {details.map((item) => (
              <div key={item.label} className="flex flex-col gap-1">
                <dt className="text-on-surface-variant">{item.label}</dt>
                <dd
                  className={`font-medium text-deep-teal ${
                    item.tabular ? 'tabular-nums' : ''
                  }`}
                >
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        )}

        <p className="font-body text-body-sm text-on-surface-variant pt-2 border-t border-outline text-pretty">
          {disclaimer}
        </p>
      </div>

      <footer className="flex flex-wrap items-center justify-end gap-4 pt-1">
        <button
          type="button"
          onClick={onReset}
          className="rounded-full border border-primary text-primary px-6 py-2 font-label text-label-lg hover:bg-surface-container transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent whitespace-nowrap shrink-0"
        >
          <span>{resetLabel}</span>
        </button>
        <button
          type="button"
          onClick={onClose}
          className="rounded-full bg-primary text-on-primary px-6 py-2 font-label text-label-lg hover:bg-on-surface-variant transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent whitespace-nowrap shrink-0"
        >
          <span>{closeLabel}</span>
        </button>
      </footer>
    </div>
  );
}
