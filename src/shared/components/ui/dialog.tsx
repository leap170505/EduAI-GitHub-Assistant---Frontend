import React from "react"

type DialogProps = {
  children: React.ReactNode
}

export const Dialog: React.FC<DialogProps> = ({ children }) => {
  return <div>{children}</div> // wrapper
}

// Trigger (does nothing, only wraps the button)
export const DialogTrigger: React.FC<{ children: React.ReactNode; asChild?: boolean }> = ({ children }) => {
  return <>{children}</>
}

// Content (controlled by `open` prop)
export const DialogContent: React.FC<{
  children: React.ReactNode
  open: boolean
  onClose: () => void
}> = ({ children, open, onClose }) => {
  if (!open) return null

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
      <div className="bg-white p-6 rounded shadow-lg relative w-full max-w-md">
        {children}
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-500 hover:text-black text-xl font-bold"
        >
          ✕
        </button>
      </div>
    </div>
  )
}

export const DialogHeader: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="mb-4">{children}</div>
)

export const DialogTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h2 className="text-lg font-bold">{children}</h2>
)
