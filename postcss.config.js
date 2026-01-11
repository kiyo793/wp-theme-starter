import autoprefixer from 'autoprefixer';
import { cssDeclarationSorter } from 'css-declaration-sorter';
import cssnano from 'cssnano';
import inlineSvg from 'postcss-inline-svg';
import postcssMergeAtRules from 'postcss-merge-at-rules';
import postcssMergeRules from 'postcss-merge-rules';
import postcssPresetEnv from 'postcss-preset-env';
import postcssSortMediaQueries from 'postcss-sort-media-queries';

export default () => ({
  plugins: [
    postcssPresetEnv({
      stage: 4,
      features: {},
    }),
    autoprefixer({}),
    postcssMergeRules({}),
    postcssMergeAtRules({}),
    postcssSortMediaQueries({}),
    cssDeclarationSorter({}),
    inlineSvg({}),
    cssnano(),
  ],
});
