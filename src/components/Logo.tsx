import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-0.5 rounded-lg focus-visible:focus-ring">
      <span className="flex size-8 items-center justify-center">
        {/* eslint-disable-next-line @next/next/no-img-element -- static export, no image optimisation */}
        <img
          src={`${process.env.NEXT_PUBLIC_BASE_PATH}/img/logo-mark.svg`}
          alt=""
          className="size-[18px]"
        />
      </span>
      <span className="font-logo text-base font-bold text-neutral-900">Chat AI</span>
    </Link>
  );
}
