// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';

const addLazyLoading = () => {
  return {
    name: 'add-lazy-loading',
    visitor: {
      img(node) {
        if (!node.properties) return;
        node.properties.loading = 'lazy';
        node.properties.decoding = 'async';
        node.properties.width = node.properties.width ?? 1200;
        node.properties.height = node.properties.height ?? 675;
        node.properties.class = 'blog-inline-img';
      },
    },
  };
};

const redirects = {
  '/diensten': '/#alle-diensten',
  '/diensten/': '/#alle-diensten',
  '/over-mij': '/over-ons',
  '/over-mij/': '/over-ons',
  '/ontstaan-van-het-idee-voor-de-rijschool': '/over-ons',
  '/ontstaan-van-het-idee-voor-de-rijschool/': '/over-ons',
  '/toekomst': '/over-ons',
  '/toekomst/': '/over-ons',
  '/schakel-rijlessen': '/diensten/autorijles-schakelauto',
  '/schakel-rijlessen/': '/diensten/autorijles-schakelauto',
  '/praktijkexamen': '/diensten/cbr-praktijkexamen',
  '/praktijkexamen/': '/diensten/cbr-praktijkexamen',
  '/theoriecursus': '/blog',
  '/theoriecursus/': '/blog',
};

export default defineConfig({
  site: 'https://rijschooleeniedertelt.nl',
  output: 'static',
  redirects,
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
  },
  markdown: {
    rehypePlugins: [addLazyLoading],
  },
});
