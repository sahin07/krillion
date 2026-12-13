import { redirect } from 'next/navigation';

/** Legacy path — next.config also 308s here. */
export default function TooCleverGuideRedirectPage() {
  redirect('/what-is-too-clever-in-krillion');
}
