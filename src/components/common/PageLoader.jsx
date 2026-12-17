
import { LoaderCircle } from 'lucide-react'

export default function PageLoader({
  message = 'Loading...',
}) {
  return (
    <div className="flex min-h-[250px] flex-col items-center justify-center gap-3">
      <LoaderCircle
        size={36}
        className="animate-spin text-blue-600"
      />

      <p className="text-sm font-medium text-slate-500">
        {message}
      </p>
    </div>
  )
}
