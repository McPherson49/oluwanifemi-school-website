import Image, { type ImageProps } from "next/image";

/** next/image wrapper: SVG placeholders are served as-is; real photos (jpg/png/webp) are optimised automatically. */
export default function Photo(props: ImageProps) {
  const src = typeof props.src === "string" ? props.src : "";
  return <Image {...props} alt={props.alt} unoptimized={props.unoptimized ?? src.endsWith(".svg")} />;
}
