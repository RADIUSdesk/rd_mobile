// SPDX-FileCopyrightText: 2023 Dirk van der Walt <dirkvanderwalt@gmail.com>
//
// SPDX-License-Identifier: GPL-3.0-or-later

Ext.define('RdMobile.view.aps.vcApProfileAdd', {
    extend  : 'Ext.app.ViewController',
    alias   : 'controller.vcApProfileAdd',
    config : {
        urlAdd  : '/cake4/rd_cake/ap-profiles/add.json'
    },
    onSubmit : function(btn){   
    	var me 		= this;
    	var store 	= me.getView().grid.getStore();  	
    	if(btn.up('formpanel').validate()){    	
    		btn.up('formpanel').submit({
                clientValidation    : true,
                url                 : me.getUrlAdd(),
                waitMsg				: 'Add AP Profile',
                success: function(form, result) {
            	    form.close();
            	    store.reload();        
                },
                failure: function(form,result ) {
                	RdMobile.util.Errors.formFailure(form, result);          
                }
            });    	
    	}else{
    		console.log("Form does not validate");
    	}
    }
});
