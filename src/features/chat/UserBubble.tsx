export function UserBubble({ content }: { content: string }) {
  return (
    <div className="flex justify-end">
      <p className="max-w-[85%] rounded-lg bg-gray-50 p-3 text-sm whitespace-pre-wrap text-neutral-900 [overflow-wrap:anywhere] lg:max-w-[75%]">
        <span className="sr-only">You said: </span>
        {content}
      </p>
    </div>
  );
}
