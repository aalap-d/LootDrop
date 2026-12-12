import {
    shouldShowReviewPrompt,
    getReviewUrl,
    type ReviewEnv,
} from "@/entrypoints/utils/reviewPrompt.ts";
import {shouldShowWhatsNew} from "@/entrypoints/utils/whatsNew.ts";

export type PromptChoice = 'welcome' | 'whatsNew' | 'review' | null;

export interface PromptState {
    claimedCount: number;
    reviewAnswer: unknown;
    whatsNewSeen: unknown;
    welcomePending: unknown;
    env: ReviewEnv;
}

/**
 * Which card, if any, the popup shows. One answer, so no two cards can ever
 * show together. The welcome card of a fresh install comes before all: it
 * stays until answered or the first claim ran. A release's "What's new"
 * comes next: it is shown once, and the review ask waits for the next popup.
 */
export function choosePrompt(state: PromptState): PromptChoice {
    const {claimedCount, reviewAnswer, whatsNewSeen, welcomePending, env} = state;
    if (welcomePending === true) return 'welcome';
    if (shouldShowWhatsNew(whatsNewSeen)) return 'whatsNew';
    if (shouldShowReviewPrompt(claimedCount, reviewAnswer, env)) return 'review';
    return null;
}
