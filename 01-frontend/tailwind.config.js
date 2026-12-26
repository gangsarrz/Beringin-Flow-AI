const colors = require('tailwindcss/colors');

const hsl = (token) => `hsl(var(--${token}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
    theme: {
        extend: {
            fontFamily: {
                sans: ['var(--font-public-sans)', 'Public Sans', 'Roboto', 'sans-serif'],
                mono: ['var(--font-jetbrains-mono)', 'JetBrains Mono', 'monospace'],
            },
            colors: {
                border: hsl('border'),
                input: hsl('input'),
                ring: hsl('ring'),
                background: hsl('background'),
                foreground: hsl('foreground'),
                primary: {
                    DEFAULT: '#C2410C',
                    foreground: '#FFFFFF',
                    hover: '#9A3412',
                    active: '#7C2D12',
                },
                secondary: {
                    DEFAULT: hsl('secondary'),
                    foreground: hsl('secondary-foreground'),
                },
                destructive: {
                    DEFAULT: '#B91C1C',
                    foreground: '#FFFFFF',
                    hover: '#991B1B',
                    active: '#7F1D1D',
                },
                muted: {
                    DEFAULT: hsl('muted'),
                    foreground: hsl('muted-foreground'),
                },
                accent: {
                    DEFAULT: hsl('accent'),
                    foreground: hsl('accent-foreground'),
                },
                card: {
                    DEFAULT: hsl('card'),
                    foreground: hsl('card-foreground'),
                },
                popover: {
                    DEFAULT: hsl('popover'),
                    foreground: hsl('popover-foreground'),
                },
                brand: {
                    DEFAULT: '#FC8019',
                    hover: '#E66D0B',
                    soft: '#FFF2E8',
                    foreground: '#171826',
                    text: '#A84400',
                },
                success: {
                    DEFAULT: '#077D1F',
                    hover: '#066519',
                    active: '#055215',
                    soft: '#E9F7EC',
                    foreground: '#FFFFFF',
                    text: '#087A20',
                    border: '#B8E3C0',
                },
                raisin: '#171826',
                spanish: '#9F9F9E',
                'spanish-strong': '#71716F',
                cultured: '#F5F5F5',
                paper: '#D9D9D7',
                amber: {
                    ...colors.amber,
                    50: '#FFF2E8',
                    100: '#FBE2D0',
                    200: '#EFCDB4',
                    300: '#E3AE84',
                    400: '#D98C52',
                    500: '#FC8019',
                    600: '#A84400',
                    700: '#843600',
                    800: '#682C00',
                    900: '#4D2100',
                },
                emerald: {
                    ...colors.emerald,
                    50: '#E9F7EC',
                    100: '#D7F0DD',
                    200: '#B8E3C0',
                    300: '#8ECD9C',
                    400: '#4CB863',
                    500: '#09AA29',
                    600: '#087A20',
                    700: '#08661C',
                    800: '#075419',
                    900: '#064315',
                },
                rose: {
                    ...colors.rose,
                    50: '#FEF0EF',
                    100: '#FBE2E0',
                    200: '#F2C2BF',
                    300: '#E8A09B',
                    400: '#D77670',
                    500: '#C94C48',
                    600: '#C62828',
                    700: '#A61F24',
                    800: '#861C22',
                    900: '#69171C',
                },
            },
            borderRadius: {
                xs: '0.125rem',
                sm: 'var(--radius-sm)',
                md: 'var(--radius-md)',
                lg: 'var(--radius-lg)',
            },
            boxShadow: {
                '2xs': '0 1px 2px 0 rgb(0 0 0 / 0.05)',
            },
            backdropBlur: {
                xs: '2px',
            },
            spacing: {
                '0.2': '0.05rem',
            },
        },
    },
    plugins: [],
};
