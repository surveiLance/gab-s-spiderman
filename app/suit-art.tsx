import { useId } from "react";

export function SuitArt({
  src,
  onError,
}: {
  src: string;
  onError: () => void;
}) {
  const id = useId();
  const upgraded = src.endsWith("/mcu/04.png");
  const stark = src.endsWith("/mcu/02.png");
  const brooklyn = src.endsWith("/miles/03.png");
  const cropped =
    /\/(raimi|amazing)\/(01|03)\.png$|\/(insomniac)\/(01|03)\.png$/.test(src);
  return (
    <svg className="vault-art" aria-hidden>
      <defs>
        <pattern
          id={id + "dots"}
          width="4"
          height="4"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(30)"
        >
          <circle cx="2" cy="2" r="1.15" fill="#120927" />
        </pattern>
        <mask id={id + "mask"} style={{ maskType: "alpha" }}>
          <use href={"#" + id + "photo"} />
        </mask>
      </defs>
      <g className="vault-ink">
        <image
          id={id + "photo"}
          href={src}
          onError={onError}
          x={upgraded ? "12%" : stark ? "-3%" : brooklyn ? "8%" : "3%"}
          width={upgraded || brooklyn ? "84%" : "94%"}
          y="7%"
          height={cropped ? "95%" : "85%"}
          preserveAspectRatio={cropped ? "xMidYMax meet" : "xMidYMid meet"}
        />
        <rect
          width="100%"
          height="100%"
          fill={"url(#" + id + "dots)"}
          mask={"url(#" + id + "mask)"}
          opacity=".36"
        />
      </g>
    </svg>
  );
}
