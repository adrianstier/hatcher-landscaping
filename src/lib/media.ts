import media from "../../content/data/media.json";
export function describeImage(src: string, fallback: string) {
  return media.find((image) => image.src === src)?.alt ?? fallback;
}
