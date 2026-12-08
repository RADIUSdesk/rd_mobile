// SPDX-FileCopyrightText: 2023 Dirk van der Walt <dirkvanderwalt@gmail.com>
//
// SPDX-License-Identifier: GPL-3.0-or-later

Ext.define('RdMobile.view.radiusGraphs.cntRadiusGraphs', {
    extend  : 'Ext.Container',
    xtype   : 'cntRadiusGraphs',
    controller  : 'vcRadiusGraphs',
    requires	: [
        'RdMobile.view.radiusGraphs.vcRadiusGraphs'
    ],
	initialize: function (){
        const me 	= this;      
        var dd 		= Ext.getApplication().getDashboardData();         
        var tz_id 	= dd.user.timezone_id;       
        var store   = Ext.create(Ext.data.Store,{
            model: 'RdMobile.model.mUserStat',
            proxy: {
                type        : 'ajax',
                format      : 'json',
               // extraParams : { 'username' : me.username, 'type' : me.type, 'span' : me.span, 'timezone_id' : me.timezone_id },
                url         : '/cake4/rd_cake/user-stats/index.json',
                reader      : {
                    type            : 'json',
                    rootProperty    : 'items',
                    messageProperty : 'message'
                }
            },
            listeners   : {
                beforeload  : function(s){
                	console.log("Lekker");
                    me.down('#chrtUsage').setMasked(true); //show the mask
                },
                load        : function(s){
                    me.down('#chrtUsage').setMasked(false);
                },
                metachange : function(store,meta,options) {
                
                	var totalIn     = Ext.ux.bytesToHuman(meta.totalIn);
                    var totalOut    = Ext.ux.bytesToHuman(meta.totalOut);
                    var totalInOut  = Ext.ux.bytesToHuman(meta.totalInOut);
                
                	me.down('#lblMeta').setData({
                		in 		: totalIn,
                		out		: totalOut,
                		total	: totalInOut
                	});
                },
            },
            autoLoad: false   
        });
               
        me.setItems([
        	{
				    xtype : 'toolbar',
				    docked: 'top',
				    items: [
						{ ui: 'normal', iconCls: 'x-fa fa-arrow-left', itemId : 'btnBack'  },
						{
							xtype: 'label',
							html: '|'
						},
						{ ui: 'confirm', iconCls: 'x-fa fa-redo',			itemId : 'btnReload' },
						{ ui: 'normal',  iconCls: 'x-fa fa-calendar', 	itemId : 'btnDate' },
						{
							xtype	: 'label',
							itemId	: 'lblInfo',
							tpl	    : '<div style="color:var(--rd-fg-2);text-align: center;font-size:small">{day}<div style="font-size: xx-small;">{span}</div><div style="font-size: xx-small;">{timezone}</div></div>',
							data	: {}
						},
						{ xtype: 'spacer'},
						{
							xtype	: 'label',
							itemId	: 'lblMeta',
							tpl		: new Ext.XTemplate(
								'<div class="two-columns-grid">',
									'<div class="item-lbl" style="font-size: x-small;padding:0px;">IN :</div>',
									'<div class="item-value" style="font-size: x-small;padding:0px;">{in}</div>',
								'</div>',
								'<div class="two-columns-grid">',
									'<div class="item-lbl" style="font-size: x-small;padding:0px;">OUT :</div>',
									'<div class="item-value" style="font-size: x-small;padding:0px;">{out}</div>',
								'</div>',
								'<div class="two-columns-grid">',
									'<div class="item-lbl" style="font-size: x-small;padding:0px;">TOTAL :</div>',
									'<div class="item-value" style="font-size: x-small;padding:0px;">{total}</div>',
								'</div>'
							),
							data	: {}
						}
				]
		    },
        	{
				itemId	: 'chrtUsage',
				xtype	: 'cartesian',
				colors	: RdMobile.util.Theme.chartColors(),
				background: 'rgba(0,0,0,0)', // 'transparent' is misparsed by Ext charts
				store	: store,
				axes	: [
			        {
			            type        : 'numeric',
			            label       : RdMobile.util.Theme.chartAxisLabel(),
			            style       : RdMobile.util.Theme.chartAxisStyle(),
			            position    : 'left',
			            adjustByMajorUnit: true,
			            grid        : RdMobile.util.Theme.chartGrid(),
			            fields      : ['data_in', 'data_out'],
			            renderer    : function(axis, label, layoutContext) {
			                return Ext.ux.bytesToHuman(label);
			            },
			            minimum: 0
			        }, 
			        {
			            type        : 'category',
			            label       : RdMobile.util.Theme.chartAxisLabel(),
			            style       : RdMobile.util.Theme.chartAxisStyle(),
			            position    : 'bottom',
			            grid        : false,
			            fields      : ['time_unit']
			        }
			   ],
			   series: {
		            type    : 'bar',
		            title   : [ 'Data In', 'Data out' ],
		            xField  : 'time_unit',
		            yField  : ['data_in', 'data_out'],
		            stacked : true,
		            style   : {
		                opacity: 0.80
		            },
		            highlight: RdMobile.util.Theme.chartHighlight()
		        }
			}        
        ]);      
            
        var asDate 	= Ext.create({
		xtype	: 'actionsheet',
		itemId	: 'asDate',
		centered: false,
		title: 'DATE',
		tools: [
		{
		    type: 'close',
		    handler: 'asClose'
		}],
		items: [
			 	{
					xtype: 'radiogroup',
					vertical: false,
					itemId	: 'rgrpSpan',
					height	: 100,
					items: [
						{ label: 'Daily', 	name: 'span', value: 'daily', checked: true },
						{ label: 'Weekly', 	name: 'span', value: 'weekly'},
						{ label: 'Monthly', name: 'span', value: 'monthly' }
					]
				},
				{
				    xtype	: 'datefield',
				    label	: 'Day',
				    itemId  : 'day',
				    format  : 'Y-m-d',
				    value   : new Date()
				},
				{
					xtype	: 'cmbTimezones',
					value	: tz_id
				}					     
			 ]
	 	});	 	
	 	me.add(asDate);
  	}
});
