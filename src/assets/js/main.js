import Accordion from './component/Accordion';
import ContainerScrollManager from './component/ContainerScrollManager';
import DrawerMenuController from './component/DrawerMenuController';
import SmoothScrollManager from './component/SmoothScrollManager';
import TabSwitcher from './component/TabSwitcher';
import ViewportManager from './component/ViewportManager';
import CaseSplide from './minpaku-hotel-fire-safety/CaseSplide';

document.addEventListener('DOMContentLoaded', () => {
  new ViewportManager(390);
});

document.addEventListener('DOMContentLoaded', () => {
  new SmoothScrollManager();
});

document.addEventListener('DOMContentLoaded', () => {
  new DrawerMenuController();
});

document.addEventListener('DOMContentLoaded', () => {
  Accordion.initAll({
    printAll: true,
  });
});

document.addEventListener('DOMContentLoaded', () => {
  TabSwitcher.initAll();
});

document.addEventListener('DOMContentLoaded', () => {
  CaseSplide();
});

document.addEventListener('DOMContentLoaded', () => {
  new ContainerScrollManager(46);
});
