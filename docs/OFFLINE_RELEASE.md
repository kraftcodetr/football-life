# Offline release checklist

The service worker caches the release's local HTML/CSS/modules and pinned Three.js URL. Initial install requires a secure origin, connectivity and a successful CDN fetch. It does not precache career data; existing local storage remains the save store. Browser eviction can remove both.

For every future release that changes game assets, change the CACHE name in sw.js and its corresponding readiness check in career-ui.mjs, update the asset list, and commit the worker with the release. Otherwise the previous cache-first version may persist. Let old tabs close before activating a waiting worker. Verify Settings > Offline, then disable network and reload, open both 3D modes and complete a match. Test Android Chrome and iOS Safari separately. Actual device offline and sound behavior have not yet been verified.
