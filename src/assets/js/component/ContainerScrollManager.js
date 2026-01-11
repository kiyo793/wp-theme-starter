/**
 * PCレイアウト時のコンテナ内スクロールを制御するクラス
 */
class ContainerScrollManager {
  constructor(offset = 0, mediaQuery = '(min-width: 768px)') {
    this.containerSelector = '.js-scroll-container';
    this.navLinkSelector = '.js-nav-container a[href*="#"]';
    this.offset = offset;
    this.mediaQuery = mediaQuery;

    this.init();
  }

  init() {
    const links = document.querySelectorAll(this.navLinkSelector);
    if (!links.length) return;

    links.forEach((link) => {
      link.addEventListener('click', this.handleClick);
    });
  }

  handleClick = (event) => {
    const isPc = window.matchMedia(this.mediaQuery).matches;
    const container = document.querySelector(this.containerSelector);

    if (!isPc || !container) return;

    const href = event.currentTarget.getAttribute('href');

    if (!href || href === '#') return;

    const targetId = href.substring(href.indexOf('#'));
    const target = document.getElementById(targetId.slice(1));

    if (target) {
      event.preventDefault();
      event.stopPropagation();

      const containerRect = container.getBoundingClientRect();
      const targetRect = target.getBoundingClientRect();

      const offset = this.offset;
      const scrollPos =
        container.scrollTop + targetRect.top - containerRect.top - offset;

      container.scrollTo({
        top: scrollPos,
        behavior: 'smooth',
      });
    }
  };
}

export default ContainerScrollManager;
