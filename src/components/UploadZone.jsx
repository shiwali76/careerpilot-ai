import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { UploadCloud, FileCheck2, X } from 'lucide-react'

export default function UploadZone({
  label,
  hint,
  multiple = false,
  accept = '.pdf,.doc,.docx',
  files,
  onChange,
}) {
  const inputRef = useRef(null)
  const [dragActive, setDragActive] = useState(false)
  const list = files ?? []

  const handleFiles = (fileList) => {
    const incoming = Array.from(fileList)
    onChange(multiple ? [...list, ...incoming] : incoming.slice(0, 1))
  }

  const removeFile = (idx) => {
    onChange(list.filter((_, i) => i !== idx))
  }

  return (
    <div>
      <label className="block text-sm font-medium text-ink-50 mb-1">{label}</label>
      {hint && <p className="text-xs text-ink-400 mb-3">{hint}</p>}

      <div
        onDragOver={(e) => { e.preventDefault(); setDragActive(true) }}
        onDragLeave={() => setDragActive(false)}
        onDrop={(e) => {
          e.preventDefault()
          setDragActive(false)
          if (e.dataTransfer.files?.length) handleFiles(e.dataTransfer.files)
        }}
        onClick={() => inputRef.current?.click()}
        className={`relative cursor-pointer rounded-xl border border-dashed transition-all duration-200 px-5 py-8 text-center ${
          dragActive
            ? 'border-violet-400 bg-violet-500/[0.08]'
            : 'border-white/[0.12] hover:border-violet-400/50 hover:bg-white/[0.02]'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          multiple={multiple}
          accept={accept}
          className="hidden"
          onChange={(e) => e.target.files?.length && handleFiles(e.target.files)}
        />
        <div className="flex h-11 w-11 mx-auto items-center justify-center rounded-xl bg-white/[0.06] mb-3">
          <UploadCloud size={18} className="text-violet-400" />
        </div>
        <p className="text-sm text-ink-200">
          <span className="text-violet-400 font-medium">Click to upload</span> or drag and drop
        </p>
        <p className="text-xs text-ink-400 mt-1 font-mono">{accept.replaceAll(',', ' · ')}</p>
      </div>

      <AnimatePresence>
        {list.length > 0 && (
          <div className="mt-3 space-y-2">
            {list.map((file, idx) => (
              <motion.div
                key={`${file.name}-${idx}`}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="flex items-center justify-between rounded-lg bg-white/[0.04] border border-white/[0.07] px-3.5 py-2.5"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <FileCheck2 size={15} className="text-signal-good shrink-0" />
                  <span className="text-sm text-ink-200 truncate">{file.name}</span>
                </div>
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); removeFile(idx) }}
                  className="text-ink-400 hover:text-signal-low transition-colors shrink-0 ml-2"
                >
                  <X size={14} />
                </button>
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
