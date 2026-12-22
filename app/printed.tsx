import { useId } from "react";
import { getImageProps } from "next/image";
import { frames } from "./frames";

export function Printed({
  i,
  src,
  onError,
}: {
  i: number;
  src: string;
  onError: () => void;
}) {
  const id = useId();
  const {
    width,
    height,
    face: [x, y, size],
    path,
  } = frames[i];
  const zoom = 164 / size;
  const { props } = getImageProps({
    src,
    width: Math.ceil(width / 2),
    height: Math.ceil(height / 2),
    alt: "",
  });
  return (
    <svg className="portrait printed" viewBox="0 0 400 700" aria-hidden>
      <defs>
        <clipPath id={id + "clip"}>
          <path d={path} clipRule="evenodd" />
        </clipPath>
        <pattern
          id={id + "dots"}
          width="4.2"
          height="4.2"
          patternUnits="userSpaceOnUse"
          patternTransform={"rotate(30) scale(" + 1 / zoom + ")"}
        >
          <circle cx="2" cy="2" r="1.22" fill="#180c2a" />
        </pattern>
        <pattern
          id={id + "ink"}
          width="9"
          height="9"
          patternUnits="userSpaceOnUse"
          patternTransform={"rotate(36) scale(" + 1 / zoom + ")"}
        >
          <path d="M0 0V9" stroke="#251540" strokeWidth="1.8" />
        </pattern>
      </defs>
      {i < 2 && (
        <g className="rig-web" stroke="#fff" strokeWidth="3" fill="none">
          <path
            d={
              i === 0
                ? "M200 -500 L-95 34 M200 -500 Q65 -216 -95 34"
                : "M200 -500 L576 112 M200 -500 Q370 -186 576 112"
            }
          />
        </g>
      )}
      <g
        transform={
          "translate(200 220) scale(" +
          zoom +
          ") translate(" +
          -x +
          " " +
          -y +
          ")"
        }
        strokeLinejoin="round" fillRule="evenodd"
      >
        <path d={path} stroke="#080511" strokeWidth={14 / zoom} />
        <path
          d={path}
          stroke="#fe1760"
          strokeWidth={5 / zoom}
          transform={"translate(" + 4 / zoom + " 0)"}
        />
        <path
          d={path}
          stroke={i === 0 ? "#fff8ba" : "#21f8ff"}
          strokeWidth={5 / zoom}
          transform={"translate(" + -4 / zoom + " 0)"}
        />
        <g clipPath={"url(#" + id + "clip)"} style={{ isolation: "isolate" }}>
          <image
            href={props.src}
            width={width}
            height={height}
            onError={onError}
            preserveAspectRatio="none"
            style={{
              filter: [
                "contrast(1.16) saturate(1.35)",
                "contrast(1.08) saturate(1.08)",
                "contrast(1.22) saturate(1.4) brightness(1.12)",
                "contrast(1.24) saturate(1.3)",
                "contrast(1.08) saturate(1.18)",
              ][i],
            }}
          />
          <rect
            width={width}
            height={height}
            fill={"url(#" + id + "dots)"}
            opacity=".62"
            style={{ mixBlendMode: "overlay" }}
          />
          <rect
            width={width}
            height={height}
            fill={"url(#" + id + "ink)"}
            opacity=".27"
            style={{ mixBlendMode: "multiply" }}
          />
          <path d={path} stroke="#10061e" strokeWidth={3 / zoom} fill="none" />
        </g>
      </g>
    </svg>
  );
}
