import fs from "fs";
import { Document, Packer, Table, TableRow, TableCell, Paragraph, TextRun, WidthType } from "docx";

async function generateWordFile() {
  const specifications = [
    "Fiber Optic Cable",
    "24/7 Support",
    "Intel i7 CPU",
    "Adjustable Lumbar Support",
    "Graphite Frame Color",
    "27-inch Display",
    "1080p Resolution",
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
