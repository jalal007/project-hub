const Footer = () => {
  return (
    <footer class="border-t border-zinc-800/80 bg-[#09090b] py-5 text-center text-xs text-zinc-500">
      <div class="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div class="flex items-center gap-2">
          <img
            src="assets/logo.svg"
            alt="Project Hub"
            class="w-4 h-4 opacity-70"
          />
          <span class="font-medium text-zinc-400">Batch 5 — Project Hub</span>
        </div>
        <p>Copyright ©2026 Learn with Sumit • All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
