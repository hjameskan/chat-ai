// The "..." shown while waiting for the first words of a reply.
export function TypingDots() {
  return (
    <span className="flex h-5 items-center gap-1" role="status">
      <span className="sr-only">Chat AI is thinking</span>
      {[0, 150, 300].map((delay) => (
        <span
          key={delay}
          aria-hidden
          style={{ animationDelay: `${delay}ms` }}
          className="size-1.5 animate-[typing-dot_900ms_ease-in-out_infinite] rounded-full bg-indigo-700 motion-reduce:animate-none motion-reduce:opacity-60"
        />
      ))}
    </span>
  );
}
