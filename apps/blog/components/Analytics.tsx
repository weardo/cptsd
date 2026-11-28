'use client';

import { useEffect, useState } from 'react';
import Script from 'next/script';

const BOT_UA_REGEX =
	/bot|crawler|spider|slurp|headlesschrome|playwright|puppeteer|phantomjs|selenium|uptime-kuma|uptimerobot|pingdom|statuscake|betterstack|site24x7|checkly|datadog|newrelic|ahrefs|semrush|mj12bot|dotbot|bytespider|petalbot|applebot|facebookexternalhit|twitterbot|linkedinbot|whatsapp|slackbot|discordbot|telegrambot|curl|wget|python-requests|go-http-client|axios|node-fetch|undici|lighthouse|pagespeed|gtmetrix|bingpreview/i;

export function Analytics({ measurementId = 'G-8FZ2EGNZ5E' }: { measurementId?: string }) {
	const [enabled, setEnabled] = useState(false);

	useEffect(() => {
		if (!measurementId || typeof navigator === 'undefined') return;
		if (navigator.webdriver || BOT_UA_REGEX.test(navigator.userAgent || '')) return;
		setEnabled(true);
	}, [measurementId]);

	if (!measurementId || !enabled) return null;

	return (
		<>
			<Script src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} strategy="afterInteractive" />
			<Script id="ga4-init" strategy="afterInteractive">
				{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${measurementId}', { anonymize_ip: true });
        `}
			</Script>
		</>
	);
}


