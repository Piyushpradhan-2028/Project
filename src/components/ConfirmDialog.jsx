import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle } from "lucide-react";

export default function ConfirmDialog({ open, title, message, onConfirm, onCancel }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[110] flex items-center justify-center bg-void/85 backdrop-blur-sm px-5"
          onClick={onCancel}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            onClick={(e) => e.stopPropagation()}
            className="hud-frame w-full max-w-sm bg-panel border border-coral/40 p-6"
          >
            <div className="flex items-center gap-2 text-coral mb-3">
              <AlertTriangle size={18} />
              <h3 className="font-display uppercase tracking-wider text-sm">{title}</h3>
            </div>
            <p className="text-sm text-ink-dim leading-relaxed">{message}</p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={onCancel}
                className="px-4 py-2 text-xs font-display uppercase tracking-wider border border-edge text-ink-dim hover:text-ink transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={onConfirm}
                className="px-4 py-2 text-xs font-display uppercase tracking-wider bg-coral/90 text-void hover:bg-coral transition-colors"
              >
                Delete
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
