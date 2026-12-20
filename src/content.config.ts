/**
 * Vaste velden voor inhoud die zich herhaalt (vergelijkbaar met ACF-veldgroepen).
 * Elk item = één markdownbestand in src/content/<collectie>/.
 * Bestanden die met _ beginnen worden genegeerd (handig voor drafts).
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const diensten = defineCollection({
  loader: glob({ base: './src/content/diensten', pattern: '**/[^_]*.md' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** Korte intro voor de diensten-overzichten en de meta description */
      summary: z.string().max(170),
      /** Zin onder de titel in de paginakop */
      headline: z.string(),
      image: image(),
      imageAlt: z.string(),
      order: z.number().default(0),
      seoTitle: z.string().optional(),
      gallery: z.array(z.object({ src: image(), alt: z.string() })).default([]),
    }),
});

export const collections = { diensten };
