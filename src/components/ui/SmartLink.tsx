"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps, MouseEvent } from "react";
import { scrollToHash } from "@/lib/lenis";

type Props = ComponentProps<typeof Link> & { href: string };

/**
 * A Next.js Link that understands in-page targets: when "/about#approach" is
 * clicked while already on /about, it glides to the section (header offset and
 * pinned sections included) instead of jumping. Clicking a link to the current
 * page scrolls back to the top.
 */
export default function SmartLink({ href, onClick, ...rest }: Props) {
  const pathname = usePathname();

  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    const [path, hash] = href.split("#");
    const target = path || "/";
    if (target !== pathname) return; // different page: let Next.js navigate
    e.preventDefault();
    requestAnimationFrame(() => scrollToHash(hash ? `#${hash}` : "#top"));
  };

  return <Link href={href} onClick={handle} {...rest} />;
}
