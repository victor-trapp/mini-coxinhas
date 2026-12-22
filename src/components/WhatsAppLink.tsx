import type { ComponentPropsWithoutRef } from 'react';
import { whatsAppHref } from '../content';

/** Opens the WhatsApp chat with the pre-filled order message in a new tab. */
export function WhatsAppLink(props: Omit<ComponentPropsWithoutRef<'a'>, 'href' | 'target' | 'rel'>) {
  return <a href={whatsAppHref} target="_blank" rel="noreferrer" {...props} />;
}
