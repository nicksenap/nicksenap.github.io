// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import { readFileSync } from 'fs';

const terminalDark = JSON.parse(readFileSync('./src/styles/shiki-terminal-dark.json', 'utf-8'));
const terminalLight = JSON.parse(readFileSync('./src/styles/shiki-terminal-light.json', 'utf-8'));

// https://astro.build/config
export default defineConfig({
	site: 'https://nicksenap.github.io',
	// Astro 7 defaults to 'jsx', which drops the newline-space before inline tags ("about<a>").
	compressHTML: true,
	integrations: [mdx(), sitemap()],
	// Four posts were merged into /thoughts/fragments; keep their old addresses working.
	redirects: {
		// the harness page was removed; send its old address to the home page
		'/harness': '/',
		'/thoughts/a-wall-of-ai-slop': '/thoughts/fragments',
		'/thoughts/three-years-of-muxxing': '/thoughts/fragments',
		'/thoughts/one-model-name': '/thoughts/fragments',
		'/thoughts/chinese-eink-reader': '/thoughts/fragments',
	},
	markdown: {
		shikiConfig: {
			themes: {
				light: terminalLight,
				dark: terminalDark,
			},
		},
	},
});
