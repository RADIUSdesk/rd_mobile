// SPDX-FileCopyrightText: 2023 Dirk van der Walt <dirkvanderwalt@gmail.com>
//
// SPDX-License-Identifier: GPL-3.0-or-later

Ext.define('RdMobile.view.meshes.cntViewNodeHardware', {
    extend  : 'Ext.Container',
    xtype   : 'cntViewNodeHardware',
    config  : {
        n: undefined
    },
    requires	: [
    ],
    padding	: 14,
    cls		: 'grid-widgetcell-rd',
	items	: [
		{
			xtype	: 'container',
			itemId	: 'cntInfo',
			tpl		: new Ext.XTemplate(
				'<tpl if="gateway==\'yes\'">',
            			'<div class="item-main" style="color:var(--rd-accent-ink);">', //var(--rd-accent-ink); border: 1px solid var(--rd-line-strong);
            	'<tpl else>',
            			'<div class="item-main" style="color:var(--rd-fg-3);font-style:italic;">',
            	'</tpl>',
					"<tpl if='reboot_flag == \"1\"'>",
						'<i class="fa fa-power-off" style="color:var(--rd-warn);"></i>  ',
					'</tpl>',	
					'{name}',
					"<tpl if='wbw_active'>",
						' (<i class="fa fa-wifi" style="color:var(--rd-fg);"></i>)',
					'</tpl>',
				'</div>',
				'<div class="two-columns-grid">',
					'<div class="item-value" style="text-align:right;color:var(--rd-accent-ink);"><i class="fa fa-sitemap fa-1x"></i> {mesh}</div>',	
					'<div class="item-value" style="color:var(--rd-accent-ink);"><i class="fa fa-cogs fa-1x"></i> ',
						"<tpl if='config_state == \"never\"'>",
							'<span class="clr-orange">Never Before</span>',
						'</tpl>',
						"<tpl if='config_state == \"up\"'>",
							'<span class="clr-green">{config_fetched_human}</span>',
						'</tpl>',
						"<tpl if='config_state == \"down\"'>",
							'<span class="clr-grey-dark">{config_fetched_human}</span>',
						'</tpl>',
					'</div>',				
				'</div>',
				'<div class="two-columns-grid">',
					'<div class="item-lbl"><i class="fa fa-heartbeat fa-1x"></i> Heartbeat :</div>',
					'<tpl if="[Ext.ux.isRecent(last_contact_human)]==\'green\'">',
						'<div class="item-value clr-green">{last_contact_human}</div>',
					'<tpl else>',
						'<div class="item-value clr-orange">{last_contact_human}</div>',
					'</tpl>',
				'</div>'
			),
			data 	: {},
		},
		{
			xtype	: 'container',
			layout	: {
				type	: 'hbox',
				pack	: 'center'
			},
			items	: [
				{ 
					xtype	: 'label',
					padding	: 5,
					html	: '<div class="item-lbl" style="text-align:right;">Last 24 Hours :</div>',
					flex	: 1	
				},
				{
					xtype	: 'container',
					padding	: '5 0 5 5',
					flex	: 1,
					layout	: {
						type	: 'hbox',
						align	: 'start',
						pack	: 'start'
					},				
					items	: [
						{
							xtype	: 'sparklinepie',
							itemId	: 'sklPie',
							width	: 25,
							height	: 20,
							values	: [],
							sliceColors : [ '#2fa866', '#d9483d' ], // ok / bad: mid tones that read on light and dark (canvas, so no CSS vars)
						},
						{					
							xtype	: 'sparklinebar',
							values	: [],
							width	: 200,
							height	: 20,
							barWidth: 0.7,
							barSpacing  : 0,
							hidden	: false,
							flex	: 1,
							itemId	: 'sklBar',
							colorMap: {
								":8": "#d9483d",
								"9:": "#2fa866"
							}
						}						
					]
				}	
			]		
		}
				
	],
	height	: 130,
	margin  : 12
});
