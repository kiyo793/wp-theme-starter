class TabSwitcher {
  static initAll = (tab = '.js-tabs') => {
    const tabContainers = document.querySelectorAll(tab);
    tabContainers.forEach((container) => {
      new TabSwitcher(container);
    });
  };

  constructor(element) {
    this.container = element;

    this.triggers = this.container.querySelectorAll('.js-tab-trigger');
    this.targets = this.container.querySelectorAll('.js-tab-target');

    this.init();
  }

  init = () => {
    this.triggers.forEach((trigger) => {
      trigger.addEventListener('click', (e) => this.handleClick(e));
    });
  };

  handleClick = (e) => {
    const clickedButton = e.currentTarget;

    const targetId = clickedButton.getAttribute('aria-controls');

    this.switchTab(clickedButton, targetId);
  };

  switchTab = (activeButton, targetId) => {
    this.resetTabs();

    activeButton.classList.add('is-active');
    activeButton.setAttribute('aria-selected', 'true');

    const activeContent = document.getElementById(targetId);
    if (activeContent) {
      activeContent.classList.add('is-active');
    }
  };

  resetTabs = () => {
    this.triggers.forEach((btn) => {
      btn.classList.remove('is-active');
      btn.setAttribute('aria-selected', 'false');
    });

    this.targets.forEach((content) => {
      content.classList.remove('is-active');
    });
  };
}

export default TabSwitcher;
