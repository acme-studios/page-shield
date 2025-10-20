export interface Env {
	ASSETS: Fetcher;
}

export default {
	async fetch(request: Request, env: Env): Promise<Response> {
		// Let the ASSETS binding handle the request.
		// This will serve static files from the '/public' directory.
		return env.ASSETS.fetch(request);
	},
};
