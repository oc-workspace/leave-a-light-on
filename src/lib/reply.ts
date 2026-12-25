import type { LinkRef, ReplyLibrary, Situation, SupportPreference } from '@/types/content';

export interface ComposedReply {
  paragraphs: string[];
  link?: LinkRef;
}

/** 按处境和支持偏好拼出回信。“只听”模式不会出现任何建议或链接。 */
export function composeReply(
  library: ReplyLibrary,
  situations: Situation[],
  preference: SupportPreference,
): ComposedReply {
  const primary = situations[0] ?? 'none';
  const openings = situations.length
    ? situations.slice(0, 2).map((situation) => library.openings[situation])
    : [library.openings.none];

  if (preference === 'listen-only') {
    return { paragraphs: [...openings, library.listenOnly] };
  }
  const body = (preference === 'peer-experience' ? library.peerExperience : library.nextSteps)[primary];
  return { paragraphs: [...openings, body.text, library.closing], link: body.link };
}
