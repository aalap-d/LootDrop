import {getStorageItem} from "@/entrypoints/hooks/useStorage.ts";
import {clickWhenFound, findClaimButton, findStoveFreeBuyButton, rememberFreeGame} from "@/entrypoints/utils/freeClaim.ts";
import {detectAndRecordLoginState, readLoginState} from "@/entrypoints/utils/loginState.ts";
import {Platforms} from "@/entrypoints/enums/platforms.ts";

export default defineContentScript({
    matches: ['https://store.onstove.com/*'],
    runAt: 'document_idle',
    async main() {
        void detectAndRecordLoginState(Platforms.Stove);
        // Off until switched on in the popup.
        if (await getStorageItem<boolean>('stoveCheck') === true) {
            clickWhenFound(
                () => void rememberFreeGame(Platforms.Stove, 'stoveGames'),
                (root) => findStoveFreeBuyButton(root) ?? findClaimButton(root),
                // Signed out, "Buy Now" only leads to the sign-in page.
                () => {
                    const signedIn = readLoginState(Platforms.Stove, document) === true;
                    if (signedIn) void browser.runtime.sendMessage({action: 'extraStoreClicked', target: 'background'});
                    return signedIn;
                },
            );
        }
    },
});
