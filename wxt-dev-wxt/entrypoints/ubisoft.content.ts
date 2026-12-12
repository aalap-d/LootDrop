import {getStorageItem} from "@/entrypoints/hooks/useStorage.ts";
import {clickWhenFound} from "@/entrypoints/utils/freeClaim.ts";

export default defineContentScript({
    matches: ['https://store.ubisoft.com/*'],
    runAt: 'document_idle',
    async main() {
        // Off until switched on in the popup.
        if (await getStorageItem<boolean>('ubisoftCheck') === true) {
            clickWhenFound();
        }
    },
});
