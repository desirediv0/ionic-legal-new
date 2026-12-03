import type { Metadata } from "next"

export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      url: path,
      siteName: "Ionic Legal",
    },
  }
}
