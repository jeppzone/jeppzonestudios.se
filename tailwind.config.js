/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{html,js,svelte,ts}'],
	theme: {
		extend: {
			colors: {
				ground: '#F3F4F0',
				ink: '#16181B',
				'ink-soft': '#4A4F55',
				rule: '#D9DBD4',
				// Line colours: each section owns one
				'line-red': '#D91F16',
				'line-green': '#007A4D',
				'line-blue': '#0A5FCC',
				'line-purple': '#73378F',
				'line-yellow': '#FFC20E'
			},
			fontFamily: {
				sans: ['Overpass', 'system-ui', 'sans-serif'],
				mono: ['"Overpass Mono"', 'ui-monospace', 'monospace']
			}
		}
	},
	plugins: []
};
