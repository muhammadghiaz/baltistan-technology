import Image from "next/image";
import { findPhoto } from "@/lib/photos";
import { Scene } from "./Scenes";

/** Uses /public/images/<slug>.(webp|jpg|png) when present, else the built-in illustration. */
export function CardBackdrop({ slug }: { slug: string }) {
  const photo = findPhoto(slug);
  if (photo) {
    return <Image src={photo} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />;
  }
  return <Scene slug={slug} />;
}
