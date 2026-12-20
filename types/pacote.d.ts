// `@types/pacote` covers only v11; this covers just the part the live tests use
declare namespace pacote {
	type Options = {
		before?: Date;
		fullMetadata?: boolean;
		packumentCache?: Map<string, unknown>;
	};

	function manifest(spec: string, options?: Options): Promise<{ name: string; version: string }>;

	function packument(spec: string, options?: Options): Promise<{
		'dist-tags'?: Record<string, string>;
		time?: { unpublished?: unknown } & Record<string, unknown>;
	}>;
}

export = pacote;
