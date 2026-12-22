import type { CSSProperties, ReactNode, MouseEvent } from 'react';

interface LinkProps {
  href: string;
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  'aria-label'?: string;
}

export function Link({ href, onClick, children, className, ...rest }: LinkProps) {
  return (
    <a
      href={href}
      className={className}
      onClick={(e) => {
        if (href.startsWith('#')) {
          e.preventDefault();
          if (href !== window.location.hash) {
            window.location.hash = href;
          } else {
            window.dispatchEvent(new HashChangeEvent('hashchange'));
          }
        }
        onClick?.(e);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
