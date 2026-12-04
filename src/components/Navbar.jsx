import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ShoppingBag, Trash2 } from 'lucide-react';

export default function Navbar({ brandName, links, bag, onRemove }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 backdrop-blur-sm">
      <nav aria-label="Main" className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <a href="#top" className="font-display text-2xl uppercase tracking-wide" aria-label={`${brandName} home`}>
          {brandName}
        </a>

        <ul className="hidden items-center gap-8 text-sm font-semibold uppercase tracking-widest md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="relative after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-fg after:transition-all hover:after:w-full">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <div className="relative">
            <button
              type="button"
              onClick={() => setBagOpen((o) => !o)}
              aria-expanded={bagOpen}
              aria-controls="bag-panel"
              aria-label={`Shopping bag, ${bag.length} item${bag.length === 1 ? '' : 's'}`}
              className="relative flex h-11 w-11 items-center justify-center rounded-full bg-fg text-bg transition-transform hover:scale-105"
            >
              <ShoppingBag className="h-5 w-5" aria-hidden="true" />
              {bag.length > 0 && (
                <motion.span
                  key={bag.length}
                  initial={{ scale: 1.6 }}
                  animate={{ scale: 1 }}
                  className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-xs font-bold text-white"
                >
                  {bag.length}
                </motion.span>
              )}
            </button>

            <AnimatePresence>
              {bagOpen && (
                <motion.div
                  id="bag-panel"
                  initial={{ opacity: 0, y: -10, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.97 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 mt-3 w-72 rounded-2xl bg-bg p-5 shadow-2xl ring-1 ring-fg/10"
                >
                  <h2 className="font-display text-xl uppercase">Your bag</h2>
                  {bag.length === 0 ? (
                    <p className="mt-3 text-sm">Your bag is empty. Pick a piece in the playground.</p>
                  ) : (
                    <ul className="mt-3 max-h-60 space-y-3 overflow-y-auto">
                      {bag.map((item) => (
                        <li key={item.key} className="flex items-center justify-between text-sm">
                          <span>
                            <span className="font-semibold">{item.name}</span>
                            <span className="block opacity-70">{item.colour}</span>
                          </span>
                          <button
                            type="button"
                            onClick={() => onRemove(item.key)}
                            aria-label={`Remove ${item.name} from bag`}
                            className="rounded-full p-2 hover:bg-fg/10"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                  <button
                    type="button"
                    disabled={bag.length === 0}
                    className="mt-4 w-full rounded-full bg-accent px-4 py-3 text-sm font-semibold text-white transition-opacity disabled:opacity-40"
                  >
                    Checkout (coming soon)
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="flex h-11 w-11 items-center justify-center rounded-full ring-1 ring-fg/20 md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.ul
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden bg-bg px-6 md:hidden"
          >
            {links.map((link) => (
              <li key={link.href} className="border-t border-fg/10 py-4">
                <a href={link.href} onClick={() => setMenuOpen(false)} className="block font-display text-2xl uppercase">
                  {link.label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}
