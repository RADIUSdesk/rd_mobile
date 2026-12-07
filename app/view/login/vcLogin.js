// SPDX-FileCopyrightText: 2023 Dirk van der Walt <dirkvanderwalt@gmail.com>
//
// SPDX-License-Identifier: GPL-3.0-or-later

Ext.define('RdMobile.view.login.vcLogin', {
    extend  : 'Ext.app.ViewController',
    alias   : 'controller.vcLogin',
    init    : function() {
        this.callParent(arguments);
    },
    listen  : {
         component: {
             'cntLogin textfield': {
                 change: 'testForm',
                 action: 'onFieldAction'
             }
         }
    },
    
    testForm: function(field,newValue, oldValue, eOpts){
        var me      = this;
        var form    = me.lookup('form');
        var button  = me.lookup('button');
        me.showError(null);
        button.setDisabled(!me.canSubmit());
    },

    // Material treats an untouched required field as valid, so also insist
    // that both fields have a value.
    canSubmit: function(){
        var form    = this.lookup('form');
        var values  = form.getValues();
        return form.isValid() && !Ext.isEmpty(values.username) && !Ext.isEmpty(values.password);
    },

    // Enter in either field submits once both fields are filled in.
    onFieldAction: function(){
        var me = this;
        if(me.canSubmit() && !me.busy){
            me.onLoginTap();
        }
    },

    showError: function(msg){
        var el = this.lookup('error');
        if(!el){
            return;
        }
        if(msg){
            el.setHtml('<i class="x-fa fa-exclamation-circle"></i> ' + Ext.htmlEncode(msg));
            el.show();
        }else{
            el.hide();
        }
    },

    setBusy: function(busy){
        var me      = this;
        var button  = me.lookup('button');
        me.busy     = busy;
        button.setDisabled(busy);
        button.setText(busy ? 'Signing in\u2026' : 'Sign in');
        button.setIconCls(busy ? 'x-fa fa-circle-notch fa-spin' : null);
    },

    onLoginTap: function() {
        var me      = this;
        var form    = me.lookup('form');
        var values  = form.getValues();
        form.clearErrors();
        me.showError(null);
        me.setBusy(true);

        RdMobile.model.mSession.login(values.username, values.password)
            .then(function(session) {
                me.fireEvent('login', session.data);
            })
            .catch(function(obj) {
                console.log(obj);
                var msg = 'Sign in failed. Check your username and password.';
                if(typeof obj === 'number'){
                    msg = 'Could not reach the server. Check your connection and try again.';
                }else if(obj && Ext.isString(obj.message)){
                    msg = obj.message;
                }else if(obj && obj.message && Ext.isString(obj.message.message)){
                    msg = obj.message.message;
                }
                me.showError(msg);
            })
            .then(function() {
                if(!me.destroyed){
                    me.setBusy(false);
                }
            });
    }
});
