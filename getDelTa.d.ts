declare function getDelTa(
    cwd?: string,
    options?: getDelTa.Options,
): Promise<getDelTa.DTDelta>;

declare namespace getDelTa {
    type Version = string & {};
    type DTPackage<T extends string = string> = `@types/${T}`;

    type Options = {
        before?: string;
        exclude?: string[];
    };

    type DTDelta = {
        present: Map<DTPackage, Version>;
        toAdd: Map<DTPackage, Version>;
        toMove: Map<DTPackage, Version>;
        toRemain: Set<DTPackage>;
        toRemove: DTPackage[];
    };
}

export = getDelTa;
