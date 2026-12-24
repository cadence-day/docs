import MDXComponents from "@theme-original/MDXComponents";
import { type ComponentProps, type ReactNode, useEffect, useRef, useState } from "react";

/**
 * Tables get their own scroller, so a wide one scrolls inside its rounded box
 * on a phone instead of widening the page. CSS alone would need the table to be
 * `display: block`, which stops it filling the box and hides its rows and
 * columns from some screen readers. The box takes keyboard focus only when
 * there is something to scroll.
 */
function Table(props: ComponentProps<"table">): ReactNode {
  const box = useRef<HTMLDivElement>(null);
  const [scrolls, setScrolls] = useState(false);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const observer = new ResizeObserver(() => setScrolls(el.scrollWidth > el.clientWidth + 1));
    observer.observe(el);
    observer.observe(el.firstElementChild!); // it widens when the fonts arrive
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={box} className="table-scroll" tabIndex={scrolls ? 0 : undefined}>
      <table {...props} />
    </div>
  );
}

export default { ...MDXComponents, table: Table };
