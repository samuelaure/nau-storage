import type { StorageConfig, UploadSource, UploadOptions, PresignedUpload, StorageObject, ListResult, ListOptions } from './types';
export declare class NauStorage {
    private readonly s3;
    private readonly bucket;
    private readonly publicUrl;
    /** Normalised prefix with trailing slash, or empty string. */
    private readonly envPrefix;
    constructor(config: StorageConfig);
    /** Prepends the env prefix to a logical key. */
    private pk;
    /**
     * Server-side upload. Use for internal jobs (workers, renderers, scrapers)
     * where the server is the data source. For browser/mobile uploads, use
     * presignUpload() so the client bears the bandwidth.
     */
    upload(key: string, body: UploadSource, options: UploadOptions): Promise<string>;
    /**
     * Issues a pre-signed PUT URL. The caller uploads directly to R2 without
     * routing bytes through the server. Valid for `expiresIn` seconds (default 15 min).
     */
    presignUpload(key: string, mimeType: string, expiresIn?: number): Promise<PresignedUpload>;
    /**
     * Reads an object into memory. Intended for small artefacts — a voice note,
     * a thumbnail — not for streaming media to a client.
     */
    download(key: string): Promise<Buffer>;
    /**
     * Issues a time-limited GET URL. This is how private objects are served:
     * the bucket stays closed and the link expires, rather than the object being
     * permanently reachable by anyone who learns its path.
     */
    presignDownload(key: string, expiresIn?: number): Promise<string>;
    delete(key: string): Promise<void>;
    /**
     * Deletes up to 1000 objects in a single API call.
     * Split larger batches before calling.
     */
    deleteMany(keys: string[]): Promise<void>;
    /**
     * Lists objects under a prefix. Use `delimiter: '/'` to get a folder-like
     * view (objects + common prefixes). Omit for a flat recursive listing.
     */
    list(prefix: string, options?: ListOptions): Promise<ListResult>;
    /**
     * Recursively lists all objects under a prefix, following pagination.
     * Avoid on large prefixes in hot paths — use list() with pagination instead.
     */
    listAll(prefix: string): Promise<StorageObject[]>;
    /** Returns the public CDN URL for a stored key. No credentials required. */
    cdnUrl(key: string): string;
    /**
     * Extracts the logical storage key (without env prefix) from a CDN URL
     * produced by this instance. Returns null if the URL doesn't belong to
     * this bucket or env prefix.
     */
    keyFromCdnUrl(url: string): string | null;
    /** Strips the env prefix from a raw S3 key returned by list operations. */
    private stripPrefix;
}
/** Convenience factory so callers don't need `new`. */
export declare function createStorage(config: StorageConfig): NauStorage;
//# sourceMappingURL=client.d.ts.map