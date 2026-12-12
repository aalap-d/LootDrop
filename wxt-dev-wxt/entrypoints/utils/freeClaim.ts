import {getStorageItem, setStorageItem} from "@/entrypoints/hooks/useStorage.ts";
import {Platforms} from "@/entrypoints/enums/platforms.ts";
import {FreeGame} from "@/entrypoints/types/freeGame.ts";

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
export function clickWhenFound(onFound?: () => void, timeoutMs = 20_000): void {
    let observer: MutationObserver | undefined;
    const tryClick = (): boolean => {
        const button = findClaimButton(document);
        if (!button) return false;
        observer?.disconnect();
        onFound?.();
        button.click();
        return true;
    };
    if (tryClick()) return;
    observer = new MutationObserver(() => void tryClick());
    observer.observe(document.body, {childList: true, subtree: true});
    setTimeout(() => observer?.disconnect(), timeoutMs);
}

/** Adds the page being viewed to the store's list in the Free Games tab. */
export async function rememberFreeGame(platform: Platforms, key: string): Promise<void> {
    const meta = (name: string) =>
        document.querySelector<HTMLMetaElement>(`meta[property="og:${name}"]`)?.content ?? '';
    const game: FreeGame = {
        platform,
        title: meta('title') || document.title,
        link: location.href,
        img: meta('image'),
        seenAt: Date.now(),
    };
    const games = await getStorageItem<FreeGame[]>(key) ?? [];
    await setStorageItem(key, [game, ...games.filter((g) => g.link !== game.link)].slice(0, 20));
}
