export const FONT_FAMILY = "'SLondon', sans-serif";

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

export const TYPE_STYLES: TypeStyle[] = ["Display", "Headline", "Title", "Body", "Label"];
export const TYPE_SCALES: TypeScale[] = ["Small", "Medium", "Large"];
export const FONT_WEIGHT_NAMES: FontWeightName[] = ["Light", "Regular", "Semibold", "Bold"];

export const FONT_WEIGHTS: Record<FontWeightName, number> = {
  Light: 300,
  Regular: 400,
  Semibold: 600,
  Bold: 700,
};

export const TYPE_SCALE: Record<TypeStyle, Record<TypeScale, TypeMetrics>> = {
  Display: {
    Small: { fontSize: "41px", lhLong: "44px", lhShort: "40px", lsNormal: "0px", lsTight: "-0.75px", lsTighter: "-1.25px", lsTightest: "-2px" },
    Medium: { fontSize: "46px", lhLong: "52px", lhShort: "48px", lsNormal: "0px", lsTight: "-0.75px", lsTighter: "-1.25px", lsTightest: "-2px" },
    Large: { fontSize: "52px", lhLong: "60px", lhShort: "52px", lsNormal: "0px", lsTight: "-0.75px", lsTighter: "-1.25px", lsTightest: "-2px" },
  },
  Headline: {
    Small: { fontSize: "29px", lhLong: "36px", lhShort: "32px", lsNormal: "0px", lsTight: "-0.5px", lsTighter: "-1px", lsTightest: "-1.5px" },
    Medium: { fontSize: "32px", lhLong: "40px", lhShort: "36px", lsNormal: "0px", lsTight: "-0.5px", lsTighter: "-1px", lsTightest: "-1.5px" },
    Large: { fontSize: "36px", lhLong: "44px", lhShort: "40px", lsNormal: "0px", lsTight: "-0.5px", lsTighter: "-1px", lsTightest: "-1.5px" },
  },
  Title: {
    Small: { fontSize: "20px", lhLong: "28px", lhShort: "24px", lsNormal: "0px", lsTight: "-0.33px", lsTighter: "-0.66px", lsTightest: "-1px" },
    Medium: { fontSize: "23px", lhLong: "32px", lhShort: "28px", lsNormal: "0px", lsTight: "-0.33px", lsTighter: "-0.66px", lsTightest: "-1px" },
    Large: { fontSize: "26px", lhLong: "36px", lhShort: "32px", lsNormal: "0px", lsTight: "-0.33px", lsTighter: "-0.66px", lsTightest: "-1px" },
  },
  Body: {
    Small: { fontSize: "14px", lhLong: "20px", lhShort: "18px", lsNormal: "0px", lsTight: "-0.25px", lsTighter: "-0.5px", lsTightest: "-0.75px" },
    Medium: { fontSize: "16px", lhLong: "24px", lhShort: "20px", lsNormal: "0px", lsTight: "-0.25px", lsTighter: "-0.5px", lsTightest: "-0.75px" },
    Large: { fontSize: "18px", lhLong: "28px", lhShort: "24px", lsNormal: "0px", lsTight: "-0.25px", lsTighter: "-0.5px", lsTightest: "-0.75px" },
  },
  Label: {
    Small: { fontSize: "10px", lhLong: "16px", lhShort: "14px", lsNormal: "0px", lsTight: "-0.2px", lsTighter: "-0.4px", lsTightest: "-0.6px" },
    Medium: { fontSize: "11px", lhLong: "18px", lhShort: "16px", lsNormal: "0px", lsTight: "-0.2px", lsTighter: "-0.4px", lsTightest: "-0.6px" },
    Large: { fontSize: "13px", lhLong: "20px", lhShort: "18px", lsNormal: "0px", lsTight: "-0.2px", lsTighter: "-0.4px", lsTightest: "-0.6px" },
  },
};
