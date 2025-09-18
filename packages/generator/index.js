import fs from 'fs-extra';
import path from 'path';
import { spawnSync } from 'child_process';

async function run() {
  const here = path.resolve(process.cwd());
  const inputPath = path.join(here, 'input.json');
  if (!fs.existsSync(inputPath)) {
    console.log('Nessun input.json trovato. Salva dal builder e riprova.');
    process.exit(1);
  }
  const { slug, config } = JSON.parse(await fs.readFile(inputPath, 'utf-8'));
  const distDir = path.join(here, 'dist');
  await fs.ensureDir(distDir);
  const outDir = path.join(distDir, `${slug}-mobile-app`);
  await fs.remove(outDir);
  await fs.ensureDir(outDir);

  const tpl = path.join(here, 'templates', 'expo-base');
  await fs.copy(tpl, outDir);

  const appJsonPath = path.join(outDir, 'app.json');
  const appJson = JSON.parse(await fs.readFile(appJsonPath, 'utf-8'));
  appJson.expo.name = config.name;
  appJson.expo.slug = slug;
  await fs.writeFile(appJsonPath, JSON.stringify(appJson, null, 2));

  await fs.writeFile(path.join(outDir, 'restaurant.config.json'), JSON.stringify(config, null, 2));

  // Zip if available
  const zip = spawnSync('zip', ['-r', `${slug}-mobile-app.zip`, `${slug}-mobile-app`], { cwd: distDir });
  if (zip.status !== 0) {
    console.log('Zip non disponibile, cartella generata in dist/');
  } else {
    console.log('Creato ZIP in dist/' + `${slug}-mobile-app.zip`);
  }
}
run().catch(e => { console.error(e); process.exit(1); });
