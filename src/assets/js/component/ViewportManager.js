/**
 * ビューポート（meta viewport）を動的に管理するクラス。
 * 指定した最小幅を基準に、window.outerWidth に応じて
 * `<meta name="viewport">` の content 属性を更新します。
 *
 * @example
 * document.addEventListener('DOMContentLoaded', () => {
 *   const minWidth = parseInt(
 *     window.getComputedStyle(document.body).getPropertyValue('--viewport-min'),
 *   );
 *   new ViewportManager(minWidth);
 * });
 */
class ViewportManager {
  /**
   * @param {number} [minWidth=375] - 最小ビューポート幅（px単位）
   * ビューポートの幅がこの値を下回る場合、固定幅として適用される。
   * デフォルトは 375。
   * @throws {Error} meta[name="viewport"] が見つからない場合にスロー。
   */
  constructor(minWidth = 375) {
    this.minWidth = minWidth;
    this.viewport =
      document.querySelector('meta[name="viewport"]') ||
      (function () {
        throw new Error('ビューポートのメタタグが見つかりません');
      })();
    this.observer = new ResizeObserver(this.updateViewport);
    this.observer.observe(document.documentElement);
    this.updateViewport();
  }

  updateViewport = () => {
    const content =
      window.outerWidth > this.minWidth
        ? `width=device-width,initial-scale=1`
        : `width=${String(this.minWidth)}`;
    if (this.viewport.content !== content) {
      this.viewport.content = content;
    }
  };

  /**
   * 監視を解除し、ViewportManager を破棄します。
   * また、終了通知イベント `viewportManagerDisposed` を発火します。
   * イベントの detail には現在の viewport content 情報が含まれます。
   *
   * @fires CustomEvent<'viewportManagerDisposed'>
   * @returns {void}
   */
  dispose = () => {
    this.observer.disconnect();
    window.dispatchEvent(
      new CustomEvent('viewportManagerDisposed', {
        detail: { currentViewport: this.viewport.content },
      }),
    );
  };
}

export default ViewportManager;
