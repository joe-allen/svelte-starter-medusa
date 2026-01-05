import { query } from '$app/server';
import { sdk } from '$lib/config';

export const getProducts = query(async () => {
	return sdk.store.product.list().then(({ products }) => {
		return products;
	});
});
