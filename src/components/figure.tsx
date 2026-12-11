import Image from "next/image";

type FigureProps = {
  src: string;
  alt: string;
  caption?: string;
  // Optional narrow layout (e.g. a stacked diagram) shown below the sm breakpoint.
  mobileSrc?: string;
  // "prose" keeps compact visuals (small charts) at reading width instead of breaking out.
  width?: "wide" | "prose";
};

export function Figure({ src, alt, caption, mobileSrc, width = "wide" }: FigureProps) {
  return (
    <figure
      className={
        width === "prose"
          ? "my-12"
          : "relative left-1/2 my-12 w-[calc(100vw-2rem)] max-w-6xl -translate-x-1/2 sm:w-[calc(100vw-4rem)]"
      }
    >
      <Image
        src={src}
        alt={alt}
        width={1600}
        height={900}
        sizes="(min-width: 1152px) 1152px, calc(100vw - 2rem)"
        className={`mx-auto h-auto w-full ${mobileSrc ? "hidden sm:block" : ""}`}
      />
      {mobileSrc ? (
        <Image
          src={mobileSrc}
          alt={alt}
          width={600}
          height={1000}
          sizes="calc(100vw - 2rem)"
          className="mx-auto h-auto w-full sm:hidden"
        />
      ) : null}
      {caption ? (
        <figcaption className="mx-auto mt-4 max-w-[var(--reading-width)] text-center font-sans text-sm leading-relaxed text-[var(--muted)]">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

export type { FigureProps };
