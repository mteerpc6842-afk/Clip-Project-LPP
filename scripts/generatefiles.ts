import fs from "fs";
import { Document, Packer, Table, TableRow, TableCell, Paragraph, TextRun, WidthType } from "docx";

async function generateWordFile() {
  const specifications = [
    "True 10-bit Panel, HDR10, HLG, Dolby Vision, peak brightness 1000 nits, 99.9% DCI-P3 coverage",
    "Multi-layered pixelated support system, adjustable PostureFit SAC lumbar support, haptic feedback",
    "Dual Intel Xeon Platinum 9500 series, 120 cores per chassis, AI acceleration engine, liquid cooling",
    "8TB DDR5-5600MT/s Registered ECC SDRAM, 256GB LRDIMM modules, 400GB/s per socket bandwidth"
  ];

  const table = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: specifications.map(spec =>
      new TableRow({
        children: [
          new TableCell({
            children: [new Paragraph({ children: [new TextRun(spec)] })],
          }),
        ],
      })
    ),
  });

  const doc = new Document({
    sections: [
      { children: [table] },
    ],
  });

  const buffer = await Packer.toBuffer(doc);
  fs.writeFileSync("./sample_specifications.docx", buffer);
  console.log("✅ Word file generated: sample_specifications.docx");
}

generateWordFile().catch(console.error);
