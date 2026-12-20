// `@types/npmcli__config` covers only v6; this covers just the part `getBefore` uses
declare class Config {
	constructor(options: Config.Options);

	load(): Promise<void>;

	get flat(): { before?: Date | null; minReleaseAgeExclude: string[] } & Record<string, unknown>;
}

declare namespace Config {
	type Options = {
		argv?: string[];
		cwd?: string;
		definitions: Record<string, unknown>;
		env?: Record<string, string | undefined>;
		flatten: (obj: object, flat?: object) => object;
		npmPath: string;
		shorthands: Record<string, string[]>;
		warn?: boolean;
	};
}

export = Config;
