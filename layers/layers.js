var wms_layers = [];


        var lyr_Positronnolabels_0 = new ol.layer.Tile({
            'title': 'Positron [no labels]',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://cartodb.com/basemaps/">Map tiles by CartoDB, under CC BY 4.0. Data by OpenStreetMap, under ODbL.</a>',
                url: 'https://a.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}.png'
            })
        });
var format_kecamatan_genteng_ar_1 = new ol.format.GeoJSON();
var features_kecamatan_genteng_ar_1 = format_kecamatan_genteng_ar_1.readFeatures(json_kecamatan_genteng_ar_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_kecamatan_genteng_ar_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_kecamatan_genteng_ar_1.addFeatures(features_kecamatan_genteng_ar_1);
var lyr_kecamatan_genteng_ar_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_kecamatan_genteng_ar_1, 
                style: style_kecamatan_genteng_ar_1,
                popuplayertitle: 'kecamatan_genteng_ar',
                interactive: false,
    title: 'kecamatan_genteng_ar<br />\
    <img src="styles/legend/kecamatan_genteng_ar_1_0.png" /> Embong Kaliasin<br />\
    <img src="styles/legend/kecamatan_genteng_ar_1_1.png" /> Genteng<br />\
    <img src="styles/legend/kecamatan_genteng_ar_1_2.png" /> Kapasari<br />\
    <img src="styles/legend/kecamatan_genteng_ar_1_3.png" /> Ketabang<br />\
    <img src="styles/legend/kecamatan_genteng_ar_1_4.png" /> Peneleh<br />' });
var format_AreaTerjangkau_2 = new ol.format.GeoJSON();
var features_AreaTerjangkau_2 = format_AreaTerjangkau_2.readFeatures(json_AreaTerjangkau_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AreaTerjangkau_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AreaTerjangkau_2.addFeatures(features_AreaTerjangkau_2);
var lyr_AreaTerjangkau_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AreaTerjangkau_2, 
                style: style_AreaTerjangkau_2,
                popuplayertitle: 'Area Terjangkau',
                interactive: true,
                title: '<img src="styles/legend/AreaTerjangkau_2.png" /> Area Terjangkau'
            });
var format_JaringanJalan_3 = new ol.format.GeoJSON();
var features_JaringanJalan_3 = format_JaringanJalan_3.readFeatures(json_JaringanJalan_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JaringanJalan_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JaringanJalan_3.addFeatures(features_JaringanJalan_3);
var lyr_JaringanJalan_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JaringanJalan_3, 
                style: style_JaringanJalan_3,
                popuplayertitle: 'Jaringan Jalan',
                interactive: false,
                title: '<img src="styles/legend/JaringanJalan_3.png" /> Jaringan Jalan'
            });
var format_Halte_4 = new ol.format.GeoJSON();
var features_Halte_4 = format_Halte_4.readFeatures(json_Halte_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Halte_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Halte_4.addFeatures(features_Halte_4);
var lyr_Halte_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Halte_4, 
                style: style_Halte_4,
                popuplayertitle: 'Halte',
                interactive: true,
                title: '<img src="styles/legend/Halte_4.png" /> Halte'
            });

lyr_Positronnolabels_0.setVisible(true);lyr_kecamatan_genteng_ar_1.setVisible(true);lyr_AreaTerjangkau_2.setVisible(true);lyr_JaringanJalan_3.setVisible(true);lyr_Halte_4.setVisible(true);
var layersList = [lyr_Positronnolabels_0,lyr_kecamatan_genteng_ar_1,lyr_AreaTerjangkau_2,lyr_JaringanJalan_3,lyr_Halte_4];
lyr_kecamatan_genteng_ar_1.set('fieldAliases', {'full_id': 'full_id', 'Kecamatan': 'Kecamatan', 'Kelurahan': 'Kelurahan', 'LUAS': 'LUAS', 'sum LUAS': 'sum LUAS', });
lyr_AreaTerjangkau_2.set('fieldAliases', {'Nama_Halte': 'Nama_Halte', 'full_id': 'full_id', 'Kecamatan': 'Kecamatan', 'Kelurahan': 'Kelurahan', 'PERSENTASE TERJANGKAU': 'PERSENTASE TERJANGKAU', 'PERSENTASE TIDAK TERJANGKAU': 'PERSENTASE TIDAK TERJANGKAU', 'Foto': 'Foto', 'LUAS TERJANGKAU': 'LUAS TERJANGKAU', });
lyr_JaringanJalan_3.set('fieldAliases', {'fid': 'fid', 'osm_id': 'osm_id', 'bridge': 'bridge', 'tunnel': 'tunnel', 'width': 'width', 'highway': 'highway', 'surface': 'surface', 'railway': 'railway', 'layer': 'layer', 'oneway': 'oneway', 'name': 'name', 'smoothness': 'smoothness', });
lyr_Halte_4.set('fieldAliases', {'Nama_Halte': 'Nama_Halte', 'Keterangan': 'Keterangan', 'Sumber': 'Sumber', });
lyr_kecamatan_genteng_ar_1.set('fieldImages', {'full_id': 'TextEdit', 'Kecamatan': 'TextEdit', 'Kelurahan': 'TextEdit', 'LUAS': 'TextEdit', 'sum LUAS': 'TextEdit', });
lyr_AreaTerjangkau_2.set('fieldImages', {'Nama_Halte': 'TextEdit', 'full_id': 'TextEdit', 'Kecamatan': 'TextEdit', 'Kelurahan': 'TextEdit', 'PERSENTASE TERJANGKAU': 'TextEdit', 'PERSENTASE TIDAK TERJANGKAU': 'TextEdit', 'Foto': 'ExternalResource', 'LUAS TERJANGKAU': 'TextEdit', });
lyr_JaringanJalan_3.set('fieldImages', {'fid': 'TextEdit', 'osm_id': 'TextEdit', 'bridge': 'TextEdit', 'tunnel': 'TextEdit', 'width': 'TextEdit', 'highway': 'TextEdit', 'surface': 'TextEdit', 'railway': 'TextEdit', 'layer': 'TextEdit', 'oneway': 'TextEdit', 'name': 'TextEdit', 'smoothness': 'TextEdit', });
lyr_Halte_4.set('fieldImages', {'Nama_Halte': 'TextEdit', 'Keterangan': 'TextEdit', 'Sumber': 'TextEdit', });
lyr_kecamatan_genteng_ar_1.set('fieldLabels', {'full_id': 'no label', 'Kecamatan': 'no label', 'Kelurahan': 'no label', 'LUAS': 'no label', 'sum LUAS': 'no label', });
lyr_AreaTerjangkau_2.set('fieldLabels', {'Nama_Halte': 'inline label - always visible', 'full_id': 'hidden field', 'Kecamatan': 'inline label - always visible', 'Kelurahan': 'inline label - always visible', 'PERSENTASE TERJANGKAU': 'inline label - always visible', 'PERSENTASE TIDAK TERJANGKAU': 'inline label - always visible', 'Foto': 'no label', 'LUAS TERJANGKAU': 'inline label - always visible', });
lyr_JaringanJalan_3.set('fieldLabels', {'fid': 'no label', 'osm_id': 'no label', 'bridge': 'no label', 'tunnel': 'no label', 'width': 'no label', 'highway': 'no label', 'surface': 'no label', 'railway': 'no label', 'layer': 'no label', 'oneway': 'no label', 'name': 'no label', 'smoothness': 'no label', });
lyr_Halte_4.set('fieldLabels', {'Nama_Halte': 'hidden field', 'Keterangan': 'hidden field', 'Sumber': 'hidden field', });
lyr_Halte_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});