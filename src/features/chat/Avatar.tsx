/** Chat AI's avatar beside each reply. */
export function Avatar() {
  return (
    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-indigo-50">
      {/* eslint-disable-next-line @next/next/no-img-element -- static export, no image optimisation */}
      <img
        src={`${process.env.NEXT_PUBLIC_BASE_PATH}/img/logo-mark.svg`}
        alt=""
        className="size-4"
      />
    </span>
  );
}
