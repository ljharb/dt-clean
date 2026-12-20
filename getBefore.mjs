import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

import Config from '@npmcli/config';
import npmDefinitions from '@npmcli/config/lib/definitions/index.js';
import $TypeError from 'es-errors/type';

/** @type {typeof import('./getBefore.d.ts')} */
export default async function getBefore(cwd, override) {
	const overrideDate = typeof override === 'undefined' ? undefined : new Date(override);
	if (overrideDate && isNaN(Number(overrideDate))) {
		throw new $TypeError('`before` must be a valid date');
	}

	// npm's own install dir holds its "builtin" config; outside of npm, fall back to a dir that has none
	const { npm_execpath: npmExecPath } = process.env;
	const npmPath = npmExecPath
		? join(dirname(npmExecPath), '..')
		: dirname(fileURLToPath(import.meta.resolve('@npmcli/config/package.json')));

	const {
		definitions,
		flatten,
		shorthands,
	} = npmDefinitions;
	const config = new Config({
		argv: [], // dt-clean's own arguments are not npm's
		cwd,
		definitions,
		env: { ...process.env }, // loading writes npm's own env vars back into `env`, which must not leak into this process
		flatten,
		npmPath,
		shorthands,
		warn: false,
	});
	await config.load();

	// npm's flattening turns `min-release-age` into `before`, with npm's own precedence between the two;
	// `min-release-age-exclude` exempts matching packages from either, including an explicit `override`
	const { before, minReleaseAgeExclude } = config.flat;
	const cutoff = overrideDate ?? before;
	return {
		before: cutoff instanceof Date ? cutoff.toISOString() : undefined,
		exclude: minReleaseAgeExclude,
	};
}
