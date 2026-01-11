/**
 * アコーディオン動作を提供するクラス。
 * <details>要素を対象とし、クリックで開閉やアニメーション、印刷対応を行う。
 * @class
 */
class Accordion {
  /**
   * デフォルト設定オブジェクト
   * @type {Object}
   * @property {number} duration - アニメーションの所要時間（ミリ秒）
   * @property {string} easing - アニメーションのイージング
   * @property {boolean} printAll - 印刷時に全て展開するかどうか
   */
  static defaultOptions = {
    duration: 300,
    easing: 'ease-in-out',
    printAll: false,
  };

  /**
   * ページ内すべての<details>要素をAccordionとして初期化する。
   * @param {Object} [options] - オプション設定
   * @returns {void}
   */
  static initAll = (options = {}) => {
    const accordions = document.querySelectorAll('details');
    accordions.forEach((details) => {
      new Accordion(details, options);
    });
  };

  /**
   * Accordionインスタンスを生成。
   * @param {HTMLDetailsElement} details - 対象の<details>要素
   * @param {Object} [options] - オプション設定
   */
  constructor(details, options = {}) {
    if (!details) {
      console.error('Accordion: Details element is not found.');
      return;
    }

    this.details = details;
    this.options = { ...Accordion.defaultOptions, ...options };

    this.summary = details.querySelector('summary');
    this.panel = details.querySelector('summary + *');
    this.detailsName = details.getAttribute('name') || null;
    this.isAnimating = false;
    this.openStatusAttribute = 'data-open-status';

    if (!this.summary || !this.panel) {
      console.error(
        'Accordion: Elements required for initializeDetailsAccordion are not found.',
      );
      return;
    }

    this.summary.addEventListener('click', this.handleClick, false);

    if (this.options.printAll) {
      window.addEventListener('beforeprint', this.handleBeforePrint);
      window.addEventListener('afterprint', this.handleAfterPrint);
    }
  }

  handleClick = (event) => {
    event.preventDefault();

    if (this.isAnimating) return;

    this.toggleAccordion(this.details, this.panel, !this.details.open);

    if (this.details.open) this.hideOtherAccordions();
  };

  toggleAccordion = (details, panel, show) => {
    if (details.open === show) return;

    this.isAnimating = true;
    if (this.detailsName) details.removeAttribute('name');
    if (show) details.open = true;
    panel.style.overflow = 'clip';

    const { blockSize } = window.getComputedStyle(panel);
    const keyframes = show
      ? [{ maxBlockSize: '0' }, { maxBlockSize: blockSize }]
      : [{ maxBlockSize: blockSize }, { maxBlockSize: '0' }];

    const isPrefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    const animationOptions = {
      duration: isPrefersReduced ? 0 : Math.max(0, this.options.duration || 0),
      easing: this.options.easing,
    };

    const onAnimationEnd = () => {
      requestAnimationFrame(() => {
        panel.style.overflow = '';
        if (!show) details.open = false;
        if (this.detailsName) details.setAttribute('name', this.detailsName);
        this.isAnimating = false;
      });
    };

    requestAnimationFrame(() => {
      const animation = panel.animate(keyframes, animationOptions);

      animation.addEventListener('finish', onAnimationEnd);
    });
  };

  hideOtherAccordions = () => {
    if (!this.detailsName) return;

    const otherDetails = document.querySelector(
      `details[name="${this.detailsName}"][open]`,
    );
    if (!otherDetails || otherDetails === this.details) return;

    const otherPanel = otherDetails.querySelector('summary + *');
    if (!otherPanel) return;

    this.toggleAccordion(otherDetails, otherPanel, false);
  };

  handleBeforePrint = () => {
    if (!this.details) return;
    this.details.setAttribute(
      this.openStatusAttribute,
      String(this.details.open),
    );
    if (this.detailsName) this.details.removeAttribute('name');
    this.details.open = true;
  };

  handleAfterPrint = () => {
    if (!this.details) return;
    if (this.detailsName) this.details.setAttribute('name', this.detailsName);
    this.details.open =
      this.details.getAttribute(this.openStatusAttribute) === 'true';
    this.details.removeAttribute(this.openStatusAttribute);
  };
}

export default Accordion;
