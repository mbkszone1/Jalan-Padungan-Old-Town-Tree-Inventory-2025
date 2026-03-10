var wms_layers = [];


        var lyr_GoogleSatelite_0 = new ol.layer.Tile({
            'title': 'Google Satelite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://www.google.cn/maps/vt?lyrs=s@189&gl=cn&x={x}&y={y}&z={z}'
            })
        });
var format_Padunganroad_1 = new ol.format.GeoJSON();
var features_Padunganroad_1 = format_Padunganroad_1.readFeatures(json_Padunganroad_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Padunganroad_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Padunganroad_1.addFeatures(features_Padunganroad_1);
var lyr_Padunganroad_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Padunganroad_1, 
                style: style_Padunganroad_1,
                popuplayertitle: 'Padungan road',
                interactive: true,
                title: '<img src="styles/legend/Padunganroad_1.png" /> Padungan road'
            });

lyr_GoogleSatelite_0.setVisible(true);lyr_Padunganroad_1.setVisible(true);
var layersList = [lyr_GoogleSatelite_0,lyr_Padunganroad_1];
lyr_Padunganroad_1.set('fieldAliases', {'Tree ID': 'Tree ID', 'Tree girth': 'Tree girth', });
lyr_Padunganroad_1.set('fieldImages', {'Tree ID': '', 'Tree girth': '', });
lyr_Padunganroad_1.set('fieldLabels', {'Tree ID': 'inline label - always visible', 'Tree girth': 'inline label - always visible', });
lyr_Padunganroad_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});