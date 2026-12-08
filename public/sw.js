importScripts("/scram/scramjet.all.js");

const { ScramjetServiceWorker } = $scramjetLoadWorker();
const scramjet = new ScramjetServiceWorker();

const BAD = encodeURIComponent("https://totaljerkface.com/") + "assets-";
const GOOD = encodeURIComponent("https://totaljerkface.com/happy-wheels-js/") + "assets-";

async function handleRequest(event) {
	await scramjet.loadConfig();

	const url = event.request.url;
	if (url.includes(BAD)) {
		return Response.redirect(url.replace(BAD, GOOD), 302);
	}

	if (scramjet.route(event)) {
		return scramjet.fetch(event);
	}
	return fetch(event.request);
}

self.addEventListener("fetch", (event) => {
	event.respondWith(handleRequest(event));
});
