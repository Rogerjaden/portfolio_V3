import { FLOATING_SNIPPETS } from '../data/portfolio';

export default function FloatingSnippets() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-10 hidden overflow-hidden lg:block"
      aria-hidden="true"
    >
      {FLOATING_SNIPPETS.map((snippet, index) => (
        <span
          key={index}
          className="absolute whitespace-nowrap font-mono text-[8px] text-black"
          style={{
            top: snippet.top,
            bottom: snippet.bottom,
            left: snippet.left,
            right: snippet.right,
            transform: `rotate(${snippet.rotate})`,
            opacity: snippet.opacity,
          }}
        >
          {snippet.text}
        </span>
      ))}
    </div>
  );
}
