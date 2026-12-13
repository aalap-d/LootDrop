import {getStorageItem} from "@/entrypoints/hooks/useStorage.ts";
import {clickWhenFound, rememberFreeGame} from "@/entrypoints/utils/freeClaim.ts";
import {detectAndRecordLoginState} from "@/entrypoints/utils/loginState.ts";
import {Platforms} from "@/entrypoints/enums/platforms.ts";

export default defineContentScript({
    matches: ['https://store.ubisoft.com/*', 'https://www.ubisoft.com/*'],
    runAt: 'document_idle',
    async main() {
        void detectAndRecordLoginState(Platforms.Ubisoft);
        // Off until switched on in the popup.
        if (await getStorageItem<boolean>('ubisoftCheck') === true) {
            clickWhenFound(
                () => void rememberFreeGame(Platforms.Ubisoft, 'ubisoftGames'),
                undefined,
                () => {
                    void browser.runtime.sendMessage({action: 'extraStoreClicked', target: 'background'});
                    return true;
                },
            );
        }
    },
});
