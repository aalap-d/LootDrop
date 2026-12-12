import {getStorageItem} from "@/entrypoints/hooks/useStorage.ts";
import {clickWhenFound, rememberFreeGame} from "@/entrypoints/utils/freeClaim.ts";
import {detectAndRecordLoginState} from "@/entrypoints/utils/loginState.ts";
import {Platforms} from "@/entrypoints/enums/platforms.ts";

export default defineContentScript({
    matches: ['https://store.onstove.com/*'],
    runAt: 'document_idle',
    async main() {
        void detectAndRecordLoginState(Platforms.Stove);
        // Off until switched on in the popup.
        if (await getStorageItem<boolean>('stoveCheck') === true) {
            clickWhenFound(() => void rememberFreeGame(Platforms.Stove, 'stoveGames'));
        }
    },
});
