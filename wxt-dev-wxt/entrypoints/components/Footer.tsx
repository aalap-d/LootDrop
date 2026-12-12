import {t} from "@/entrypoints/utils/i18n.ts";
import {openProblemReport} from "@/entrypoints/utils/problemReport.ts";

function Footer() {
    return (
        <footer className="app-footer">
            <a href="https://github.com/aalap-d/LootDrop" target="_blank" rel="noopener noreferrer">GitHub</a>
            <button type="button" className="link-button" onClick={() => void openProblemReport()}>
                {t("reportProblemFooter")}
            </button>
            <a href="https://github.com/aalap-d" target="_blank" rel="noopener noreferrer">{t("footerContact")}</a>
            <a href="https://github.com/sponsors/aalap-d" target="_blank" rel="noopener noreferrer">{t("footerDonate")}</a>
        <p className="made-by">Made by <a href="https://github.com/aalap-d" target="_blank" rel="noopener noreferrer">@aalap-d</a></p>
        </footer>
    );
}

export default Footer;
