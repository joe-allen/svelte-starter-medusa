import Medusa from '@medusajs/js-sdk';
import { PUBLIC_MEDUSA_BACKEND_URL, PUBLIC_MEDUSA_PUBLISHABLE_KEY } from '$env/static/public';

let MEDUSA_BACKEND_URL = 'http://localhost:9000';

if (PUBLIC_MEDUSA_BACKEND_URL) {
	MEDUSA_BACKEND_URL = PUBLIC_MEDUSA_BACKEND_URL;
}

export const sdk = new Medusa({
	baseUrl: MEDUSA_BACKEND_URL,
	debug: process.env.NODE_ENV === 'development',
	publishableKey: PUBLIC_MEDUSA_PUBLISHABLE_KEY
});
