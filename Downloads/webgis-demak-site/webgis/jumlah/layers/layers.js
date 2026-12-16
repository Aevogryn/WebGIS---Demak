var wms_layers = [];
var baseLayer = new ol.layer.Group({
    'title': '',
    layers: [
new ol.layer.Tile({
    'title': 'OSM',
    'type': 'base',
    source: new ol.source.OSM()
})
]
});
var format_Kecamatan_demak_jumlah_0 = new ol.format.GeoJSON();
var features_Kecamatan_demak_jumlah_0 = format_Kecamatan_demak_jumlah_0.readFeatures(json_Kecamatan_demak_jumlah_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Kecamatan_demak_jumlah_0 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_Kecamatan_demak_jumlah_0.addFeatures(features_Kecamatan_demak_jumlah_0);var lyr_Kecamatan_demak_jumlah_0 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_Kecamatan_demak_jumlah_0, 
                style: style_Kecamatan_demak_jumlah_0,
    title: 'Kecamatan_demak_jumlah<br />\
    <img src="styles/legend/Kecamatan_demak_jumlah_0_0.png" /> Rendah<br />\
    <img src="styles/legend/Kecamatan_demak_jumlah_0_1.png" /> Sedang<br />\
    <img src="styles/legend/Kecamatan_demak_jumlah_0_2.png" /> Tinggi<br />'
        });

lyr_Kecamatan_demak_jumlah_0.setVisible(true);
var layersList = [baseLayer,lyr_Kecamatan_demak_jumlah_0];
lyr_Kecamatan_demak_jumlah_0.set('fieldAliases', {'NAMOBJ': 'Kecamatan', 'Data_Faskes_Demak_BPS_RS': 'Rumah sakit', 'Data_Faskes_Demak_BPS_PUSKESMAS': 'Puskesmas', 'Data_Faskes_Demak_BPS_PUSTU': 'Puskesmas Pembantu', 'Data_Faskes_Demak_BPS_APOTEK': 'Apotek', 'Data_Faskes_Demak_BPS_KLINIK_UT': 'Klinik utama', 'Data_Faskes_Demak_BPS_BALAI_KES': 'Balai kesehatan', 'Data_Faskes_Demak_BPS_KLINIK_PR': 'Klinik pratama', 'Data_Faskes_Demak_BPS_FASKES_INTI': 'Sarana kesehatan inti (desa/kel.)', 'Data_Faskes_Demak_BPS_RASIO_10RB': 'Rasio 10rb Peduduk', });
lyr_Kecamatan_demak_jumlah_0.set('fieldImages', {'NAMOBJ': 'TextEdit', 'Data_Faskes_Demak_BPS_RS': 'TextEdit', 'Data_Faskes_Demak_BPS_PUSKESMAS': 'TextEdit', 'Data_Faskes_Demak_BPS_PUSTU': 'TextEdit', 'Data_Faskes_Demak_BPS_APOTEK': 'Hidden', 'Data_Faskes_Demak_BPS_KLINIK_UT': 'TextEdit', 'Data_Faskes_Demak_BPS_BALAI_KES': 'TextEdit', 'Data_Faskes_Demak_BPS_KLINIK_PR': 'TextEdit', 'Data_Faskes_Demak_BPS_FASKES_INTI': 'TextEdit', 'Data_Faskes_Demak_BPS_RASIO_10RB': 'Hidden', });
lyr_Kecamatan_demak_jumlah_0.set('fieldLabels', {'NAMOBJ': 'inline label', 'Data_Faskes_Demak_BPS_RS': 'inline label', 'Data_Faskes_Demak_BPS_PUSKESMAS': 'inline label', 'Data_Faskes_Demak_BPS_PUSTU': 'inline label', 'Data_Faskes_Demak_BPS_APOTEK': 'inline label', 'Data_Faskes_Demak_BPS_KLINIK_UT': 'inline label', 'Data_Faskes_Demak_BPS_BALAI_KES': 'inline label', 'Data_Faskes_Demak_BPS_KLINIK_PR': 'inline label', 'Data_Faskes_Demak_BPS_FASKES_INTI': 'inline label', 'Data_Faskes_Demak_BPS_RASIO_10RB': 'inline label', });
lyr_Kecamatan_demak_jumlah_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});