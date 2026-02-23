export declare const FONT_FAMILY = "'SLondon', sans-serif";
export type TypeStyle = "Display" | "Headline" | "Title" | "Body" | "Label";
export type TypeScale = "Small" | "Medium" | "Large";
export type FontWeightName = "Light" | "Regular" | "Semibold" | "Bold";
export interface TypeMetrics {
    fontSize: string;
    lhLong: string;
    lhShort: string;
    lsNormal: string;
    lsTight: string;
    lsTighter: string;
    lsTightest: string;
}
export declare const TYPE_STYLES: TypeStyle[];
export declare const TYPE_SCALES: TypeScale[];
export declare const FONT_WEIGHT_NAMES: FontWeightName[];
export declare const FONT_WEIGHTS: Record<FontWeightName, number>;
export declare const TYPE_SCALE: Record<TypeStyle, Record<TypeScale, TypeMetrics>>;
//# sourceMappingURL=typography.d.ts.map