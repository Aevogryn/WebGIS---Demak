var wms_layers = [];
var baseLayer = new ol.layer.Group({
    'title': 'Peta dasar',
    layers: [
new ol.layer.Tile({
    'title': 'Esri Street',
    'type': 'base',
    visible: false,
    source: new ol.source.XYZ({
        url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
        attributions: [new ol.Attribution({html: 'Tiles &copy; Esri'})]
    })
}),
new ol.layer.Tile({
    'title': 'Esri Satelit',
    'type': 'base',
    visible: false,
    source: new ol.source.XYZ({
        url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
        attributions: [new ol.Attribution({html: 'Tiles &copy; Esri'})]
    })
}),
new ol.layer.Tile({
    'title': 'OpenStreetMap',
    'type': 'base',
    source: new ol.source.XYZ({
        url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
        attributions: [new ol.Attribution({html: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'})]
    })
})
]
});
var format_Kecamatan_Demak_Jumlah_0 = new ol.format.GeoJSON();
var features_Kecamatan_Demak_Jumlah_0 = format_Kecamatan_Demak_Jumlah_0.readFeatures(json_Kecamatan_Demak_Jumlah_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Kecamatan_Demak_Jumlah_0 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_Kecamatan_Demak_Jumlah_0.addFeatures(features_Kecamatan_Demak_Jumlah_0);var lyr_Kecamatan_Demak_Jumlah_0 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_Kecamatan_Demak_Jumlah_0, 
                style: style_Kecamatan_Demak_Jumlah_0,
    title: 'Kecamatan_Demak_Jumlah<br />\
    <img src="styles/legend/Kecamatan_Demak_Jumlah_0_0.png" /> Rendah<br />\
    <img src="styles/legend/Kecamatan_Demak_Jumlah_0_1.png" /> Sedang<br />\
    <img src="styles/legend/Kecamatan_Demak_Jumlah_0_2.png" /> Tinggi<br />'
        });var format_Kecamatan_Demak_1 = new ol.format.GeoJSON();
var features_Kecamatan_Demak_1 = format_Kecamatan_Demak_1.readFeatures(json_Kecamatan_Demak_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Kecamatan_Demak_1 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_Kecamatan_Demak_1.addFeatures(features_Kecamatan_Demak_1);var lyr_Kecamatan_Demak_1 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_Kecamatan_Demak_1, 
                style: style_Kecamatan_Demak_1,
    title: 'Kecamatan_Demak<br />\
    <img src="styles/legend/Kecamatan_Demak_1_0.png" /> Rendah<br />\
    <img src="styles/legend/Kecamatan_Demak_1_1.png" /> Sedang<br />\
    <img src="styles/legend/Kecamatan_Demak_1_2.png" /> Tinggi<br />'
        });

lyr_Kecamatan_Demak_Jumlah_0.setVisible(true);lyr_Kecamatan_Demak_1.setVisible(true);
var layersList = [baseLayer,lyr_Kecamatan_Demak_Jumlah_0,lyr_Kecamatan_Demak_1];
lyr_Kecamatan_Demak_Jumlah_0.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', 'LasSync': 'LasSync', 'orig_ogc_f': 'orig_ogc_f', 'KEC_UP': 'KEC_UP', 'KEC_JOIN': 'KEC_JOIN', 'Data_Faskes_Demak_BPS_RS': 'Data_Faskes_Demak_BPS_RS', 'Data_Faskes_Demak_BPS_PUSKESMAS': 'Data_Faskes_Demak_BPS_PUSKESMAS', 'Data_Faskes_Demak_BPS_PUSTU': 'Data_Faskes_Demak_BPS_PUSTU', 'Data_Faskes_Demak_BPS_APOTEK': 'Data_Faskes_Demak_BPS_APOTEK', 'Data_Faskes_Demak_BPS_KLINIK_UT': 'Data_Faskes_Demak_BPS_KLINIK_UT', 'Data_Faskes_Demak_BPS_BALAI_KES': 'Data_Faskes_Demak_BPS_BALAI_KES', 'Data_Faskes_Demak_BPS_KLINIK_PR': 'Data_Faskes_Demak_BPS_KLINIK_PR', 'Data_Faskes_Demak_BPS_TOTAL': 'Data_Faskes_Demak_BPS_TOTAL', 'Data_Faskes_Demak_BPS_FASKES_INTI': 'Data_Faskes_Demak_BPS_FASKES_INTI', 'Data_Faskes_Demak_BPS_PENDUDUK_2020': 'Data_Faskes_Demak_BPS_PENDUDUK_2020', 'Data_Faskes_Demak_BPS_RASIO_10RB': 'Data_Faskes_Demak_BPS_RASIO_10RB', 'KEC_FIX': 'KEC_FIX', });
lyr_Kecamatan_Demak_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', 'LasSync': 'LasSync', 'orig_ogc_f': 'orig_ogc_f', 'KEC_UP': 'KEC_UP', 'KEC_JOIN': 'KEC_JOIN', 'Data_Faskes_Demak_BPS_RS': 'Data_Faskes_Demak_BPS_RS', 'Data_Faskes_Demak_BPS_PUSKESMAS': 'Data_Faskes_Demak_BPS_PUSKESMAS', 'Data_Faskes_Demak_BPS_PUSTU': 'Data_Faskes_Demak_BPS_PUSTU', 'Data_Faskes_Demak_BPS_APOTEK': 'Data_Faskes_Demak_BPS_APOTEK', 'Data_Faskes_Demak_BPS_KLINIK_UT': 'Data_Faskes_Demak_BPS_KLINIK_UT', 'Data_Faskes_Demak_BPS_BALAI_KES': 'Data_Faskes_Demak_BPS_BALAI_KES', 'Data_Faskes_Demak_BPS_KLINIK_PR': 'Data_Faskes_Demak_BPS_KLINIK_PR', 'Data_Faskes_Demak_BPS_TOTAL': 'Data_Faskes_Demak_BPS_TOTAL', 'Data_Faskes_Demak_BPS_FASKES_INTI': 'Data_Faskes_Demak_BPS_FASKES_INTI', 'Data_Faskes_Demak_BPS_PENDUDUK_2020': 'Data_Faskes_Demak_BPS_PENDUDUK_2020', 'Data_Faskes_Demak_BPS_RASIO_10RB': 'Data_Faskes_Demak_BPS_RASIO_10RB', 'Penduduk_Demak_2026_PENDUDUK_2026': 'Penduduk_Demak_2026_PENDUDUK_2026', 'Penduduk_Demak_2026_LAJU_TUMBUH': 'Penduduk_Demak_2026_LAJU_TUMBUH', 'Penduduk_Demak_2026_PERSEN_PEND': 'Penduduk_Demak_2026_PERSEN_PEND', 'Penduduk_Demak_2026_KEPADATAN': 'Penduduk_Demak_2026_KEPADATAN', 'Penduduk_Demak_2026_RASIO_JK': 'Penduduk_Demak_2026_RASIO_JK', 'KEC_FIX': 'KEC_FIX', 'RASIO_2026': 'RASIO_2026', });
lyr_Kecamatan_Demak_Jumlah_0.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDPBPS': 'TextEdit', 'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'LUASWH': 'TextEdit', 'TIPADM': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADKC': 'TextEdit', 'WIADKK': 'TextEdit', 'WIADPR': 'TextEdit', 'WIADKD': 'TextEdit', 'UUPP': 'TextEdit', 'LasSync': 'TextEdit', 'orig_ogc_f': 'TextEdit', 'KEC_UP': 'TextEdit', 'KEC_JOIN': 'TextEdit', 'Data_Faskes_Demak_BPS_RS': 'TextEdit', 'Data_Faskes_Demak_BPS_PUSKESMAS': 'TextEdit', 'Data_Faskes_Demak_BPS_PUSTU': 'TextEdit', 'Data_Faskes_Demak_BPS_APOTEK': 'TextEdit', 'Data_Faskes_Demak_BPS_KLINIK_UT': 'TextEdit', 'Data_Faskes_Demak_BPS_BALAI_KES': 'TextEdit', 'Data_Faskes_Demak_BPS_KLINIK_PR': 'TextEdit', 'Data_Faskes_Demak_BPS_TOTAL': 'TextEdit', 'Data_Faskes_Demak_BPS_FASKES_INTI': 'TextEdit', 'Data_Faskes_Demak_BPS_PENDUDUK_2020': 'TextEdit', 'Data_Faskes_Demak_BPS_RASIO_10RB': 'TextEdit', 'KEC_FIX': 'TextEdit', });
lyr_Kecamatan_Demak_1.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDPBPS': 'TextEdit', 'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'LUASWH': 'TextEdit', 'TIPADM': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADKC': 'TextEdit', 'WIADKK': 'TextEdit', 'WIADPR': 'TextEdit', 'WIADKD': 'TextEdit', 'UUPP': 'TextEdit', 'LasSync': 'TextEdit', 'orig_ogc_f': 'TextEdit', 'KEC_UP': 'TextEdit', 'KEC_JOIN': 'TextEdit', 'Data_Faskes_Demak_BPS_RS': 'TextEdit', 'Data_Faskes_Demak_BPS_PUSKESMAS': 'TextEdit', 'Data_Faskes_Demak_BPS_PUSTU': 'TextEdit', 'Data_Faskes_Demak_BPS_APOTEK': 'TextEdit', 'Data_Faskes_Demak_BPS_KLINIK_UT': 'TextEdit', 'Data_Faskes_Demak_BPS_BALAI_KES': 'TextEdit', 'Data_Faskes_Demak_BPS_KLINIK_PR': 'TextEdit', 'Data_Faskes_Demak_BPS_TOTAL': 'TextEdit', 'Data_Faskes_Demak_BPS_FASKES_INTI': 'TextEdit', 'Data_Faskes_Demak_BPS_PENDUDUK_2020': 'TextEdit', 'Data_Faskes_Demak_BPS_RASIO_10RB': 'TextEdit', 'Penduduk_Demak_2026_PENDUDUK_2026': 'TextEdit', 'Penduduk_Demak_2026_LAJU_TUMBUH': 'TextEdit', 'Penduduk_Demak_2026_PERSEN_PEND': 'TextEdit', 'Penduduk_Demak_2026_KEPADATAN': 'TextEdit', 'Penduduk_Demak_2026_RASIO_JK': 'TextEdit', 'KEC_FIX': 'TextEdit', 'RASIO_2026': 'TextEdit', });
lyr_Kecamatan_Demak_Jumlah_0.set('fieldLabels', {'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'UUPP': 'no label', 'LasSync': 'no label', 'orig_ogc_f': 'no label', 'KEC_UP': 'no label', 'KEC_JOIN': 'no label', 'Data_Faskes_Demak_BPS_RS': 'no label', 'Data_Faskes_Demak_BPS_PUSKESMAS': 'no label', 'Data_Faskes_Demak_BPS_PUSTU': 'no label', 'Data_Faskes_Demak_BPS_APOTEK': 'no label', 'Data_Faskes_Demak_BPS_KLINIK_UT': 'no label', 'Data_Faskes_Demak_BPS_BALAI_KES': 'no label', 'Data_Faskes_Demak_BPS_KLINIK_PR': 'no label', 'Data_Faskes_Demak_BPS_TOTAL': 'no label', 'Data_Faskes_Demak_BPS_FASKES_INTI': 'no label', 'Data_Faskes_Demak_BPS_PENDUDUK_2020': 'no label', 'Data_Faskes_Demak_BPS_RASIO_10RB': 'inline label', 'KEC_FIX': 'inline label', });
lyr_Kecamatan_Demak_1.set('fieldLabels', {'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'UUPP': 'no label', 'LasSync': 'no label', 'orig_ogc_f': 'no label', 'KEC_UP': 'no label', 'KEC_JOIN': 'no label', 'Data_Faskes_Demak_BPS_RS': 'no label', 'Data_Faskes_Demak_BPS_PUSKESMAS': 'no label', 'Data_Faskes_Demak_BPS_PUSTU': 'no label', 'Data_Faskes_Demak_BPS_APOTEK': 'no label', 'Data_Faskes_Demak_BPS_KLINIK_UT': 'no label', 'Data_Faskes_Demak_BPS_BALAI_KES': 'no label', 'Data_Faskes_Demak_BPS_KLINIK_PR': 'no label', 'Data_Faskes_Demak_BPS_TOTAL': 'no label', 'Data_Faskes_Demak_BPS_FASKES_INTI': 'no label', 'Data_Faskes_Demak_BPS_PENDUDUK_2020': 'header label', 'Data_Faskes_Demak_BPS_RASIO_10RB': 'no label', 'Penduduk_Demak_2026_PENDUDUK_2026': 'no label', 'Penduduk_Demak_2026_LAJU_TUMBUH': 'no label', 'Penduduk_Demak_2026_PERSEN_PEND': 'no label', 'Penduduk_Demak_2026_KEPADATAN': 'no label', 'Penduduk_Demak_2026_RASIO_JK': 'no label', 'KEC_FIX': 'no label', 'RASIO_2026': 'inline label', });
lyr_Kecamatan_Demak_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});