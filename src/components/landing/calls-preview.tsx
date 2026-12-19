const requests = [
  { initials: 'AM', name: 'Asha M.', topic: 'Portfolio review', time: 'Today, 4:00 PM', isNew: true },
  { initials: 'DK', name: 'Dev K.', topic: 'Starting a channel', time: 'Tomorrow, 11:30 AM', isNew: false },
]

/** Decorative picture of the calls screen, with made-up sample data. */
export function CallsPreview() {
  return (
    <div
      aria-hidden
      className="mt-2 flex w-full max-w-[1000px] items-center justify-center rounded-3xl bg-violet-100 p-3 text-left select-none sm:mt-4 md:h-[460px] md:p-12"
    >
      <div className="w-full max-w-[560px] rounded-2xl border bg-card shadow-md sm:rounded-3xl">
        <p className="border-b border-border-subtle px-4 py-3 text-base font-semibold sm:p-6 sm:text-xl/7">Call requests</p>
        {requests.map(({ initials, name, topic, time, isNew }) => (
          <div
            key={name}
            className="flex flex-wrap items-center gap-3 border-b border-border-subtle px-4 py-3.5 last:border-b-0 sm:gap-4 sm:p-6"
          >
            <span className="flex size-9 items-center justify-center rounded-full bg-violet-50 text-xs font-semibold text-violet-500 sm:size-12 sm:text-base">
              {initials}
            </span>
            <span className="flex min-w-[110px] flex-1 flex-col">
              <span className="text-sm/5 font-semibold sm:text-base/6">{name}</span>
              <span className="text-[13px]/[18px] text-muted-foreground sm:text-sm/5">{topic}</span>
              <span className="text-[13px]/[18px] text-muted-foreground sm:text-sm/5">{time}</span>
            </span>
            {isNew ? (
              <span className="flex gap-1.5 text-xs font-semibold max-sm:w-full max-sm:pl-12 sm:gap-2 sm:text-sm">
                <span className="rounded-lg border px-2.5 py-1.5 sm:px-3 sm:py-2">Decline</span>
                <span className="rounded-lg bg-primary px-2.5 py-1.5 text-primary-foreground sm:px-3 sm:py-2">
                  Accept
                </span>
              </span>
            ) : (
              <span className="rounded-full bg-success-muted px-2.5 py-1 text-xs sm:px-3 sm:text-sm">Accepted</span>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
