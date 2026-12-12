import Checkbox from "@/entrypoints/components/Checkbox.tsx";
import {useStorage} from "@/entrypoints/hooks/useStorage.ts";

function ExtraStoreSettings() {
    const [stove, setStove] = useStorage<boolean>("stoveCheck", false);
    const [ubisoft, setUbisoft] = useStorage<boolean>("ubisoftCheck", false);

    return (
        <div className="platform-group">
            <Checkbox name="STOVE" checked={stove} onChange={e => setStove(e.target.checked)}/>
            <Checkbox name="Ubisoft" checked={ubisoft} onChange={e => setUbisoft(e.target.checked)}/>
        </div>
    );
}

export default ExtraStoreSettings;
