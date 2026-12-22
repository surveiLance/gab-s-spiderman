"use client";
import { createContext, useEffect, useState, type ReactNode } from "react";
type Files = Record<string, string>;
export const PortraitFiles = createContext<Files>({});

// Display the independent costume details on the same transparent stage as
// the source sprite. Share the rendered PNG with Cover Lab and downloads.
const details = [
  {
    slot: "2-1",
    layer: "stark-glove",
    offset: 165,
    edge: "M0 0H944V1550H0Z M560 747L581 642 810 384 860 507 622 810Z M551 1034L697 901Q787 828 830 840L678 799Z M156 615L235 695 178 751 123 809 78 911 20 868Z M613 1283L662 1280 680 1360 731 1394 793 1450 671 1429Z M789 1248L850 1301 861 1240Z M299 1280Q335 1385 482 1412L732 1540 380 1504Z",
  },
  {
    slot: "4-2",
    layer: "brooklyn-boot",
    offset: 0,
    edge: "M0 0H443V385H268L266 402 239 409 223 398 183 385H0Z",
  },
];
async function image(src: string) {
  const img = new Image();
  img.src = src;
  await img.decode();
  return img;
}
async function render(src: string, detail: (typeof details)[number]) {
  const [sprite, overlay] = await Promise.all([
    image(src),
    image("/details/" + detail.layer + ".svg"),
  ]);
  const stage = document.createElement("canvas");
  stage.width = overlay.naturalWidth;
  stage.height = overlay.naturalHeight;
  const ctx = stage.getContext("2d")!;
  ctx.save();
  ctx.translate(0, detail.offset);
  ctx.clip(new Path2D(detail.edge), "evenodd");
  ctx.drawImage(sprite, 0, 0);
  ctx.restore();
  ctx.drawImage(overlay, 0, 0);
  return new Promise<Blob>((resolve, reject) =>
    stage.toBlob((b) => (b ? resolve(b) : reject(Error("PNG export failed")))),
  );
}
export function Artwork({
  files,
  children,
}: {
  files: Files;
  children: ReactNode;
}) {
  const [sources, setSources] = useState(files);
  useEffect(() => {
    let active = true;
    const urls: string[] = [];
    for (const detail of details) {
      const src = files[detail.slot];
      if (!src) continue;
      render(src, detail)
        .then((blob) => {
          if (!active) return;
          const url = URL.createObjectURL(blob);
          urls.push(url);
          setSources((prev) => ({ ...prev, [detail.slot]: url }));
        })
        .catch(() => {
          /* The base cutout remains available if the detail cannot load. */
        });
    }
    return () => {
      active = false;
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [files]);
  return <PortraitFiles value={sources}>{children}</PortraitFiles>;
}
