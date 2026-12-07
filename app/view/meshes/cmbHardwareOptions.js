// SPDX-FileCopyrightText: 2023 Dirk van der Walt <dirkvanderwalt@gmail.com>
//
// SPDX-License-Identifier: GPL-3.0-or-later

Ext.define('RdMobile.view.meshes.cmbHardwareOptions', {
    extend          : 'Ext.field.ComboBox',
    alias           : 'widget.cmbHardwareOptions',
    label      		: 'Hardware Model',
    valueField      : 'id',
    displayField    : 'name',
    itemId          : 'hardware',
    name            : 'hardware',
    id_field        : 'fw_id',
    required		: true,
	errorTarget		: 'under',
    itemTpl         : Ext.create('Ext.XTemplate',
       '<div style="width:250px;padding:10px;border-radius:3px;border:1px solid var(--rd-line-strong);background:var(--rd-surface-2);">',
		'<img src="/cake4/rd_cake/img/hardwares/{photo_file_name}" alt="Hardware Model" style="float:right;width:42px;height:42px;">',
        '<div>',
            '<span style="font-weight:bold;font-size:16px;">{vendor}</span>',
       	    '<span style="font-size: 14px;color: var(--rd-fg);">   {model}</span>',
        '</div>',
        "<tpl if='radios == \"3\"'>",
            '<div style="color: var(--rd-accent-ink);"><i class="fa fa-wifi fa-1x"></i> Tri Radio</div>',
        '</tpl>',
        "<tpl if='radios == \"2\"'>",
            '<div style="color: var(--rd-accent);"><i class="fa fa-wifi fa-1x"></i> Dual Radio</div>',
        '</tpl>',
        "<tpl if='radios == \"1\"'>",
            '<div style="color: var(--rd-ok);"><i class="fa fa-wifi fa-1x"></i> Single Radio</div>',
        '</tpl>',
        "<tpl if='radios == \"0\"'>",
            '<div style="color: var(--rd-warn);"><i class="fa fa-exclamation-circle fa-1x"></i> No Radio</div>',
        '</tpl>',
        '</div>'
    ),
    initialize: function () {
        var me      = this;
        var s       = Ext.create('Ext.data.Store', {
            fields: ['id', 'name','radios','vendor','model','device_type'],
            proxy: {
                    type    : 'ajax',
                    format  : 'json',
                    batchActions: true,
                    url     : '/cake4/rd_cake/hardwares/meshes_list.json',
                    extraParams : {
                        id: me.id_field
                    },
                    reader: {
                        type: 'json',
                        rootProperty: 'items',
                        messageProperty: 'message'
                    }
            },
            autoLoad: true
        });
        me.setStore(s);
        me.callParent(arguments);
    }
});
