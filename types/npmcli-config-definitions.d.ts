import type Config = require('./npmcli-config.d.ts');

declare const npmDefinitions: Pick<Config.Options, 'definitions' | 'flatten' | 'shorthands'>;

export = npmDefinitions;
