// Dev-only fixtures for /dev/break-ui/<state>. Never imported by production pages.
// "demo" mirrors the real site data; the rest are realistic worst cases.
import type { ImageMetadata } from 'astro';
import browserTabs from '../assets/projects/screenshot-browser-tabs.png';
import pizzaHome from '../assets/projects/pizzabebbo-home.png';
import runSheet from '../assets/projects/pizzabebbo/run-sheet.png';
import { CERTIFICATIONS, SERVICES } from '../consts';
import type { WorkItem } from '../components/WorkList.astro';

export interface ProjectFixture {
	title: string;
	description: string;
	url?: string;
	href?: string;
	tags: string[];
	screenshot?: ImageMetadata;
}

export interface Fixture {
	projects: ProjectFixture[];
	services: { title: string; description: string }[];
	certs: { name: string; url: string }[];
	work: WorkItem[];
	skills: string[];
}

const demoProjects: ProjectFixture[] = [
	{
		title: 'Magento 2 Browser Tab Messages',
		description:
			'Open-source Magento 2 module that re-engages customers who tab away. Swaps the browser tab title to a custom message (e.g. "We miss you!") after a configurable timeout, then restores it on return.',
		url: 'https://github.com/ryanhissey/browser-tabs',
		tags: ['Magento', 'PHP'],
		screenshot: browserTabs,
	},
	{
		title: 'Pizza Bebbo',
		description:
			'Online ordering for a Northumberland pizza trailer, built with Laravel, Livewire and Filament. Customers book ten-minute collection slots against a fixed pizza capacity.',
		url: 'https://pizzabebbo.co.uk',
		href: '/projects/pizzabebbo/',
		tags: ['Laravel', 'Livewire', 'Filament', 'Tailwind'],
		screenshot: pizzaHome,
	},
];

const demoWork: WorkItem[] = [
	{ title: 'Magento Developer', company: 'Hyvä', dates: 'Jul 2023 - Present' },
	{ title: 'Magento Developer', company: 'Vitl', dates: 'Mar 2023 - Jul 2023' },
	{ title: 'Ecommerce Developer', company: 'Etika Finance UK', dates: 'Oct 2022 - Mar 2023' },
];

const demo: Fixture = {
	projects: demoProjects,
	services: SERVICES.slice(0, 3),
	certs: CERTIFICATIONS,
	work: demoWork,
	skills: ['PHP', 'Magento 2', 'Laravel', 'SQL', 'JavaScript', 'AlpineJS'],
};

const longDescription =
	'Drop-in Hyvä Checkout compatibility layer for the Klarna, Clearpay and PayPal Pay in 3 payment methods, replacing the Luma KnockoutJS renderers with Magewire components and Alpine.js. Handles redirect and inline widget flows, failed-authorisation recovery, multi-currency stores, partial invoicing and refunds via the admin, and logs every gateway round-trip to a dedicated table for support. '.repeat(
		4,
	);

const worst: Fixture = {
	projects: [
		// Long title + no screenshot + 12 tags + long hostname
		{
			title: 'Hyvä Checkout Compatibility for Klarna, Clearpay and PayPal Pay in 3 (Adobe Commerce 2.4.7-p3)',
			description: longDescription,
			url: 'https://checkout-integrations.staging.northwind-industries-holdings.example.com/docs',
			tags: [
				'Magento',
				'Hyvä',
				'Hyvä Checkout',
				'Magewire',
				'Alpine.js',
				'Tailwind',
				'PHP 8.3',
				'Payments',
				'Klarna',
				'Clearpay',
				'PayPal',
				'open-source',
			],
		},
		// Unbreakable Composer package name as title, one very long tag
		{
			title: 'ryanhissey/magento2-module-hyva-compat-checkout-payment-adapter-fallback',
			description: 'Composer package.',
			url: 'https://github.com/ryanhissey/magento2-module-hyva-compat-checkout-payment-adapter-fallback',
			tags: ['magento2-module-hyva-compat-checkout-payment-adapter'],
			screenshot: runSheet,
		},
		// Minimal: one-letter title, empty description, no url/href/tags
		{ title: 'X', description: '', tags: [] },
		// Escaping + internal case study + tall-ish screenshot
		{
			title: '<b>Bold</b> &amp; "quoted" **markdown**',
			description: 'Line one\nLine two',
			href: '/projects/pizzabebbo/',
			tags: ['Laravel'],
			screenshot: pizzaHome,
		},
	],
	services: [
		{
			title: 'Adobe Commerce Cloud to Magento Open Source re-platforming and data migration',
			description: longDescription.slice(0, 600),
		},
		{ title: 'Bugs', description: '' },
		{
			title: 'Hyvä-Checkout-Magewire-compatibility-refactoring',
			description: 'Short.',
		},
	],
	certs: [
		...CERTIFICATIONS,
		{
			name: 'Adobe Certified Professional - Adobe Commerce Developer with Cloud Add-on (2024)',
			url: 'https://certification.adobe.com/credential/verify/00000000-0000-0000-0000-000000000000',
		},
	],
	work: [
		{
			title: 'Senior Backend Engineer, Payments & Checkout Integrations Platform',
			company: 'Etika Finance UK Limited (trading as Etika Pay)',
			dates: 'Jul 2023 - Present',
		},
		{ title: 'Dev', company: 'J', dates: 'Mar 2023 - Jul 2023' },
		{
			title: 'Ecommerce Developer',
			company: 'northwind-industries-holdings.example.com',
			dates: 'Sept 2022 - Mar 2023',
		},
	],
	skills: [
		'PHP',
		'Adobe Commerce (Magento 2) Cloud & On-Premise',
		'Magento2-HyvaCheckout-Magewire',
		'JS',
		'SQL',
	],
};

const empty: Fixture = { projects: [], services: [], certs: [], work: [], skills: [] };

const one: Fixture = {
	projects: [demoProjects[0]],
	services: [SERVICES[0]],
	certs: [CERTIFICATIONS[0]],
	work: [demoWork[0]],
	skills: ['PHP'],
};

const many: Fixture = {
	projects: Array.from({ length: 60 }, (_, i) => ({ ...demoProjects[i % 2], title: `${demoProjects[i % 2].title} #${i + 1}` })),
	services: Array.from({ length: 24 }, (_, i) => SERVICES[i % SERVICES.length]),
	certs: Array.from({ length: 12 }, (_, i) => CERTIFICATIONS[i % CERTIFICATIONS.length]),
	work: Array.from({ length: 25 }, (_, i) => demoWork[i % demoWork.length]),
	skills: Array.from({ length: 40 }, (_, i) => `Skill ${i + 1}`),
};

export const FIXTURES = { demo, worst, empty, one, many } as const;
export type FixtureState = keyof typeof FIXTURES;
export const STATE_LABELS: Record<FixtureState, string> = {
	demo: 'Demo data',
	worst: 'Worst case',
	empty: 'Empty',
	one: 'One',
	many: 'Many',
};
