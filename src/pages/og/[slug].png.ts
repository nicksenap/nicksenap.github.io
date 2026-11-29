/**
 * Link preview image for a post, drawn at build time: one 1200x630 PNG per post at /og/<post>.png.
 * The site name in the pixel mono on top, the post title in the serif in the middle, like the post
 * page itself. Satori lays the text out as SVG and sharp turns that into a PNG.
 */
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import satori from 'satori';
import sharp from 'sharp';
import { SITE_TITLE } from '../../consts';

const WIDTH = 1200;
const HEIGHT = 630;

const fontDir = join(process.cwd(), 'src/assets/og');
const fonts = Promise.all([
	readFile(join(fontDir, 'DepartureMono-Regular.otf')),
	readFile(join(fontDir, 'Newsreader-Regular.woff')),
]);

export const getStaticPaths: GetStaticPaths = async () => {
	const posts = await getCollection('blog');
	return posts.map((post) => ({ params: { slug: post.id }, props: { title: post.data.title } }));
};

// A long title gets smaller type so it stays within three lines.
const titleSize = (title: string) => (title.length <= 18 ? 112 : title.length <= 34 ? 92 : 76);

export const GET: APIRoute = async ({ props }) => {
	const title = props.title as string;
	const [mono, serif] = await fonts;
	const svg = await satori(
		{
			type: 'div',
			props: {
				style: {
					width: '100%',
					height: '100%',
					display: 'flex',
					flexDirection: 'column',
					alignItems: 'center',
					background: '#161616',
					color: '#ffffff',
				},
				children: [
					{
						type: 'div',
						props: {
							// Departure Mono is a pixel font: 33px is three times its 11px grid, so it stays sharp.
							style: { fontFamily: 'Departure Mono', fontSize: 33, marginTop: 72, letterSpacing: 2 },
							children: SITE_TITLE,
						},
					},
					{
						type: 'div',
						props: {
							style: {
								flex: 1,
								display: 'flex',
								alignItems: 'center',
								justifyContent: 'center',
								textAlign: 'center',
								maxWidth: 1040,
								paddingBottom: 72,
								fontFamily: 'Newsreader',
								fontSize: titleSize(title),
								lineHeight: 1.12,
								color: '#f0f0f0',
							},
							children: title,
						},
					},
				],
			},
		},
		{
			width: WIDTH,
			height: HEIGHT,
			fonts: [
				{ name: 'Departure Mono', data: mono, weight: 400, style: 'normal' },
				{ name: 'Newsreader', data: serif, weight: 400, style: 'normal' },
			],
		},
	);
	const png = await sharp(Buffer.from(svg)).png().toBuffer();
	return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
