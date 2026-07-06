export default function Loading() {
  return (
    <div className="max-w-[1100px] mx-auto px-8 py-24">
      <div className="animate-pulse space-y-6">
        <div className="h-10 bg-zinc-200 rounded-[20px] w-1/3" />
        <div className="h-64 bg-zinc-100 rounded-[28px]" />
        <div className="grid grid-cols-4 gap-4">
          <div className="h-32 bg-zinc-100 rounded-[24px]" />
          <div className="h-32 bg-zinc-100 rounded-[24px]" />
          <div className="h-32 bg-zinc-100 rounded-[24px]" />
          <div className="h-32 bg-zinc-100 rounded-[24px]" />
        </div>
      </div>
    </div>
  )
}
