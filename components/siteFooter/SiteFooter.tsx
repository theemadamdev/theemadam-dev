'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import MyFooter from '@/components/myFooter/MyFooter'
import MyLinks from '@/components/myLinks/MyLinks'

function SiteFooter() {
    const isHomePage = usePathname() === '/';

    // Bootstrap's JS needs the browser, so it can't be loaded from the server-rendered layout
    useEffect(() => {
        import('bootstrap/dist/js/bootstrap.bundle.min.js');
    }, []);

    return isHomePage ? <MyLinks /> : <MyFooter />;
}

export default SiteFooter;
