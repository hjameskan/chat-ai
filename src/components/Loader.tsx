type LoaderProps = {
  title?: string;
  description?: string;
};

// Design: "Loading state", the empty-state layout with the GIF loader as its icon
// (the design takes the animation from Lottie; we ship it as a GIF).
export function Loader({
  title = "Loading...",
  description = "Fetching data, it may take a while",
}: LoaderProps) {
  return (
    <div role="status" className="flex w-full max-w-xs flex-col items-center gap-5 p-6 text-center">
      {/* eslint-disable-next-line @next/next/no-img-element -- static export, no image optimisation */}
      <img
        src={`${process.env.NEXT_PUBLIC_BASE_PATH}/img/loader.gif`}
        alt=""
        width={150}
        height={84}
        className="motion-reduce:hidden"
      />
      <div className="flex flex-col gap-2">
        <p className="text-xl font-medium text-neutral-900">{title}</p>
        <p className="text-base text-neutral-900">{description}</p>
      </div>
    </div>
  );
}
