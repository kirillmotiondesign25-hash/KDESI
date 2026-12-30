import { projects } from '../src/data/projects.js';
const unconfirmed=projects.filter(project=>project.permissionConfirmed!==true);
if(unconfirmed.length) {
  console.error('Publication not ready. Confirm display permission or remove these projects before publishing:\n'+unconfirmed.map(p=>`- ${p.slug}`).join('\n'));
  process.exitCode=1;
} else console.log('All included projects have confirmed publication permissions.');
