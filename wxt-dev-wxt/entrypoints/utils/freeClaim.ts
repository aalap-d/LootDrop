// First version for STOVE and Ubisoft. The button labels have NOT been checked
// against a live giveaway: adjust CLAIM_LABELS after testing on the real pages.
// Only labels that explicitly say "free" are listed, so a paid Buy button is
// never clicked. Any checkout or confirm step is left to the user.
export const CLAIM_LABELS = [
    'get for free',
    'get it for free',
    'claim for free',
    'claim free game',
    'add to library for free',
    '무료로 받기',
];

export function isClaimLabel(text: string): boolean {
    return CLAIM_LABELS.includes(text.replace(/\s+/g, ' ').trim().toLowerCase());
}

export function findClaimButton(root: ParentNode): HTMLElement | null {
    const buttons = Array.from(root.querySelectorAll<HTMLElement>('button, a, [role="button"]'));
    return buttons.find((button) =>
        isClaimLabel(button.textContent ?? '')
        && !button.hasAttribute('disabled')
        && button.getAttribute('aria-disabled') !== 'true') ?? null;
}

/** Waits up to timeoutMs for a claim button, then clicks it once. */
export function clickWhenFound(timeoutMs = 20_000): void {
    let observer: MutationObserver | undefined;
    const tryClick = (): boolean => {
        const button = findClaimButton(document);
        if (!button) return false;
        observer?.disconnect();
        button.click();
        return true;
    };
    if (tryClick()) return;
    observer = new MutationObserver(() => void tryClick());
    observer.observe(document.body, {childList: true, subtree: true});
    setTimeout(() => observer?.disconnect(), timeoutMs);
}
