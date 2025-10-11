// utils/pdfFonts.ts
import pdfMake from "pdfmake/build/pdfmake";

import * as pdfFonts from "pdfmake/build/vfs_fonts";
(pdfMake as any).vfs = (pdfFonts as any).pdfMake.vfs;

// اضافه کردن فونت سفارشی Vazir
export const customFonts = {
  Vazir: {
    normal: "Vazir.ttf",
    bold: "Vazir.ttf",
    italics: "Vazir.ttf",
    bolditalics: "Vazir.ttf",
  },
};

export default pdfMake;