export default function Footer() {
  return (
    <footer className="bg-black text-gray-400 mt-24">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* BRAND */}
        <h2 className="text-red-600 text-xl font-bold mb-6">Netsy</h2>

        {/* LINKS */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 text-sm">
          <a href="#" className="hover:underline">
            Audio description
          </a>
          <a href="#" className="hover:underline">
            Help center
          </a>
          <a href="#" className="hover:underline">
            Gift cards
          </a>
          <a href="#" className="hover:underline">
            Media center
          </a>

          <a href="#" className="hover:underline">
            Investor relations
          </a>
          <a href="#" className="hover:underline">
            Jobs
          </a>
          <a href="#" className="hover:underline">
            Terms of use
          </a>
          <a href="#" className="hover:underline">
            Privacy
          </a>

          <a href="#" className="hover:underline">
            Legal notices
          </a>
          <a href="#" className="hover:underline">
            Cookie preferences
          </a>
          <a href="#" className="hover:underline">
            Corporate information
          </a>
          <a href="#" className="hover:underline">
            Contact us
          </a>
        </div>

        {/* FOOTER BOTTOM */}
        <div className="mt-10 text-xs text-gray-500">
          © {new Date().getFullYear()} Netsy. Not Netflix. Built for learning.
        </div>
      </div>
    </footer>
  );
}
