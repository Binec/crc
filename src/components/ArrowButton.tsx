import type { MouseEventHandler, ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';

type SharedProps = {
  children: ReactNode;
  inverse?: boolean;
  small?: boolean;
  className?: string;
};

type ArrowLinkProps = SharedProps & {
  href: string;
  external?: boolean;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  ariaLabel?: string;
};

export function ArrowLink({
  href,
  children,
  inverse = false,
  small = false,
  external = false,
  className = '',
  onClick,
  ariaLabel,
}: ArrowLinkProps) {
  return (
    <a
      href={href}
      className={`crc-btn${inverse ? ' inverse' : ''}${small ? ' small' : ''} ${className}`.trim()}
      onClick={onClick}
      aria-label={ariaLabel}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
    >
      <span className="crc-btn-label">{children}</span>
      <span className="crc-btn-icon" aria-hidden="true">
        <ArrowUpRight />
        <ArrowUpRight />
      </span>
    </a>
  );
}

type ArrowButtonProps = SharedProps & {
  type?: 'button' | 'submit';
  onClick?: MouseEventHandler<HTMLButtonElement>;
  disabled?: boolean;
  ariaLabel?: string;
};

export function ArrowButton({
  children,
  inverse = false,
  small = false,
  className = '',
  type = 'button',
  onClick,
  disabled = false,
  ariaLabel,
}: ArrowButtonProps) {
  return (
    <button
      type={type}
      className={`crc-btn${inverse ? ' inverse' : ''}${small ? ' small' : ''} ${className}`.trim()}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
    >
      <span className="crc-btn-label">{children}</span>
      <span className="crc-btn-icon" aria-hidden="true">
        <ArrowUpRight />
        <ArrowUpRight />
      </span>
    </button>
  );
}
