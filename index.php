<?php

/**
 * Plugin Name: FG Boxed Headline
 * Description: Display a headline with a colored background – color can be chosen individually
 * Version: 1.01
 * Author: Fabian Genthner
 * Author URI: https://fabiangenthner.de/
 * License GPL v2
 * Text Domain: fg-boxed-headline
 * Domain Path: /languages
 */

if (!defined('ABSPATH')) exit;

class FG_Boxed_Headline
{
    function __construct()
    {
        register_block_type_from_metadata(__DIR__ . '/build');
        add_action('init', [$this, 'load_php_translations']);
        add_action('init', [$this, 'load_block_translations']);
    }

    function load_php_translations()
    {
        load_plugin_textdomain(
            'fg-boxed-headline',
            false,
            'fg-boxed-headline/languages'
        );
    }

    function load_block_translations()
    {
        wp_set_script_translations(
            'fg-fg-boxed-headline-editor-script',
            'fg-boxed-headline',
            plugin_dir_path(__FILE__) . 'languages'
        );
    }
}

$fg_boxed_headline = new FG_Boxed_Headline();
