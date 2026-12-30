/**
 * Decorative picture for the section about the name: one star to the naked
 * eye, two through a small telescope.
 */
export function Telescope() {
  return (
    <div aria-hidden="true" className="relative mx-auto h-64 w-72 sm:h-80 sm:w-96">
      {/* Naked eye: a single star */}
      <div className="absolute top-0 left-0 flex size-24 items-center justify-center rounded-full bg-navy sm:size-28">
        <span className="size-2 rounded-full bg-[#f3d9ae]" />
      </div>
      {/* Through the telescope: gold and blue */}
      <div className="starfield absolute right-0 bottom-0 flex size-52 items-center justify-center rounded-full bg-navy ring-1 ring-navy/10 ring-offset-8 ring-offset-white sm:size-64">
        <span className="relative block size-24">
          <span className="absolute bottom-3 left-2 size-9 rounded-full bg-gold" />
          <span className="absolute top-3 right-2 size-6 rounded-full bg-sky" />
        </span>
      </div>
    </div>
  );
}
