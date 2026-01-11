<!DOCTYPE html>
<html lang="ja">

<head>
  <meta charset="UTF-8" />
  <meta name="robots" content="no-index" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="format-detection" content="telephone=no, address=no, email=no">
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <?php wp_head(); ?>
</head>

<body id="top" <?php body_class(); ?>>

  <?php get_template_part('template-parts/content', 'loading'); ?>
  <?php get_template_part('template-parts/content', 'transition'); ?>


  <?php get_template_part('template-parts/content', 'header'); ?>
  <?php get_template_part('template-parts/content', 'header', ['modifier' => 'solid']); ?>

  <?php get_template_part('template-parts/content', 'drawer'); ?>

  <main class="l-main">