import type { StoryDraft } from '@/types/content';

export interface SubmissionService {
  submit(draft: StoryDraft): Promise<{ stored: boolean }>;
}

/** v0.1 没有后端：不上传、不保存。Phase 2 在这里换成真实实现。 */
export const submissionService: SubmissionService = {
  async submit() {
    return { stored: false };
  },
};
