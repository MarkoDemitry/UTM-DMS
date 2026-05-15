let currentLat = null;
let currentLon = null;

document.getElementById('mode').addEventListener('change', function () {

document.getElementById('decimalCard').style.display='none';
document.getElementById('dmsCard').style.display='none';
document.getElementById('utmCard').style.display='none';

if(this.value==='decimal'){
document.getElementById('decimalCard').style.display='block';
}

if(this.value==='dms'){
document.getElementById('dmsCard').style.display='block';
}

if(this.value==='utm'){
document.getElementById('utmCard').style.display='block';
}

});

function convertDecimalToUTM(){

const lat=parseFloat(document.getElementById('lat').value);

const lon=parseFloat(document.getElementById('lon').value);

if(isNaN(lat)||isNaN(lon)){
alert('Invalid Coordinates');
return;
}

currentLat=lat;
currentLon=lon;

const zone=Math.floor((lon+180)/6)+1;

const hemisphere=lat>=0?'N':'S';

const utmProjection=
`+proj=utm +zone=${zone} +datum=WGS84 +units=m +no_defs`;

const result=
proj4('EPSG:4326',utmProjection,[lon,lat]);

document.getElementById('zone').innerText=
`${zone}${hemisphere}`;

document.getElementById('easting').innerText=
result[0].toFixed(3);

document.getElementById('northing').innerText=
result[1].toFixed(3);

}

function dmsToDecimal(deg,min,sec,dir){

let decimal=
parseFloat(deg)+
parseFloat(min)/60+
parseFloat(sec)/3600;

if(dir==='S'||dir==='W'){
decimal*=-1;
}

return decimal;

}

function decimalToDMS(decimal){

const absolute=Math.abs(decimal);

const degrees=Math.floor(absolute);

const minutesNotTruncated=
(absolute-degrees)*60;

const minutes=
Math.floor(minutesNotTruncated);

const seconds=
((minutesNotTruncated-minutes)*60).toFixed(2);

return{
degrees,
minutes,
seconds
};

}

function showDMS(lat,lon){

const latDMS=decimalToDMS(lat);

const lonDMS=decimalToDMS(lon);

document.getElementById('dmsLatDeg').value=
latDMS.degrees;

document.getElementById('dmsLatMin').value=
latDMS.minutes;

document.getElementById('dmsLatSec').value=
latDMS.seconds;

document.getElementById('dmsLatDir').value=
lat>=0?'N':'S';

document.getElementById('dmsLonDeg').value=
lonDMS.degrees;

document.getElementById('dmsLonMin').value=
lonDMS.minutes;

document.getElementById('dmsLonSec').value=
lonDMS.seconds;

document.getElementById('dmsLonDir').value=
lon>=0?'E':'W';

}

function convertDMSToUTM(){

const lat=
dmsToDecimal(
document.getElementById('latDeg').value,
document.getElementById('latMin').value,
document.getElementById('latSec').value,
document.getElementById('latDir').value
);

const lon=
dmsToDecimal(
document.getElementById('lonDeg').value,
document.getElementById('lonMin').value,
document.getElementById('lonSec').value,
document.getElementById('lonDir').value
);

document.getElementById('lat').value=lat;

document.getElementById('lon').value=lon;

convertDecimalToUTM();

}

function convertUTMToLatLon(){

const easting=
parseFloat(document.getElementById('utmEasting').value);

const northing=
parseFloat(document.getElementById('utmNorthing').value);

const zone=
parseInt(document.getElementById('utmZone').value);

const hemisphere=
document.getElementById('utmHemisphere').value;

let utmProjection=
`+proj=utm +zone=${zone} +datum=WGS84 +units=m +no_defs`;

if(hemisphere==='S'){
utmProjection+=' +south';
}

const result=
proj4(
utmProjection,
'EPSG:4326',
[easting,northing]
);

currentLat=result[1];
currentLon=result[0];

document.getElementById('resultLat').innerText=
result[1].toFixed(8);

document.getElementById('resultLon').innerText=
result[0].toFixed(8);

showDMS(result[1],result[0]);

}

function copyResults(){

const text=`
Zone: ${document.getElementById('zone').innerText}

Easting:
${document.getElementById('easting').innerText}

Northing:
${document.getElementById('northing').innerText}

Latitude:
${document.getElementById('resultLat').innerText}

Longitude:
${document.getElementById('resultLon').innerText}
`;

navigator.clipboard.writeText(text);

alert('Copied Successfully');

}

function openMap(){

if(currentLat===null||currentLon===null){
alert('No Coordinates');
return;
}

window.open(
`https://www.google.com/maps?q=${currentLat},${currentLon}`,
'_blank'
);

}