export const Footer = () => (
  <footer className="bg-[#141414] px-6 md:px-16 py-12 text-zinc-500 text-sm mt-16 border-t border-zinc-900">
    <p className="mb-6">Questions? Call <span className="underline cursor-pointer">000-800-919-1743</span></p>
    <div className="grid grid-cols-2 md:grid-cols-4 gap-y-3 gap-x-4 mb-8 text-xs">
      {["FAQ", "Help Centre", "Account", "Media Centre", "Investor Relations", "Jobs", "Cookie Preferences", "Privacy",
        "Terms of Use", "Contact Us", "Speed Test", "Legal Notices", "Only on Netflix", "Ways to Watch", "Corporate Information", "Ad Choices"].map((l) => (
        <span key={l} className="hover:underline hover:text-zinc-300 cursor-pointer transition-colors">{l}</span>
      ))}
    </div>
    <div className="mb-6">
      <select className="bg-transparent border border-zinc-600 text-zinc-400 text-sm px-3 py-1.5 rounded cursor-pointer">
        <option>English</option>
        <option>Hindi</option>
      </select>
    </div>
    <p className="text-xs">Netflix Clone &copy; {new Date().getFullYear()}</p>
  </footer>
);