/**
 * 固定ヘッダーの高さを考慮して、同一ページ内リンクにスムーズスクロールを実装するクラス。
 * アクセシビリティ対応としてフォーカス制御も行う。
 *
 * @example
 * // スクロールの直接指定例
 * document.addEventListener('DOMContentLoaded', () => {
 *   const smoothScrollManager = new SmoothScrollManager();
 *   const triggerButton = document.getElementById('js-trigger-button');
 *   if (triggerButton) {
 *     triggerButton.addEventListener('click', () => {
 *       const target = document.getElementById('js-target');
 *       smoothScrollManager.scrollToElement(target, false);
 *     });
 *   }
 * });
 */
class SmoothScrollManager {
  /**
   * @param {string} headerSelector 固定ヘッダー要素のセレクタ。デフォルトは '.js-header'
   */
  constructor(headerSelector = '.js-header') {
    this.headerSelector = headerSelector;

    /** ユーザーが「簡易モーションを優先」に設定しているか */
    this.prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    document.addEventListener('click', this.handleClick);
  }

  getHeaderBlockSize = () => {
    const header = document.querySelector(this.headerSelector);
    if (!header) return '0';
    const { position, blockSize } = window.getComputedStyle(header);
    return position === 'fixed' || position === 'sticky' ? blockSize : '0';
  };

  scrollToTarget = (element, isSmooth = true) => {
    const headerBlockSize = parseFloat(this.getHeaderBlockSize()) || 0;
    const rect = element.getBoundingClientRect();
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const offset = headerBlockSize;
    const targetPosition = rect.top + scrollTop - offset;

    const behavior = isSmooth ? 'smooth' : 'instant';

    window.scrollTo({
      top: targetPosition,
      behavior: this.prefersReducedMotion ? 'instant' : behavior,
    });
  };

  focusTarget = (element) => {
    element.focus({ preventScroll: true });
    if (document.activeElement !== element) {
      element.tabIndex = -1;
      element.focus({ preventScroll: true });
    }
  };

  handleClick = (event) => {
    const currentLink = event.target.closest('a[href*="#"]');
    if (!currentLink?.hash || event.button !== 0) return;

    const { hash, role, dataset } = currentLink;
    if (
      role === 'tab' ||
      role === 'button' ||
      dataset.smoothScroll === 'disabled'
    )
      return;

    const targetId =
      hash === '#top' ? 'body' : decodeURIComponent(hash.slice(1));
    const target =
      document.getElementById(targetId) ||
      (targetId === 'body' && document.body);
    if (!target) return;

    event.preventDefault();
    this.scrollToTarget(target);
    this.focusTarget(target);
    if (hash !== '#top') history.pushState({}, '', hash);
  };

  /**
   * イベントリスナーを解除する。
   * インスタンス破棄時に呼び出すことを想定。
   */
  cleanup = () => {
    document.removeEventListener('click', this.handleClick);
  };

  /**
   * 任意の要素にスクロールし、フォーカスを付与するユーティリティ。
   *
   * @param element スクロール・フォーカス対象の要素
   * @param isSmooth スムーズスクロールの有効・無効（デフォルトは true）
   */
  scrollToElement = (element, isSmooth = true) => {
    this.scrollToTarget(element, isSmooth);
    this.focusTarget(element);
  };
}

export default SmoothScrollManager;
