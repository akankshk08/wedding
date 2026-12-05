// Builds a URL relative to the site root that works on any host and in sub-folders.
export const assetUrl = (path) => `${import.meta.env.BASE_URL}${String(path).replace(/^\/+/, '')}`;
