// SPDX-FileCopyrightText: 2023 Dirk van der Walt <dirkvanderwalt@gmail.com>
//
// SPDX-License-Identifier: GPL-3.0-or-later

Ext.define('RdMobile.view.profiles.vcProfileEditSimple', {
    extend  : 'Ext.app.ViewController',
    alias   : 'controller.vcProfileEditSimple',
     config : {
        urlViewProfile   : '/cake4/rd_cake/profiles/simple_view.json',
        urlEditProfile   : '/cake4/rd_cake/profiles/simple_edit.json'
    },
    init: function() {
        var me = this;
    },
    onSubmit : function(btn){   
    	var me 	= this;
    	var store = me.getView().grid.getStore();    	
    	if(btn.up('formpanel').validate()){    	
    		btn.up('formpanel').submit({
                clientValidation    : true,
                url                 : me.getUrlEditProfile(),
                waitMsg				: 'Edit Profile',
                success: function(form, result) {
            	    form.close();
            	    store.reload();        
                },
                failure: function(form, result) {
                    RdMobile.util.Errors.formFailure(form, result);
                }
            });    	
    	}
    },
    loadProfileContent: function(){ 
        var me          = this;
        var profile_id  = me.getView().profile_id;
        Ext.Ajax.request({
			url		: me.getUrlViewProfile(),
			method	: 'get',
		  	params	: {profile_id : profile_id},
		  	success: function(response) {
		  		var jsonData	= Ext.JSON.decode(response.responseText);
        		if(jsonData.success){
				    me.getView().setValues(jsonData.data);       
        		}
		  	},
		  	failure: function(response) {
				RdMobile.util.Errors.ajaxFailed(response, 'Could not load data');
			}
		});
    }
});
