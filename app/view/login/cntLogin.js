// SPDX-FileCopyrightText: 2023 Dirk van der Walt <dirkvanderwalt@gmail.com>
//
// SPDX-License-Identifier: GPL-3.0-or-later

Ext.define('RdMobile.view.login.cntLogin', {
    extend      : 'Ext.Container',
    xtype       : 'cntLogin',
    controller  : 'vcLogin',
    requires: [
        'Ext.field.Password'
    ],
    cls         : 'rd-login',
    layout      : {
        type    : 'vbox',
        align   : 'center',
        pack    : 'center'
    },
    scrollable  : 'y',
    items       : [
        {
            xtype       : 'formpanel',
            reference   : 'form',
            cls         : 'rd-login-card',
            width       : '100%',
            maxWidth    : 400,
            layout      : 'vbox',
            items: [
                {
                    xtype   : 'component',
                    cls     : 'rd-login-brand',
                    html    : '<img src="resources/images/logo.png" alt="" class="rd-login-logo">' +
                              '<div class="rd-login-title">RADIUSdesk</div>' +
                              '<div class="rd-login-sub">Sign in to manage your network</div>'
                },
                {
                    xtype       : 'textfield',
                    name        : 'username',
                    label       : 'Username',
                    labelAlign  : 'top',
                    placeholder : 'Your username',
                    autoComplete: 'username',
                    autoCapitalize: false,
                    autoCorrect : false,
                    required    : true
                },
                {
                    xtype       : 'passwordfield',
                    name        : 'password',
                    label       : 'Password',
                    labelAlign  : 'top',
                    placeholder : 'Your password',
                    autoComplete: 'current-password',
                    revealable  : true,
                    required    : true
                },
                {
                    xtype       : 'component',
                    reference   : 'error',
                    cls         : 'rd-login-error',
                    hidden      : true
                },
                {
                    xtype       : 'button',
                    reference   : 'button',
                    cls         : 'rd-login-btn',
                    text        : 'Sign in',
                    handler     : 'onLoginTap',
                    ui          : 'action',
                    disabled    : true
                }
            ]
        },
        {
            xtype   : 'component',
            cls     : 'rd-login-foot',
            html    : 'RADIUSdesk &middot; ' + new Date().getFullYear()
        }
    ]
});
