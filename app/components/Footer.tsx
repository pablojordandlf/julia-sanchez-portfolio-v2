export default function Footer() {
  return (
    <footer className="py-8 bg-[#0A0F0C] border-t border-emerald-900/30">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-emerald-400 font-bold text-xl">JS</span>
            <span className="text-emerald-50/50 text-sm">Julia Sánchez</span>
          </div>
          
          <p className="text-emerald-50/40 text-sm">
            © {new Date().getFullYear()} Julia Sánchez. All rights reserved.
          </p>
          
          <div className="flex items-center gap-6">
            <a href="#" className="text-emerald-50/50 hover:text-emerald-400 text-sm transition-colors">
              Privacy
            </a>
            <a href="#" className="text-emerald-50/50 hover:text-emerald-400 text-sm transition-colors">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
