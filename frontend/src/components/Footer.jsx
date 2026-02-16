export default function Footer() {
  return (
    <footer className="border-t border-[#1f1f1f] bg-black">
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row justify-between items-center gap-6">
        
        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} B3AZTY. All rights reserved.
        </p>

        <div className="flex gap-6 text-sm text-gray-400">
          <a
            href="https://discord.gg/GYgafvY4Sz"
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#dc2626] transition"
          >
            Discord
          </a>
          <a
            href="https://cfx.re/"
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#dc2626] transition"
          >
            FiveM
          </a>
        </div>
      </div>
    </footer>
  );
}