import type { Handle } from '@sveltejs/kit';
import GoogleSans from '$lib/assets/fonts/GoogleSans/GoogleSans-latin.woff2?url';
import GoogleSansCode from '$lib/assets/fonts/GoogleSansCode/GoogleSansCode.woff2?url';

// only used during the build to replace the variables from app.html
export const handle = (async ({ event, resolve }) => {
  return resolve(event, {
    transformPageChunk: ({ html }) => {
      return html.replace('%app.font%', () => GoogleSans).replace('%app.monofont%', () => GoogleSansCode);
    },
  });
}) satisfies Handle;
