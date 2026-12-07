// SPDX-FileCopyrightText: 2023 Dirk van der Walt <dirkvanderwalt@gmail.com>
//
// SPDX-License-Identifier: GPL-3.0-or-later

/**
 * Light / dark appearance.
 *
 * Two layers are kept in step:
 *  1. The Material theme's own colours, switched at runtime through Fashion
 *     (Ext JS 7 Material supports 'dark-mode' as a dynamic variable).
 *  2. resources/css/rd-theme.css, which reads the data-theme attribute on <html>
 *     for the app's own classes (labels, values, sections, status colours).
 *
 * The user's choice ('system', 'light' or 'dark') is kept in localStorage.
 * index.html applies it before first paint so there is no flash.
 */
Ext.define('RdMobile.util.Theme', {
    singleton   : true,

    storageKey  : 'rd-theme',

    // Brand colours, taken from the RADIUSdesk logo.
    brand       : {
        light   : { base: '#006ff2', accent: '#006ff2', background: '#ffffff', altBackground: '#f4f7fc' },
        dark    : { base: '#4d9bff', accent: '#4d9bff', background: '#111a2c', altBackground: '#0b1220' }
    },

    modes       : ['system', 'light', 'dark'],

    labels      : {
        system  : 'Appearance: System',
        light   : 'Appearance: Light',
        dark    : 'Appearance: Dark'
    },

    init: function () {
        var me = this;
        if (window.matchMedia) {
            me.mql = window.matchMedia('(prefers-color-scheme: dark)');
            var onChange = function () {
                if (me.getMode() === 'system') {
                    me.apply();
                }
            };
            if (me.mql.addEventListener) {
                me.mql.addEventListener('change', onChange);
            } else if (me.mql.addListener) {
                me.mql.addListener(onChange);
            }
        }
        me.apply();
    },

    getMode: function () {
        var mode = null;
        try { mode = localStorage.getItem(this.storageKey); } catch (e) {}
        return Ext.Array.contains(this.modes, mode) ? mode : 'system';
    },

    setMode: function (mode) {
        try { localStorage.setItem(this.storageKey, mode); } catch (e) {}
        this.apply();
    },

    /** Steps System -> Light -> Dark -> System and returns the new mode. */
    cycleMode: function () {
        var me   = this,
            i    = Ext.Array.indexOf(me.modes, me.getMode()),
            next = me.modes[(i + 1) % me.modes.length];
        me.setMode(next);
        return next;
    },

    getLabel: function (mode) {
        return this.labels[mode || this.getMode()];
    },

    isDark: function () {
        var mode = this.getMode();
        if (mode === 'system') {
            return !!(this.mql && this.mql.matches);
        }
        return mode === 'dark';
    },

    apply: function () {
        var me      = this,
            dark    = me.isDark(),
            colours = dark ? me.brand.dark : me.brand.light,
            root    = document.documentElement;

        root.setAttribute('data-theme', dark ? 'dark' : 'light');

        if (window.Fashion && Fashion.css && Fashion.css.setVariables) {
            Fashion.css.setVariables({
                'dark-mode'    : dark ? 'true' : 'false',
                'base-color'   : colours.base,
                'accent-color' : colours.accent,
                // Match Material's panels to the navy palette in rd-theme.css
                'background-color'     : colours.background,
                'alt-background-color' : colours.altBackground
            });
        }

        var meta = document.querySelector('meta[name="theme-color"]');
        if (meta) {
            meta.setAttribute('content', dark ? '#0b1220' : '#ffffff');
        }
    }
});
