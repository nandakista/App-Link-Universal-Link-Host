var express = require('express');
var server = express();
server.engine('html', require('ejs').renderFile);
var MobileDetect = require('mobile-detect');

// HOME PAGE
server.get('/', function(request, response) {
  response.render(__dirname +  '/home.html');
});

// This will be call by APPLE TO VERIFY THE APP-SITE-ASSOCIATION 
// Make the 'apple-app-site-association' accessable to apple to verify the association
server.get('/.well-known/apple-app-site-association', function(request, response) {
    // response.setHeader('Content-Type', 'application/json');
  response.sendFile(__dirname +  '/.well-known/apple-app-site-association');
});

// This will be call to handle Android App Link
server.get('/.well-known/assetlinks.json', function(request, response) {
  response.sendFile(__dirname +  '/.well-known/assetlinks.json');
});

server.get('/details', function(request, response) {
  response.render(__dirname + '/home.html');
});

// Handle redirect to App Store and PlayStore
server.get('/m/*', function(request, response) {
  md = new MobileDetect(request.headers['user-agent']);

  // com.suitmedia.nebengers
  // nebengers
  // id796299753
  // *
  // je
  // id1454242680

  // itms-apps://itunes.apple.com/id/app/id.sier.forapp/id6756856662?mt=8
  // https://play.google.com/store/apps/details?id=id.sier.forapp

  if(md.is('iOS') || md.is('iPadOS') || md.is('Safari')) {
    console.log("open in iOS/iPadOS/Safari");
    response.setHeader('Content-Type', 'application/json');
    response.writeHead(302, {'Location': 'https://play.google.com/store/apps/details?id=id.ac.itb.six'});
    // response.writeHead(302, {'Location': 'https://play.google.com/store/apps/details?id=com.suitmedia.nebengers'});
    response.end();
  } else {
    console.log("open in Android");
    response.writeHead(302, {'Location': 'https://play.google.com/store/apps/details?id=id.ac.itb.six'});
    response.end();
  }
});

server.listen(80);

// node index.js