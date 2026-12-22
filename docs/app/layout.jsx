import { Footer, Layout, Navbar } from 'nextra-theme-docs';
import { Head } from 'nextra/components';
import { getPageMap } from 'nextra/page-map';
import 'nextra-theme-docs/style.css';

const description = 'Docs for link-shortener open source self-hosted shortlink manager';

export const metadata = {
	title: {
		default: 'Link Shortener - Docs',
		template: '%s - Docs',
	},
	description,
	openGraph: {
		title: 'Docs - Link Shortener Docs',
		description,
	},
	other: {
		'msapplication-TileColor': '#000000',
	},
};

export const viewport = {
	themeColor: '#000000',
};

const navbar = (
	<Navbar
		logo={<span>Link Shortener</span>}
		projectLink="https://github.com/mackenly/link-shortener"
	/>
);

const footer = (
	<Footer>
		<span>
			© {new Date().getFullYear()}{' '}
			<a href="https://tricitiesmediagroup.com" target="_blank">
				Tricities Media Group LLC x Mackenly Jones
			</a>
			.
		</span>
	</Footer>
);

export default async function RootLayout({ children }) {
	return (
		<html lang="en" dir="ltr" suppressHydrationWarning>
			<Head color={{ hue: 24 }} faviconGlyph="🔗" />
			<body>
				<Layout
					navbar={navbar}
					footer={footer}
					pageMap={await getPageMap()}
					docsRepositoryBase="https://github.com/mackenly/link-shortener/tree/main/docs"
				>
					{children}
				</Layout>
			</body>
		</html>
	);
}
