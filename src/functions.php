<?php
function my_setup()
{
  add_theme_support('post-thumbnails');
  add_theme_support('automatic-feed-links');
  add_theme_support('title-tag');
  add_theme_support('html5', array('comment-list', 'comment-form', 'search-form', 'gallery', 'caption', 'style', 'script'));
}
add_action("after_setup_theme", "my_setup");

function my_script_init()
{

  wp_enqueue_style(
    'google-fonts',
    'https://fonts.googleapis.com/css2?family=Lato:ital,wght@0,100;0,300;0,400;0,700;0,900;1,100;1,300;1,400;1,700;1,900&family=Noto+Sans+JP:wght@100..900&family=Roboto:ital,wght@0,100..900;1,100..900&display=swap',
    array(),
    null
  );


  wp_enqueue_style(
    'swiper-css',
    get_template_directory_uri() . '/assets/lib/swiper-bundle.min.css',
    array(),
    filemtime(get_theme_file_path('assets/lib/swiper-bundle.min.css'))
  );

  wp_enqueue_style(
    'main-style',
    get_template_directory_uri() . '/assets/css/style.css',
    array(),
    filemtime(get_theme_file_path('assets/css/style.css'))
  );

  wp_enqueue_script(
    'jquery-custom',
    get_template_directory_uri() . '/assets/lib/jquery-3.7.1.min.js',
    array(),
    null,
    true
  );

  wp_enqueue_script(
    'gsap',
    get_template_directory_uri() . '/assets/lib/gsap/gsap.min.js',
    array(),
    null,
    true
  );

  wp_enqueue_script(
    'scrolltrigger',
    get_template_directory_uri() . '/assets/lib/gsap/scrolltrigger.min.js',
    array('gsap'),
    null,
    true
  );


  wp_enqueue_script(
    'swiper',
    get_template_directory_uri() . '/assets/lib/swiper-bundle.min.js',
    array(),
    null,
    true
  );

  wp_enqueue_script(
    'main-script',
    get_template_directory_uri() . '/assets/js/main.js',
    array('jquery-custom', 'gsap', 'scrolltrigger', 'swiper'),
    filemtime(get_theme_file_path('assets/js/main.js')),
    true
  );
}
add_action('wp_enqueue_scripts', 'my_script_init');
add_filter('wpcf7_autop_or_not', '__return_false');

//投稿ページのimgにaltがなければタイトルを入れる
add_filter('the_content', function ($content) {
  if (is_admin()) return $content;

  //デフォルトalt
  $default_alt = get_the_title();

  libxml_use_internal_errors(true);
  $doc = new DOMDocument('1.0', 'UTF-8');
  $doc->loadHTML('<?xml encoding="utf-8" ?>' . $content, LIBXML_HTML_NOIMPLIED | LIBXML_HTML_NODEFDTD);
  $xpath = new DOMXPath($doc);

  foreach ($xpath->query('//img') as $img) {
    $alt = $img->getAttribute('alt');
    if (trim($alt) === '') {
      $img->setAttribute('alt', $default_alt);
    }
  }

  $html = $doc->saveHTML();
  libxml_clear_errors();
  return $html;
}, 20);

//bodyにスラッグ名を追加
add_filter('body_class', function ($classes) {
  if (is_page()) {
    global $post;
    $classes[] = 'page-' . $post->post_name;
  }
  return $classes;
});

//contact form 7 プライバシーリンク
function cf7_privacy_url_shortcode()
{
  return esc_url(home_url('/privacy/'));
}
add_shortcode('privacy_url', 'cf7_privacy_url_shortcode');


/*【管理画面】投稿メニューを非表示 */
function remove_menus()
{
  global $menu;
  remove_menu_page('edit.php'); // 投稿を非表示
}
add_action('admin_menu', 'remove_menus');