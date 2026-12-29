import SloganEyebrow from '../components/common/SloganEyebrow';
import { Link } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';
export default function NotFound() { const { t } = useLanguage(); return <section className="page-head"><SloganEyebrow /><h1>404</h1><p>{t('common.notFound')}</p><Link className="btn btn-silver" to="/">{t('common.backHome')}</Link></section>; }
