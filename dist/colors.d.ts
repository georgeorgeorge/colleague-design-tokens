export interface BaseToken {
    name: string;
    hex: string;
    alpha: number;
    group: string;
}
export interface SemanticToken {
    name: string;
    hex: string;
    alpha: number;
    group: string;
    subgroup: string;
    baseTokenName: string;
    baseTokenHex: string;
}
export declare const BASE_GROUPS: readonly ["All", "Shade", "Red", "Orange", "Yellow", "Green", "Teal", "Blue", "Indigo", "Violet", "Pewter", "M&S", "Opacity Shade", "Opacity Teal", "Opacity Blue", "Opacity Red", "Opacity Green"];
export declare const SEMANTIC_GROUPS: readonly ["Surfaces", "Accents", "Statuses", "Roles", "States"];
export declare const BASE_SUBGROUPS: Record<string, string[]>;
export declare const SEMANTIC_SUBGROUPS: Record<string, string[]>;
export type BaseGroup = (typeof BASE_GROUPS)[number];
export type SemanticGroup = (typeof SEMANTIC_GROUPS)[number];
export declare const BASE_TOKENS: BaseToken[];
export declare const SEMANTIC_TOKENS: SemanticToken[];
export declare function hexToRgba(hex: string, alpha: number): string;
export declare function hexWithAlpha(hex: string, alpha: number): string;
//# sourceMappingURL=colors.d.ts.map