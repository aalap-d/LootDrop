import {afterEach, describe, it, expect, vi} from 'vitest';
import {findFreeGames, STORES} from './extraStores';

describe('findFreeGames', () => {
    afterEach(() => vi.unstubAllGlobals());

    it('follows each offer to its STOVE link', async () => {
        const feed = {items: [{title: "Don't Touch Mine", url: 'https://freetokeep.gg/game/don-t-touch-mine'}]};
        const page = '<a href="https://store.onstove.com/en/games/106141">Claim Game</a>';
        vi.stubGlobal('fetch', vi.fn(async (url: string) =>
            new Response(url.includes('/api/') ? JSON.stringify(feed) : page)));

        expect(await findFreeGames(STORES[0])).toEqual(['https://store.onstove.com/en/games/106141']);
    });
});
