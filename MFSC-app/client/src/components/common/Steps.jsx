import { Children, cloneElement, useState } from 'react';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// "How it works" list: each rule fills over 2 seconds (CSS), then the next step lights up.
// Hovering pauses it (CSS). Visitors who prefer reduced motion get the static first step.
export default function Steps({ children }) {
  const items = Children.toArray(children);
  const [active, setActive] = useState(0);
  const animate = items.length > 1 && !prefersReducedMotion();

  return (
    <ol className="steps" data-play={animate ? '' : undefined}>
      {items.map((li, i) =>
        animate
          ? cloneElement(li, {
              className: [li.props.className, i < active && 'is-done', i === active && 'is-active']
                .filter(Boolean)
                .join(' '),
              onAnimationEnd: (e) => {
                if (e.animationName === 'fill' && i === active) setActive((active + 1) % items.length);
              },
            })
          : li
      )}
    </ol>
  );
}
