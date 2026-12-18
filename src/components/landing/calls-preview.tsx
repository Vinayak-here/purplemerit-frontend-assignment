const requests = [
  { initials: 'AM', name: 'Asha M.', topic: 'Portfolio review', time: 'Today, 4:00 PM', isNew: true },
  { initials: 'DK', name: 'Dev K.', topic: 'Starting a channel', time: 'Tomorrow, 11:30 AM', isNew: false },
]

/** Decorative picture of the calls screen, with made-up sample data. */
export function CallsPreview() {
  return (
    <div
      aria-hidden
      className="mt-4 flex w-full max-w-[1000px] items-center justify-center rounded-3xl bg-violet-100 p-4 text-left select-none md:h-[460px] md:p-12"
    >
      <div className="w-full max-w-[560px] rounded-3xl border bg-card shadow-md">
        <p className="type-subheading-lg border-b border-border-subtle p-6">Call requests</p>
        {requests.map(({ initials, name, topic, time, isNew }) => (
          <div
            key={name}
            className="flex flex-wrap items-center gap-4 border-b border-border-subtle p-6 last:border-b-0"
          >
            <span className="flex size-12 items-center justify-center rounded-full bg-violet-50 font-semibold text-violet-500">
              {initials}
            </span>
            <span className="flex flex-1 flex-col">
              <span className="type-label">{name}</span>
              <span className="text-sm text-muted-foreground">{topic}</span>
              <span className="text-sm text-muted-foreground">{time}</span>
            </span>
            {isNew ? (
              <span className="flex gap-2 text-sm font-semibold">
                <span className="rounded-lg border px-3 py-2">Decline</span>
                <span className="rounded-lg bg-primary px-3 py-2 text-primary-foreground">
                  Accept
                </span>
              </span>
            ) : (
              <span className="rounded-full bg-success-muted px-3 py-1 text-sm">Accepted</span>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
