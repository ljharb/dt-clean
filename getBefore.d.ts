declare function getBefore(
    cwd: string,
    override?: string,
): Promise<getBefore.Cutoff>;

declare namespace getBefore {
    type Cutoff = {
        before: string | undefined;
        exclude: string[];
    };
}

export = getBefore;
