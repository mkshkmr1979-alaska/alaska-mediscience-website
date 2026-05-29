export default function Navbar() {
  return (
    <header className="bg-white border-b shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        <div className="flex items-center gap-4">
          <img
            src="/logo.png"
            alt="Alaska Mediscience"
            className="h-14 w-auto"
          />

          <div>
            <h1 className="text-xl font-bold text-blue-900">
              Alaska Mediscience
            </h1>

            <p className="text-xs text-slate-500">
              Global Pharmaceutical Export Partner
            </p>
          </div>
        </div>

        <nav className="hidden md:flex gap-8 text-sm font-medium">
          <a href="#">Home</a>
          <a href="#">About Us</a>
          <a href="#">Therapeutic Areas</a>
          <a href="#">Contract Manufacturing</a>
          <a href="#">Global Presence</a>
          <a href="#">Contact</a>
        </nav>

      </div>
    </header>
  );
}