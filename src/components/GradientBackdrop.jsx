export default function GradientBackdrop({ variant = 'hero' }) {
  if (variant === 'hero') {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden -z-10">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[560px] w-[900px] rounded-full bg-violet-600/25 blur-[120px]" />
        <div className="absolute top-32 -left-20 h-[320px] w-[320px] rounded-full bg-azure-500/20 blur-[100px] animate-float" />
        <div className="absolute top-10 -right-10 h-[280px] w-[280px] rounded-full bg-violet-500/20 blur-[100px] animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute inset-0 bg-noise mix-blend-overlay opacity-40" />
      </div>
    )
  }

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
      <div className="absolute top-0 left-1/3 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-violet-600/[0.14] blur-[130px]" />
      <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-azure-500/[0.12] blur-[120px]" />
    </div>
  )
}
