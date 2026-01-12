var wms_layers = [];

var format_nama_bgn_0 = new ol.format.GeoJSON();
var features_nama_bgn_0 = format_nama_bgn_0.readFeatures(json_nama_bgn_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_nama_bgn_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_nama_bgn_0.addFeatures(features_nama_bgn_0);
var lyr_nama_bgn_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_nama_bgn_0, 
                style: style_nama_bgn_0,
                popuplayertitle: 'nama_bgn',
                interactive: true,
                title: '<img src="styles/legend/nama_bgn_0.png" /> nama_bgn'
            });
var format_DesaIndonesia_1 = new ol.format.GeoJSON();
var features_DesaIndonesia_1 = format_DesaIndonesia_1.readFeatures(json_DesaIndonesia_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaIndonesia_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaIndonesia_1.addFeatures(features_DesaIndonesia_1);
var lyr_DesaIndonesia_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaIndonesia_1, 
                style: style_DesaIndonesia_1,
                popuplayertitle: 'Desa Indonesia',
                interactive: true,
                title: '<img src="styles/legend/DesaIndonesia_1.png" /> Desa Indonesia'
            });
var format_jalandesadendengan_2 = new ol.format.GeoJSON();
var features_jalandesadendengan_2 = format_jalandesadendengan_2.readFeatures(json_jalandesadendengan_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jalandesadendengan_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jalandesadendengan_2.addFeatures(features_jalandesadendengan_2);
var lyr_jalandesadendengan_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jalandesadendengan_2, 
                style: style_jalandesadendengan_2,
                popuplayertitle: 'jalan desa dendengan',
                interactive: true,
                title: '<img src="styles/legend/jalandesadendengan_2.png" /> jalan desa dendengan'
            });

lyr_nama_bgn_0.setVisible(true);lyr_DesaIndonesia_1.setVisible(true);lyr_jalandesadendengan_2.setVisible(true);
var layersList = [lyr_nama_bgn_0,lyr_DesaIndonesia_1,lyr_jalandesadendengan_2];
lyr_nama_bgn_0.set('fieldAliases', {'id': 'id', 'nama_bgn': 'nama_bgn', 'foto': 'foto', });
lyr_DesaIndonesia_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'KD_PROV': 'KD_PROV', 'KD_KABKOTA': 'KD_KABKOTA', 'KD_KEC': 'KD_KEC', 'KD_DESA': 'KD_DESA', 'NM_PROV': 'NM_PROV', 'NM_KABKOTA': 'NM_KABKOTA', 'NM_KEC': 'NM_KEC', 'NM_DESA': 'NM_DESA', 'LUAS_DESA': 'LUAS_DESA', });
lyr_jalandesadendengan_2.set('fieldAliases', {'id': 'id', 'nama_jalan': 'nama_jalan', 'ket': 'ket', });
lyr_nama_bgn_0.set('fieldImages', {'id': 'TextEdit', 'nama_bgn': 'TextEdit', 'foto': 'ExternalResource', });
lyr_DesaIndonesia_1.set('fieldImages', {'OBJECTID': 'TextEdit', 'KD_PROV': 'TextEdit', 'KD_KABKOTA': 'TextEdit', 'KD_KEC': 'TextEdit', 'KD_DESA': 'TextEdit', 'NM_PROV': 'TextEdit', 'NM_KABKOTA': 'TextEdit', 'NM_KEC': 'TextEdit', 'NM_DESA': 'TextEdit', 'LUAS_DESA': 'TextEdit', });
lyr_jalandesadendengan_2.set('fieldImages', {'id': '', 'nama_jalan': '', 'ket': '', });
lyr_nama_bgn_0.set('fieldLabels', {'id': 'no label', 'nama_bgn': 'no label', 'foto': 'no label', });
lyr_DesaIndonesia_1.set('fieldLabels', {'OBJECTID': 'no label', 'KD_PROV': 'no label', 'KD_KABKOTA': 'no label', 'KD_KEC': 'no label', 'KD_DESA': 'no label', 'NM_PROV': 'no label', 'NM_KABKOTA': 'no label', 'NM_KEC': 'no label', 'NM_DESA': 'no label', 'LUAS_DESA': 'no label', });
lyr_jalandesadendengan_2.set('fieldLabels', {'id': 'no label', 'nama_jalan': 'no label', 'ket': 'no label', });
lyr_jalandesadendengan_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});