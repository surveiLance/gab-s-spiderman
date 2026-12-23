"use client";
import { createContext, type ReactNode } from "react";
type Files = Record<string, string>;
export const PortraitFiles = createContext<Files>({});

export function Artwork({
  files,
  children,
}: {
  files: Files;
  children: ReactNode;
}) {
  return <PortraitFiles value={files}>{children}</PortraitFiles>;
}
