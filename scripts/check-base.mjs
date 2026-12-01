import { spawnSync } from 'node:child_process';
import path from 'node:path';
const root=path.resolve(import.meta.dirname,'..');
for(const base of ['/','/it-works-somehow/']) {
  for(const script of ['prepare.mjs','astro.mjs','check.mjs','check-content.mjs','check-security.mjs','check-network.mjs','check-git.mjs','check-test-design.mjs','check-web.mjs','check-spring.mjs','check-mail.mjs','check-webforms.mjs','check-webforms-phase11.mjs','check-react.mjs','check-react-depth.mjs','check-ui.mjs','check-http.mjs']) {
    const r=spawnSync(process.execPath,[path.join(root,'scripts',script),...(script==='astro.mjs'?['build']:[])],{cwd:root,stdio:'inherit',env:{...process.env,BASE_PATH:base}});
    if(r.status!==0)process.exit(r.status||1);
  }
}
console.log('PASS: root and repository-subpath builds, links, anchors, assets, ZIPs and content.');
