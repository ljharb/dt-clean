// `@npmcli/arborist` ships no types for this internal module; this covers just the part `getDelTa` uses
declare const releaseAgeExclude: {
	isReleaseAgeExcluded(name: string, patterns: string[]): boolean;
};

export = releaseAgeExclude;
