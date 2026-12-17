// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
    site: 'https://ictgreppi.github.io',
    base: '/tps_terza', // (ricorda lo slash iniziale!)
    markdown: {
        gfm: true,
    },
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
            components: {
                ThemeSelect: './src/components/MenuToggle.astro',
                Footer: './src/components/PageFooter.astro',
            },
            sidebar: [
                {
                    label: "🔢 Teoria e codifica dell'informazione",
                    collapsed: true,
                    items: [
                        { slug: 'lezioni/codifica/00-overview1' },
                        { slug: 'lezioni/codifica/01-lezione11' },
                        { slug: 'lezioni/codifica/02-lezione12' },
                        { slug: 'lezioni/codifica/03-lezione13' },
                        { slug: 'lezioni/codifica/04-lezione14' },
                        { slug: 'lezioni/codifica/05-lezione15' },
                        { slug: 'lezioni/codifica/06-lezione16' },
                        { slug: 'lezioni/codifica/07-lezione17' },
                        { slug: 'lezioni/codifica/08-lezione18' },
                        { slug: 'lezioni/codifica/09-lezione19' },
                        { slug: 'lezioni/codifica/10-lezione110' },
                        { slug: 'lezioni/codifica/11-lezione111' },
                        { slug: 'lezioni/codifica/12-lezione112' },
                        { slug: 'lezioni/codifica/13-ripasso1' },
                        {
                            label: '🧪 Esercitazioni Modulo 1',
                            collapsed: false,
                            items: [{ autogenerate: { directory: 'Lezioni/codifica/lab' } }],
                        },
                    ],
                },
                {
                    label: '🖥️ Caratteristiche generali dei SO',
                    collapsed: true,
                    items: [
                        { slug: 'lezioni/sistemi-operativi/00-overview2' },
                        { slug: 'lezioni/sistemi-operativi/01-lezione21' },
                        { slug: 'lezioni/sistemi-operativi/02-lezione22' },
                        { slug: 'lezioni/sistemi-operativi/03-lezione23' },
                        { slug: 'lezioni/sistemi-operativi/04-lezione24' },
                        { slug: 'lezioni/sistemi-operativi/05-lezione25' },
                        { slug: 'lezioni/sistemi-operativi/06-lezione26' },
                        { slug: 'lezioni/sistemi-operativi/07-lezione27' },
                        { slug: 'lezioni/sistemi-operativi/08-lezione28' },
                        { slug: 'lezioni/sistemi-operativi/09-ripasso2' },
                        {
                            label: '🧪 Esercitazioni Modulo 2',
                            collapsed: false,
                            items: [{ autogenerate: { directory: 'Lezioni/sistemi-operativi/lab' } }],
                        },
                    ],
                },
                {
                    label: '⚙️ Gestione dei Processi',
                    collapsed: true,
                    items: [
                        { slug: 'lezioni/processi/00-overview3' },
                        { slug: 'lezioni/processi/01-lezione31' },
                        { slug: 'lezioni/processi/02-lezione32' },
                        { slug: 'lezioni/processi/03-lezione33' },
                        { slug: 'lezioni/processi/04-lezione34' },
                        { slug: 'lezioni/processi/05-lezione35' },
                        { slug: 'lezioni/processi/06-lezione36' },
                        { slug: 'lezioni/processi/07-lezione37' },
                        { slug: 'lezioni/processi/08-lezione38' },
                        { slug: 'lezioni/processi/09-lezione39' },
                        { slug: 'lezioni/processi/10-ripasso3' },
                        {
                            label: '🧪 Esercitazioni Modulo 3',
                            collapsed: false,
                            items: [{ autogenerate: { directory: 'Lezioni/processi/lab' } }],
                        },
                    ],
                },
                {
                    label: '🧠 Gestione della Memoria',
                    collapsed: true,
                    items: [
                        { slug: 'lezioni/memoria/00-overview4' },
                        { slug: 'lezioni/memoria/01-lezione41' },
                        { slug: 'lezioni/memoria/02-lezione42' },
                        { slug: 'lezioni/memoria/03-lezione43' },
                        { slug: 'lezioni/memoria/04-lezione44' },
                        { slug: 'lezioni/memoria/05-lezione45' },
                        { slug: 'lezioni/memoria/06-lezione46' },
                        { slug: 'lezioni/memoria/07-ripasso4' },
                        {
                            label: '🧪 Esercitazioni Modulo 4',
                            collapsed: false,
                            items: [{ autogenerate: { directory: 'Lezioni/memoria/lab' } }],
                        },
                    ],
                },
                {
                    label: "💾 Gestione dell'Input/Output",
                    collapsed: true,
                    items: [
                        { slug: 'lezioni/io/00-overview5' },
                        { slug: 'lezioni/io/01-lezione51' },
                        { slug: 'lezioni/io/02-lezione52' },
                        { slug: 'lezioni/io/03-lezione53' },
                        { slug: 'lezioni/io/04-lezione54' },
                        { slug: 'lezioni/io/05-ripasso5' },
                        {
                            label: '🧪 Esercitazioni Modulo 5',
                            collapsed: false,
                            items: [{ autogenerate: { directory: 'Lezioni/io/lab' } }],
                        },
                    ],
                },
            ],
        }),
    ],
});
