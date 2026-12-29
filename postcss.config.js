import postcss from 'postcss-import';
import cssnano from 'cssnano';
import defaultPreset from 'cssnano/presets/default';
import autoprefixer from 'autoprefixer';
import { dirname } from 'path';

const __filename = new URL(import.meta.url).pathname;
const __dirname = dirname(__filename);

export default {
	plugins: [
		postcss({ path: __dirname + '/scss' }),
		autoprefixer(),
		cssnano({
			preset: defaultPreset,
			options: {
				discardComments: { removeAll: true },
				normalizeString: { preferredQuote: 'single' },
			},
		}),
	],
};
