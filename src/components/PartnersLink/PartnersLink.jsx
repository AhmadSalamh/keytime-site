import { Link } from 'react-router-dom';
import { useTranslation } from "react-i18next";


const PartnersLink = () => {
    const { t } = useTranslation("home")

    return (
        <Link to='/partners'>
            {t("partners")}
        </Link>
    )
}
export default PartnersLink