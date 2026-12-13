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

// STOVE shows a 100%-off game with an ordinary "Buy Now" button. It counts only
// if the price box holding that button reads 100% and zero.
export function findStoveFreeBuyButton(root: ParentNode): HTMLElement | null {
    const button = Array.from(root.querySelectorAll<HTMLElement>('button, a, [role="button"]'))
        .find((el) => (el.textContent ?? '').trim().toLowerCase() === 'buy now'
            && !el.hasAttribute('disabled'));
    // The nearest ancestor with a price is this game's price box. Going no
    // further keeps other games' prices on the page out of the check.
    for (let box = button?.parentElement; box; box = box.parentElement) {
        const text = box.textContent ?? '';
        if (/[$₩€£¥₹]\s*\d/.test(text)) {
            return /100\s*%\s*[$₩€£¥₹]\s*0(\.00)?(?![\d.,])/.test(text) ? button! : null;
        }
    }
    return null;
}

/**
 * Watches the page, including in-site navigation, and acts once per URL.
 * onFound runs when a button is found; canClick can hold back the click.
 */
export function clickWhenFound(
    onFound?: () => void,
    find: (root: ParentNode) => HTMLElement | null = findClaimButton,
    canClick: () => boolean = () => true,
): void {
    const found = new Set<string>();
    const clicked = new Set<string>();
    const tryClick = () => {
        const url = location.href;
        if (clicked.has(url)) return;
        const button = find(document);
        if (!button) return;
        if (!found.has(url)) {
            found.add(url);
            onFound?.();
        }
        if (!canClick()) return;
        clicked.add(url);
        button.click();
    };
    tryClick();
    new MutationObserver(tryClick).observe(document.body, {childList: true, subtree: true, attributes: true});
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
    // Details already listed from the feed (title, end date) are kept.
    const listed = games.find((g) => g.link === game.link);
    await setStorageItem(key, [{...game, ...listed, seenAt: game.seenAt},
        ...games.filter((g) => g.link !== game.link)].slice(0, 20));
}
