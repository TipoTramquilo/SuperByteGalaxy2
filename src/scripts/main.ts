/* Punto de entrada: cada módulo busca su sección y no hace nada si no está en la página. */
import { initReveal } from './reveal';
import { initNav } from './nav';
import { initServices } from './services';
import { initClients } from './clients';
import { initSectors } from './sectors';
import { initProducts } from './products';
import { initMethod } from './method';
import { initAbout } from './about';
import { initContact } from './contact';
import { initEffects } from './effects';
import { initTrail } from './trail';
import { initContextMenu } from './context-menu';
import { initMeteors } from './meteors';
import { initFooter } from './footer';
import { initAbyss } from './abyss';
import { initNoSelect } from './noselect';
import { initConsoleBanner } from './console-banner';

const isPrivacy = Boolean(document.querySelector('.privacy-page'));

initConsoleBanner();
initReveal();
initNav();
initFooter();

if (!isPrivacy) {
  initNoSelect();
  initEffects();
  initAbyss();
  initServices();
  initClients();
  initSectors();
  initProducts();
  initMethod();
  initAbout();
  initContact();
  initTrail();
  initContextMenu();
  initMeteors();
}
