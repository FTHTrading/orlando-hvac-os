import fs from 'node:fs';
import path from 'node:path';
import { getBrandProfile } from '../src/lib/db/repository';
import { generateFillablePdf, PDF_TEMPLATE_CATALOG } from '../src/lib/pdf/templates';

async function main() {
  const brand = await getBrandProfile();
  const publicDir = path.join(process.cwd(), 'public', 'downloads');
  const userDownloadsDir = 'C:\\Users\\Kevan\\Downloads\\ClimateCraft-HVAC-PDFs';

  fs.mkdirSync(publicDir, { recursive: true });
  const exportToUserDownloads = fs.existsSync('C:\\Users\\Kevan\\Downloads');
  if (exportToUserDownloads) {
    fs.mkdirSync(userDownloadsDir, { recursive: true });
  }

  for (const template of PDF_TEMPLATE_CATALOG) {
    const { bytes, filename } = await generateFillablePdf(template.slug, {
      brand,
      tonnageTenths: 40,
      currentSeer: 12,
      utilityProvider: 'OUC',
      symptomCode: 'no_cool',
      comfortClubMember: false,
      city: 'Lake Nona',
      zipCode: '32827',
      baseUrl: process.env.NEXT_PUBLIC_APP_URL || 'https://app.climatecraftfl.com',
    });

    const publicOut = path.join(publicDir, filename);
    fs.writeFileSync(publicOut, bytes);
    console.log(`Generated ${publicOut} (${bytes.length} bytes)`);

    if (exportToUserDownloads) {
      const dlOut = path.join(userDownloadsDir, filename);
      fs.writeFileSync(dlOut, bytes);
      console.log(`Exported  ${dlOut}`);
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
