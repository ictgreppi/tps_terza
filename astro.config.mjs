// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
    site: 'https://ictgreppi.github.io',
    base: '/tps_terza', // (ricorda lo slash iniziale!)
    integrations: [
        starlight({
            title: 'Appunti di TPS per la Terza',
            head: [
                {
                    tag: 'link',
                    attrs: { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
                },
                {
                    tag: 'link',
                    attrs: { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: true },
                },
                {
                    tag: 'link',
                    attrs: {
                        rel: 'stylesheet',
                        href: 'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400;1,700&family=JetBrains+Mono:wght@400;600&display=swap',
                    },
                },
            ],
            tableOfContents: {
                minHeadingLevel: 2,
                maxHeadingLevel: 4,
            },
            logo: {
                src: './src/assets/greppi_net.png',
            },
            customCss: [
                './src/styles/custom.css',
            ],
            // 2. Inietta i componenti personalizzati
            components: {
                ThemeSelect: './src/components/MenuToggle.astro',
                Footer: './src/components/PageFooter.astro',
            },   

            sidebar: [
                {
                    label: "🔢 Teoria e codifica dell'informazione",
                    collapsed: true,
                    items: [
                        { autogenerate: { directory: 'Lezioni/codifica' } },
                    ],
                },
                {
                    label: "🖥️ Caratteristiche generali dei SO",
                    collapsed: true,
                    items: [
                        { autogenerate: { directory: 'Lezioni/sistemi-operativi' } },
                    ],
                },
                {
                    label: '⚙️ Gestione dei Processi',
                    collapsed: true,
                    items: [
                        { autogenerate: { directory: 'Lezioni/processi' } },
                    ],
                },
                {
                    label: '🧠 Gestione della Memoria',
                    collapsed: true,
                    items: [
                        { autogenerate: { directory: 'Lezioni/memoria' } },
                    ],
                },
                {
                    label: "💾 Gestione dell'Input/Output",
                    collapsed: true,
                    items: [
                        { autogenerate: { directory: 'Lezioni/io' } },
                    ],
                },
                {
                    label: '🤖 Educazione Civica',
                    collapsed: true,
                    items: [
                        // { label: 'Confini reali e confini virtuali', link: '/civica/' }
                    ],
                },
                {
                    label: '🧪 Laboratorio & Esercizi',
                    collapsed: true,
                    items: [
                        { autogenerate: { directory: 'Lezioni/laboratorio' } },
                    ],
                },
            ],
        }),
    ],
});