// Builds the Tina admin (when Tina Cloud credentials are set) and then the Astro site.
import { execSync } from 'node:child_process';
const run = (cmd) => execSync(cmd, { stdio: 'inherit' });
if (process.env.TINA_CLIENT_ID && process.env.TINA_TOKEN) {
  run('npx tinacms build');
} else {
  console.log('Tina Cloud credentials not set: building the site without the /admin editor.');
}
run('npx astro build');
