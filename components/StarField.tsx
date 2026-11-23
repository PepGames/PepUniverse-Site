import Image from "next/image";

export function StarField() {
  return (
    <Image className="atlas-sky" src="/atlas/sky.svg" alt="" fill unoptimized loading="eager" />
  );
}
