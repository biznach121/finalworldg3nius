import type { ImageLoader } from "next/image";

import { assetUrl, isCimplifyAsset } from "@cimplify/sdk";

const cdnBase = process.env.NEXT_PUBLIC_CIMPLIFY_CDN_URL?.trim() || undefined;

const cimplifyImageLoader: ImageLoader = ({ src, width, quality }) => {
  if (isCimplifyAsset(src, cdnBase)) {
    return assetUrl(src, {
      base: cdnBase,
      w: width,
      quality,
      format: "auto",
    });
  }
  if (src.startsWith("https://res.cloudinary.com/") && src.includes("/image/upload/")) {
    const transform = `f_auto,q_${quality ?? "auto"},w_${width}`;
    return src.replace("/image/upload/", `/image/upload/${transform}/`);
  }
  if (src.startsWith("http://") || src.startsWith("https://")) {
    const url = new URL(src);
    url.searchParams.set("w", String(width));
    if (quality) url.searchParams.set("q", String(quality));
    return url.toString();
  }
  return src;
};

export default cimplifyImageLoader;
