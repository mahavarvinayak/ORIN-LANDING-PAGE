interface ScreenProps {
  src: string;
  /** A tighter crop for phones, for a capture whose point sits on its right side. */
  narrowSrc?: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  className?: string;
}

/** A real capture of the ORIN desktop app, shown with the app's own sample data. */
export function Screen({
  src,
  narrowSrc,
  alt,
  width,
  height,
  caption,
  className = "",
}: ScreenProps) {
  return (
    <figure className={`screen ${narrowSrc ? "screen-fit" : ""} ${className}`}>
      <div className="screen-frame">
        <picture>
          {narrowSrc ? <source media="(max-width: 48rem)" srcSet={narrowSrc} /> : null}
          <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
        </picture>
      </div>
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}
