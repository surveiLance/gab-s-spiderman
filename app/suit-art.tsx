import { useId } from "react";
import { getImageProps } from "next/image";

// Original pixel coordinates. The frame keeps the mask and chest in view
// while the silhouette lets each universe's skyline show through.
type SuitFrame = {
  width: number;
  height: number;
  view: string;
  outline?: string;
};
export const suitFrames: Record<string, SuitFrame> = {
  "2-2": { width: 1280, height: 1183, view: "129 -32 1020 1240" },
  "2-3": {
    width: 1500,
    height: 1000,
    view: "240 -45 935 1080",
    outline: `M675 143Q671 47 749 44Q848 39 844 159L834 247 927 289Q999 331 958 496L993 492 1020 542Q1066 547 1083 626L1012 824 1000 858 1023 916 1048 922 1047 940 932 940 926 918 934 753 855 745 782 885 751 984 671 989 668 942 649 941 722 867 778 738 521 647 338 852 303 936 164 946 172 924 235 865 280 781 463 538Q484 513 531 527L716 558 706 491Q663 447 649 378L529 392 413 367 344 360 309 379 314 356 299 353 309 334 355 306 478 323 599 301Q632 222 699 231Z`,
  },
  "2-4": { width: 1856, height: 2304, view: "-74 -68 1980 2450" },
  "3-0": {
    width: 1080,
    height: 1237,
    view: "-30 -30 1100 1305",
    outline: `M164 166C156 46 306 23 352 130Q375 172 366 253L390 256 462 186 634 93Q678 65 726 123L873 344 944 415 1014 439 1017 451 939 439 993 516 985 529 907 460 966 552 954 559 884 478 912 568 900 576 861 477 828 532 844 486 827 396 796 341 677 212 578 276Q635 411 639 464L714 600Q782 729 713 854L764 1064Q772 1153 700 1155L665 1124 643 863 410 882 479 929Q549 870 566 962L625 1064Q664 1178 601 1171L567 1167 509 1014Q454 976 216 932Q76 907 92 814Q100 741 305 697L281 610 174 433 160 356 212 290Z M300 536L356 615 398 636 447 693 468 669 365 574Z`,
  },
  "3-2": {
    width: 1200,
    height: 900,
    view: "106 -38 825 940",
    outline: `M424 191C406 -35 690 4 583 245Q729 308 732 417L741 637Q902 648 912 750Q904 884 647 856L651 903 442 903 464 854 381 839Q389 811 340 785Q117 692 170 552Q189 495 295 519L455 571 486 503 424 417 414 343 236 410 162 486 148 525 109 530 92 504 93 481 133 433 339 279 379 266Q378 211 424 191Z M402 730L580 738 498 853 469 809Z`,
  },
  "3-3": {
    width: 1970,
    height: 2160,
    view: "55 -30 1790 2250",
    outline: `M477 449Q447 232 650 247L734 278 805 269 851 299 853 344 895 378 976 380Q1040 332 1124 369L1221 339Q1290 250 1489 274L1532 266 1739 157 1808 134 1824 152 1718 222 1759 293 1877 285 1894 312 1764 346 1735 383 1654 408 1540 407Q1421 481 1197 539Q1261 609 1252 738L1270 936 1229 1165 1196 1284 1092 1634 1055 1802 921 2060 863 2055 822 2014 879 1835 869 1766 933 1182 886 1143 764 1166 750 1424 714 1483 678 1461 560 1263 422 1157Q190 1082 199 958Q210 853 401 804L742 881 822 834Q733 792 690 727Q617 758 500 548L459 586 418 650 431 687 400 739Q265 731 283 634L345 553Z`,
  },
  "4-0": { width: 1136, height: 2019, view: "-285 -76 1695 2200" },
  "4-2": {
    width: 447,
    height: 447,
    view: "-27 2 457 445",
    outline: `M116 120C101 19 205 18 190 112L215 106 247 111 278 92 360 83 384 62 416 55 435 29 437 48 411 70 419 107 449 132 448 146 417 117 405 147 381 155 389 201 382 210 367 159 340 122 274 127 209 153 194 211 270 179 286 171 298 191 258 302 252 327 313 307 316 320 294 354 256 374 284 449 121 448 106 418 184 441 236 440 177 363 148 349 118 289 95 165 42 175 7 187 24 169 2 157 49 164 93 147 92 129Z M201 311L241 254 222 335Z`,
  },
};

export function SuitArt({
  src,
  frame,
  onError,
}: {
  src: string;
  frame: SuitFrame;
  onError: () => void;
}) {
  const id = useId();
  const { width, height, outline, view } = frame;
  const { props } = getImageProps({
    src,
    width: Math.ceil(width / 2),
    height: Math.ceil(height / 2),
    alt: "",
  });
  const unit = height / 600;
  return (
    <svg viewBox={view} className="vault-art" aria-hidden>
      <defs>
        <clipPath id={id + "cut"}>
          <path d={outline} clipRule="evenodd" />
        </clipPath>
        <pattern
          id={id + "dots"}
          width="5"
          height="5"
          patternUnits="userSpaceOnUse"
          patternTransform={"rotate(30) scale(" + unit + ")"}
        >
          <circle cx="2" cy="2" r="1.36" fill="#120927" />
        </pattern>
        <mask id={id + "mask"} style={{ maskType: "alpha" }}>
          <use href={"#" + id + "photo"} />
        </mask>
      </defs>
      <g className="vault-ink">
        <image
          id={id + "photo"}
          href={props.src}
          width={width}
          height={height}
          onError={onError}
          clipPath={outline ? "url(#" + id + "cut)" : undefined}
        />
        <rect
          width={width}
          height={height}
          fill={"url(#" + id + "dots)"}
          mask={"url(#" + id + "mask)"}
          opacity=".36"
        />
      </g>
    </svg>
  );
}
