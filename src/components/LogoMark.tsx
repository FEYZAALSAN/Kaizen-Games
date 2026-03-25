import Image from "next/image";

export default function LogoMark() {
  return (
    <div
      aria-hidden="true"
      className="flex flex-nowrap items-center gap-0 whitespace-nowrap"
    >
      <div className="relative h-24 w-24 shrink-0 overflow-hidden">
        <Image
          src="/logo-only.png"
          alt=""
          fill
          priority
          sizes="96px"
          className="object-contain"
        />
      </div>

      <div className="-ml-1 flex shrink-0 flex-col items-start">
        <div className="relative h-14 w-[280px] overflow-hidden">
          <Image
            src="/kaizen-text-only.png"
            alt=""
            fill
            priority
            sizes="280px"
            className="object-contain object-left drop-shadow-[0_2px_5px_rgba(0,0,0,0.55)]"
          />
        </div>
        <div className="-mt-2 pl-2 text-[10px] font-semibold tracking-wide text-black/85">
          Games Studio
        </div>
      </div>
    </div>
  );
}

