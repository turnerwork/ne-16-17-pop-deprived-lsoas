var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_LSOAdetails_1 = new ol.format.GeoJSON();
var features_LSOAdetails_1 = format_LSOAdetails_1.readFeatures(json_LSOAdetails_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LSOAdetails_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LSOAdetails_1.addFeatures(features_LSOAdetails_1);
var lyr_LSOAdetails_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LSOAdetails_1, 
                style: style_LSOAdetails_1,
                popuplayertitle: ' LSOA details',
                interactive: true,
                title: '<img src="styles/legend/LSOAdetails_1.png" />  LSOA details'
            });
var format_DeprivedLSOAs1617population_2 = new ol.format.GeoJSON();
var features_DeprivedLSOAs1617population_2 = format_DeprivedLSOAs1617population_2.readFeatures(json_DeprivedLSOAs1617population_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DeprivedLSOAs1617population_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DeprivedLSOAs1617population_2.addFeatures(features_DeprivedLSOAs1617population_2);
var lyr_DeprivedLSOAs1617population_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DeprivedLSOAs1617population_2, 
                style: style_DeprivedLSOAs1617population_2,
                popuplayertitle: 'Deprived LSOAs - 16-17 population',
                interactive: true,
    title: 'Deprived LSOAs - 16-17 population<br />\
    <img src="styles/legend/DeprivedLSOAs1617population_2_0.png" /> 13 - 31<br />\
    <img src="styles/legend/DeprivedLSOAs1617population_2_1.png" /> 31 - 41<br />\
    <img src="styles/legend/DeprivedLSOAs1617population_2_2.png" /> 41 - 54<br />\
    <img src="styles/legend/DeprivedLSOAs1617population_2_3.png" /> 54 - 75<br />\
    <img src="styles/legend/DeprivedLSOAs1617population_2_4.png" /> 75 - 135<br />' });
var format_Localauthority_3 = new ol.format.GeoJSON();
var features_Localauthority_3 = format_Localauthority_3.readFeatures(json_Localauthority_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Localauthority_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Localauthority_3.addFeatures(features_Localauthority_3);
var lyr_Localauthority_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Localauthority_3, 
                style: style_Localauthority_3,
                popuplayertitle: 'Local authority',
                interactive: true,
                title: '<img src="styles/legend/Localauthority_3.png" /> Local authority'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_LSOAdetails_1.setVisible(true);lyr_DeprivedLSOAs1617population_2.setVisible(true);lyr_Localauthority_3.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_LSOAdetails_1,lyr_DeprivedLSOAs1617population_2,lyr_Localauthority_3];
lyr_LSOAdetails_1.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'LSOA21CD': 'LSOA21CD', 'LSOA21NM': 'LSOA21NM', 'GlobalID': 'GlobalID', 'Shape__Are': 'Shape__Are', 'Shape__Len': 'Shape__Len', 'BostonArea': 'BostonArea', 'NE_only_LAD 2023 Code': 'NE_only_LAD 2023 Code', 'NE_only_LAD 2023 Name': 'NE_only_LAD 2023 Name', 'NE_only_LSOA 2021 Name': 'NE_only_LSOA 2021 Name', 'NE_only_16-17 total': 'NE_only_16-17 total', 'NE_only_IMD 1-2 Decile': 'NE_only_IMD 1-2 Decile', });
lyr_DeprivedLSOAs1617population_2.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'LSOA21CD': 'LSOA21CD', 'LSOA21NM': 'LSOA21NM', 'GlobalID': 'GlobalID', 'Shape__Are': 'Shape__Are', 'Shape__Len': 'Shape__Len', 'BostonArea': 'BostonArea', 'NE_only_LAD 2023 Code': 'NE_only_LAD 2023 Code', 'NE_only_LAD 2023 Name': 'NE_only_LAD 2023 Name', 'NE_only_LSOA 2021 Name': 'NE_only_LSOA 2021 Name', 'NE_only_16-17 total': 'NE_only_16-17 total', 'NE_only_IMD 1-2 Decile': 'NE_only_IMD 1-2 Decile', });
lyr_Localauthority_3.set('fieldAliases', {'dataset': 'dataset', 'end-date': 'end-date', 'entity': 'entity', 'entry-date': 'entry-date', 'name': 'name', 'organisation-entity': 'organisation-entity', 'prefix': 'prefix', 'quality': 'quality', 'reference': 'reference', 'start-date': 'start-date', 'typology': 'typology', });
lyr_LSOAdetails_1.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'Range', 'LSOA21CD': 'TextEdit', 'LSOA21NM': 'TextEdit', 'GlobalID': 'TextEdit', 'Shape__Are': 'TextEdit', 'Shape__Len': 'TextEdit', 'BostonArea': 'TextEdit', 'NE_only_LAD 2023 Code': 'TextEdit', 'NE_only_LAD 2023 Name': 'TextEdit', 'NE_only_LSOA 2021 Name': 'TextEdit', 'NE_only_16-17 total': 'TextEdit', 'NE_only_IMD 1-2 Decile': 'TextEdit', });
lyr_DeprivedLSOAs1617population_2.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'Range', 'LSOA21CD': 'TextEdit', 'LSOA21NM': 'TextEdit', 'GlobalID': 'TextEdit', 'Shape__Are': 'TextEdit', 'Shape__Len': 'TextEdit', 'BostonArea': 'TextEdit', 'NE_only_LAD 2023 Code': 'TextEdit', 'NE_only_LAD 2023 Name': 'TextEdit', 'NE_only_LSOA 2021 Name': 'TextEdit', 'NE_only_16-17 total': 'TextEdit', 'NE_only_IMD 1-2 Decile': 'TextEdit', });
lyr_Localauthority_3.set('fieldImages', {'dataset': 'TextEdit', 'end-date': 'TextEdit', 'entity': 'TextEdit', 'entry-date': 'DateTime', 'name': 'TextEdit', 'organisation-entity': 'TextEdit', 'prefix': 'TextEdit', 'quality': 'TextEdit', 'reference': 'TextEdit', 'start-date': 'TextEdit', 'typology': 'TextEdit', });
lyr_LSOAdetails_1.set('fieldLabels', {'fid': 'hidden field', 'OBJECTID': 'hidden field', 'LSOA21CD': 'inline label - visible with data', 'LSOA21NM': 'inline label - visible with data', 'GlobalID': 'hidden field', 'Shape__Are': 'hidden field', 'Shape__Len': 'hidden field', 'BostonArea': 'hidden field', 'NE_only_LAD 2023 Code': 'hidden field', 'NE_only_LAD 2023 Name': 'hidden field', 'NE_only_LSOA 2021 Name': 'hidden field', 'NE_only_16-17 total': 'hidden field', 'NE_only_IMD 1-2 Decile': 'hidden field', });
lyr_DeprivedLSOAs1617population_2.set('fieldLabels', {'fid': 'hidden field', 'OBJECTID': 'hidden field', 'LSOA21CD': 'hidden field', 'LSOA21NM': 'hidden field', 'GlobalID': 'hidden field', 'Shape__Are': 'hidden field', 'Shape__Len': 'hidden field', 'BostonArea': 'hidden field', 'NE_only_LAD 2023 Code': 'hidden field', 'NE_only_LAD 2023 Name': 'hidden field', 'NE_only_LSOA 2021 Name': 'hidden field', 'NE_only_16-17 total': 'no label', 'NE_only_IMD 1-2 Decile': 'hidden field', });
lyr_Localauthority_3.set('fieldLabels', {'dataset': 'hidden field', 'end-date': 'hidden field', 'entity': 'hidden field', 'entry-date': 'hidden field', 'name': 'hidden field', 'organisation-entity': 'hidden field', 'prefix': 'hidden field', 'quality': 'hidden field', 'reference': 'hidden field', 'start-date': 'hidden field', 'typology': 'hidden field', });
lyr_Localauthority_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});