'use client';

import Script from 'next/script';

export function Analytics({ measurementId = 'G-8FZ2EGNZ5E' }: { measurementId?: string }) {
	if (!measurementId) return null;

	return (
		<>
			<Script src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} strategy="afterInteractive" />
			<Script id="ga4-init" strategy="afterInteractive">
				{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${measurementId}', { anonymize_ip: true });
        `}
			</Script>
		</>
	);
}


