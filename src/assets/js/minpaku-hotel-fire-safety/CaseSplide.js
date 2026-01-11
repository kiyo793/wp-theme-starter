const CaseSplide = () => {
  const splideEl = document.querySelector('#js-splide-case.splide');

  if (!splideEl) return;

  const splideOptions = {
    type: 'slide',
    fixedWidth: 'calc(259 * var(--rem-ratio))',
    focus: 0,
    gap: 'calc(20 * var(--rem-ratio))',
    arrows: false,
    pagination: false,
    omitEnd: true,
    mediaQuery: 'min',
  };

  const splide = new Splide(splideEl, splideOptions);

  const moveSlide = () => {
    const bar = splide.root.querySelector('.splide__carousel-progress-bar');

    const end = splide.Components.Controller.getEnd() + 1;
    const index_start = Math.min(splide.index / end, 1) * 100;
    const index_end = Math.min((end - splide.index - 1) / end, 1) * 100;

    bar.style.setProperty(
      '--splide-inset-inline',
      `${index_start}% ${index_end}%`,
    );
  };

  splide.on('mounted move', moveSlide);

  splide.mount();
};

export default CaseSplide;
