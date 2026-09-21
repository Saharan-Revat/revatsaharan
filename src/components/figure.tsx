import Image from "next/image";

type FigureProps = {
  src: string;
  alt: string;
  caption?: string;
};

export function Figure({ src, alt, caption }: FigureProps) {
  return (
    <figure className="relative left-1/2 my-12 w-[calc(100vw-2rem)] max-w-6xl -translate-x-1/2 sm:w-[calc(100vw-4rem)]">
      <Image
        src={src}
        alt={alt}
        width={1600}
        height={900}
        sizes="(min-width: 1152px) 1152px, calc(100vw - 2rem)"
        className="mx-auto h-auto w-full"
      />
      {caption ? (
        <figcaption className="mx-auto mt-4 max-w-[var(--reading-width)] text-center font-geist text-sm leading-relaxed text-[var(--muted)]">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

export type { FigureProps };
