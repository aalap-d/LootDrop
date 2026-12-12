import Checkbox from "@/entrypoints/components/Checkbox.tsx";
import LoginStatus from "@/entrypoints/components/LoginStatus.tsx";
import {useStorage, useStorageValue} from "@/entrypoints/hooks/useStorage.ts";
import {LOGIN_STATE_KEYS, LoginState} from "@/entrypoints/utils/loginState.ts";
import {Platforms} from "@/entrypoints/enums/platforms.ts";

function ExtraStoreSettings() {
    const [stove, setStove] = useStorage<boolean>("stoveCheck", false);
    const [ubisoft, setUbisoft] = useStorage<boolean>("ubisoftCheck", false);
    const stoveLoggedIn = useStorageValue<LoginState>(LOGIN_STATE_KEYS[Platforms.Stove]);
    const ubisoftLoggedIn = useStorageValue<LoginState>(LOGIN_STATE_KEYS[Platforms.Ubisoft]);

        return (
        <>
            <div className="platform-group">
                <Checkbox name="STOVE" checked={stove} onChange={e => setStove(e.target.checked)}
                          trailing={stove && <LoginStatus state={stoveLoggedIn} loginUrl="https://store.onstove.com/en" platform={Platforms.Stove}/>}/>
            </div>
            <div className="platform-group">
                <Checkbox name="Ubisoft" checked={ubisoft} onChange={e => setUbisoft(e.target.checked)}
                          trailing={ubisoft && <LoginStatus state={ubisoftLoggedIn} loginUrl="https://store.ubisoft.com" platform={Platforms.Ubisoft}/>}/>
            </div>
        </>
    );
}

export default ExtraStoreSettings;
