import { SitemapStream, streamToPromise } from 'sitemap';
import { createWriteStream } from 'fs';

const hostname = 'https://www.keytime.sa/';

const urls = [
    { url: '/', changefreq: 'daily', priority: 1 },
    { url: '/blogs', changefreq: 'monthly', priority: 0.8 },
    { url: '/contact-us', changefreq: 'monthly', priority: 0.8 },
    { url: '/who-we-are', changefreq: 'monthly', priority: 0.8 },
    { url: '/our-team', changefreq: 'monthly', priority: 0.8 },
    { url: '/cloud-call-center', changefreq: 'monthly', priority: 0.8 },
    { url: '/service/digital-marketing', changefreq: 'monthly', priority: 0.8 },
    { url: '/service/crm-service', changefreq: 'monthly', priority: 0.8 },
    { url: '/service/call-center-outsourcing', changefreq: 'monthly', priority: 0.8 },
    { url: '/service/video-conferencing', changefreq: 'monthly', priority: 0.8 },
    { url: '/service/voip-solutions', changefreq: 'monthly', priority: 0.8 },
    { url: '/service/Cybersecurity', changefreq: 'monthly', priority: 0.8 },
    { url: '/news', changefreq: 'monthly', priority: 0.8 },
    { url: '/jobs', changefreq: 'monthly', priority: 0.8 },
    { url: '/partners', changefreq: 'monthly', priority: 0.8 },
    { url: '/why-us', changefreq: 'monthly', priority: 0.8 },
    { url: '/faq', changefreq: 'monthly', priority: 0.8 },
    { url: '/faq', changefreq: 'monthly', priority: 0.8 },
    { url: '/faq', changefreq: 'monthly', priority: 0.8 },
    // Add additional pages here
];

const sitemapStream = new SitemapStream({ hostname });

urls.forEach(url => sitemapStream.write(url));
sitemapStream.end();

streamToPromise(sitemapStream).then(data => {
    createWriteStream('./public/sitemap.xml').write(data.toString());
    console.log('Sitemap generated successfully!');
}).catch(err => {
    console.error('Error generating sitemap:', err);
});