/**
 * ハンバーガーボタンとドロワーメニューの開閉を制御するクラス。
 * ブレークポイントに応じてクリックイベントの制御を切り替え、
 * 複数インスタンス間でも開閉状態を同期します。
 */
class DrawerMenuController {
  /** 現在開いているドロワーインスタンスを保持 */
  static openDrawer = null;

  /**
   * コンストラクタ
   * @param {string} [trigger='#js-hamburger'] - トリガー要素のセレクタ
   * @param {string} [drawer='#js-drawer'] - ドロワー要素のセレクタ
   * @param {number} [breakpoint=768] - デスクトップとモバイルの切り替え幅
   * @param {string} [backfaceFixed='is-backface-fixed'] - 背面固定用クラス名
   * @param {string} [inertSelector='.js-inert-target'] - ドロワー展開時に操作を無効化する要素のセレクタ
   */
  constructor(
    trigger = '#js-hamburger',
    drawer = '#js-drawer',
    breakpoint = 768,
    backfaceFixed = 'is-backface-fixed',
    inertSelector = '.js-inert-target',
  ) {
    this.trigger = trigger;
    this.drawer = drawer;
    this.breakpoint = breakpoint;
    this.backfaceFixed = backfaceFixed;
    this.inertSelector = inertSelector;

    this.triggerElement = document.querySelector(trigger);
    this.drawerElement = document.querySelector(drawer);
    this.inertElements = document.querySelectorAll(inertSelector);

    if (!this.triggerElement || !this.drawerElement) return;

    this.isActive = null;
    this.setActive(false);

    this.isDesktopMode = false;
    if (this.breakpoint) {
      this.resizeObserver = new ResizeObserver(this.handleResize);
      this.resizeObserver.observe(document.documentElement);
    }

    this.triggerElement.addEventListener('click', this.handleClick);
  }

  handleClick = () => {
    if (
      DrawerMenuController.openDrawer &&
      DrawerMenuController.openDrawer !== this
    ) {
      DrawerMenuController.openDrawer.setActive(false);
    }

    this.setActive(!this.isActive);

    if (this.isActive) {
      DrawerMenuController.openDrawer = this;
    } else if (DrawerMenuController.openDrawer === this) {
      DrawerMenuController.openDrawer = null;
    }
  };

  handleResize = () => {
    this.updateResize();
  };

  handleLinkClick = (event) => {
    if (!this.isActive) return;

    const link = event.currentTarget;
    if (!(link instanceof HTMLAnchorElement)) return;

    event.preventDefault();
    this.setActive(false);

    requestAnimationFrame(() => {
      link.click();
    });
  };

  setActive(isActive) {
    if (this.isActive !== isActive) {
      this.isActive = isActive;
      this.updateUI();

      const links = this.drawerElement.querySelectorAll('a');
      links.forEach((link) => {
        if (this.isActive) {
          link.addEventListener('click', this.handleLinkClick);
        } else {
          link.removeEventListener('click', this.handleLinkClick);
        }
      });
    }
  }

  updateUI = () => {
    this.updateTrigger();
    this.updateDrawer();
  };

  updateTrigger = () => {
    this.triggerElement.classList.toggle('is-active', this.isActive);
    this.triggerElement.setAttribute('aria-expanded', String(this.isActive));
    this.triggerElement.setAttribute(
      'aria-label',
      this.isActive ? 'メニューを閉じる' : 'メニューを開く',
    );
    if (this.drawer) {
      this.triggerElement.setAttribute('aria-controls', this.drawer);
    }
  };

  updateDrawer = () => {
    this.drawerElement.classList.toggle('is-active', this.isActive);

    document.body.classList.toggle(this.backfaceFixed, this.isActive);

    this.drawerElement.toggleAttribute('inert', !this.isActive);

    if (this.inertElements.length > 0) {
      this.inertElements.forEach((element) => {
        if (
          element !== this.drawerElement &&
          !element.contains(this.drawerElement)
        ) {
          element.inert = this.isActive;
        }
      });
    }
  };

  updateResize = () => {
    let isDesktopMode = false;
    if (this.breakpoint) {
      isDesktopMode = this.breakpoint <= window.innerWidth;
      if (this.isDesktopMode === isDesktopMode) return;
    }

    this.isDesktopMode = isDesktopMode;

    this.setActive(false);
  };
}

export default DrawerMenuController;
