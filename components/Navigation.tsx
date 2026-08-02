import Image from "next/image"

export default function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-[0_2px_8px_rgba(30,58,79,0.08)]">
      <div className="container-custom flex h-[72px] items-center justify-between md:h-20">
        {/* Logo */}
        <a href="/" className="shrink-0">
          <div className="relative h-9 w-[66px] md:h-11 md:w-[80px]">
            <Image
              src="/logos/dma-logo-only.png"
              alt="Discovery Minerals Asia"
              fill
              className="object-contain"
              priority
              sizes="80px"
            />
          </div>
        </a>

        {/* Nav Links + CTA */}
        <div className="flex items-center gap-2 sm:gap-4 md:gap-6">
          <a
            href="/corporate-structure"
            className="rounded-md border border-dma-teal px-2.5 py-1.5 text-[11px] font-semibold tracking-wide text-dma-teal transition-all duration-150 hover:bg-dma-teal hover:text-white sm:px-4 sm:py-2 sm:text-sm md:hover:scale-[1.02]"
          >
            <span className="sm:hidden">Structure</span>
            <span className="hidden sm:inline">Corporate Structure</span>
          </a>
          <a
            href="/team"
            className="rounded-md border border-dma-teal px-2.5 py-1.5 text-[11px] font-semibold tracking-wide text-dma-teal transition-all duration-150 hover:bg-dma-teal hover:text-white sm:px-4 sm:py-2 sm:text-sm md:hover:scale-[1.02]"
          >
            Our Team
          </a>
          <a
            href="/#contact"
            className="inline-flex items-center rounded-md bg-dma-teal px-2.5 py-1.5 text-[11px] font-semibold tracking-wide text-white transition-all duration-150 hover:bg-dma-teal-light active:bg-dma-teal-light sm:px-5 sm:py-2.5 sm:text-sm md:hover:scale-[1.02]"
          >
            Contact Us
          </a>
        </div>
      </div>
    </nav>
  )
}
