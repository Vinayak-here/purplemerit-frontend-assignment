import { Radio, TrendingUp } from 'lucide-react'

// Sample numbers from the design.
const stats = [
  { label: 'Total live streams', value: '1,000', change: '+12' },
  { label: 'Total video calls', value: '1,000', change: '+12' },
  { label: 'Total audio calls', value: '1,000', change: '+12' },
  { label: 'Total bookings', value: '1,000', change: '+12' },
]

export function CallStats() {
  return (
    <dl className="grid grid-cols-2 gap-3 border-b border-neutral-100 pb-6 sm:gap-6 xl:grid-cols-4">
      {stats.map(({ label, value, change }) => (
        <div
          key={label}
          className="flex flex-col gap-3 rounded-[7px] border border-neutral-100 p-2 pb-4 sm:gap-5 sm:p-2.5 sm:pb-4"
        >
          <div className="flex flex-col gap-[5px] rounded bg-[#f5f5f5] p-1.5 sm:min-h-16 sm:flex-row">
            <span className="flex size-[19px] shrink-0 items-center justify-center rounded bg-violet-100 text-violet-500">
              <Radio aria-hidden className="size-[15px]" />
            </span>
            <div className="flex flex-col gap-[3px]">
              <dt className="text-[13px]/[21px] text-neutral-700 sm:text-[15px]/[21px]">{label}</dt>
              <dd className="text-lg/5 font-semibold text-black">{value}</dd>
            </div>
          </div>
          <dd className="flex items-center gap-1 text-[13px]/[22px] text-neutral-600 sm:text-base/[22px]">
            <TrendingUp aria-hidden className="mx-0.5 size-[17px] shrink-0 text-success" />
            <span>
              <span className="font-medium text-success">{change}</span> from last week
            </span>
          </dd>
        </div>
      ))}
    </dl>
  )
}
