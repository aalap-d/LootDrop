// "Claim now" and scheduled runs for STOVE and Ubisoft. Free games open in
// background tabs, where the store's content script clicks the claim button.
// A tab that reached a click is brought forward so the user can confirm the
// order (the checkout page isn't automated yet); any other tab is closed.
import {getStorageItem, setStorageItem} from "@/entrypoints/hooks/useStorage.ts";
import {Platforms} from "@/entrypoints/enums/platforms.ts";
import {FreeGame} from "@/entrypoints/types/freeGame.ts";
import {browser} from "wxt/browser";

// Current offers come from freetokeep.gg's open API. Each offer links to its
// page there, and that page carries the link to the store.
const FEED_URL = 'https://freetokeep.gg/api/v1/offers?store=';

interface Offer {
    title: string;
    url: string;
    imageUrl?: string;
    endsAt?: string | null;
}

const STORES = [
    {
        toggle: 'stoveCheck', feed: 'stove', platform: Platforms.Stove, key: 'stoveGames',
        link: /href="(https:\/\/store\.onstove\.com\/[\w-]+\/games\/\d+)[^"]*"/,
    },
    {
        toggle: 'ubisoftCheck', feed: 'ubisoft', platform: Platforms.Ubisoft, key: 'ubisoftGames',
        link: /href="(https:\/\/(?:store|www)\.ubisoft\.com\/[^"]+)"/,
    },
];

const clickedTabs = new Set<number>();
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export function markExtraStoreClick(tabId: number | undefined): void {
    if (tabId !== undefined) clickedTabs.add(tabId);
}

async function getText(url: string): Promise<string> {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`${url} answered ${response.status}`);
    return response.text();
}

/** Lists the store's current free games and saves them for the Free Games tab. */
export async function findFreeGames(store: typeof STORES[number]): Promise<string[]> {
    const {items} = JSON.parse(await getText(FEED_URL + store.feed)) as { items: Offer[] };
    const games: FreeGame[] = [];
    for (const offer of items) {
        const link = store.link.exec(await getText(offer.url))?.[1]?.replace(/&amp;/g, '&');
        if (!link) continue;
        games.push({
            platform: store.platform,
            title: offer.title,
            link,
            img: offer.imageUrl ?? '',
            endDate: offer.endsAt ?? undefined,
            seenAt: Date.now(),
        });
    }
    await setStorageItem(store.key, games);
    return games.map((g) => g.link);
}

async function claimInTab(url: string): Promise<void> {
    const tab = await browser.tabs.create({url, active: false});
    for (let i = 0; i < 30 && !clickedTabs.has(tab.id!); i++) {
        await sleep(1000);
        if (!await browser.tabs.get(tab.id!).catch(() => null)) return;
    }
    if (clickedTabs.delete(tab.id!)) {
        await browser.tabs.update(tab.id!, {active: true});
    } else {
        await browser.tabs.remove(tab.id!).catch(() => {});
    }
}

export async function claimExtraStores(): Promise<void> {
    for (const store of STORES) {
        if (await getStorageItem<boolean>(store.toggle) !== true) continue;
        try {
            for (const url of await findFreeGames(store)) await claimInTab(url);
        } catch (e) {
            console.error(`claimExtraStores (${store.feed}) failed:`, e);
        }
    }
}

export {STORES};
