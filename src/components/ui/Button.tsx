import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react';
import { buttonStyles, type ButtonSize, type ButtonVariant } from './buttonStyles';

interface StyleProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

type ButtonProps = StyleProps & ButtonHTMLAttributes<HTMLButtonElement>;
type ButtonLinkProps = StyleProps & AnchorHTMLAttributes<HTMLAnchorElement>;

export function Button({ variant, size, className, type = 'button', ...rest }: ButtonProps) {
  return <button type={type} className={buttonStyles(variant, size, className)} {...rest} />;
}

export function ButtonLink({ variant, size, className, ...rest }: ButtonLinkProps) {
  return <a className={buttonStyles(variant, size, className)} {...rest} />;
}
