import { useId } from "react";

export function SuitArt({
  src,
  onError,
}: {
  src: string;
  onError: () => void;
}) {
  const id = useId();
  const cropped =
    /\/(raimi|amazing)\/(01|03)\.png$|\/(insomniac|miles)\/03\.png$/.test(src);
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
          x="3%"
          width="94%"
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
