(function(){
'use strict';
var cards={"caps": {"id": "caps", "name": "瓶蓋島", "title": "瓶蓋島旅行明信片", "image": "img/postcard-caps-material-v1.png", "qrImage": "img/postcard-caps-qr-v1.png", "returnURL": "index.html#caps", "fileName": "我的瓶蓋島明信片.png"}, "coffee": {"id": "coffee", "name": "咖啡渣島", "title": "咖啡渣島旅行明信片", "image": "img/postcard-coffee-material-v1.png", "qrImage": "img/postcard-coffee-qr-v1.png", "returnURL": "index.html#coffee", "fileName": "我的咖啡渣島明信片.png"}, "denim": {"id": "denim", "name": "牛仔褲島", "title": "牛仔褲島旅行明信片", "image": "img/postcard-denim-material-v1.png", "qrImage": "img/postcard-denim-qr-v1.png", "returnURL": "index.html#denim", "fileName": "我的牛仔褲島明信片.png"}, "oyster": {"id": "oyster", "name": "牡蠣殼島", "title": "牡蠣殼島旅行明信片", "image": "img/postcard-oyster-material-v1.png", "qrImage": "img/postcard-oyster-qr-v1.png", "returnURL": "index.html#oyster", "fileName": "我的牡蠣殼島明信片.png"}, "diaper": {"id": "diaper", "name": "紙纖島", "title": "紙纖島旅行明信片", "image": "img/postcard-diaper-material-v1.png", "qrImage": "img/postcard-diaper-qr-v1.png", "returnURL": "index.html#diaper", "fileName": "我的紙纖島明信片.png"}, "board": {"id": "board", "name": "捷綠木島", "title": "捷綠木島旅行明信片", "image": "img/postcard-board-material-v1.png", "qrImage": "img/postcard-board-qr-v1.png", "returnURL": "index.html#board", "fileName": "我的捷綠木島明信片.png"}, "natural": {"id": "natural", "name": "自然素材島", "title": "自然素材島旅行明信片", "image": "img/postcard-natural-material-v1.png", "qrImage": "img/postcard-natural-qr-v1.png", "returnURL": "index.html#natural", "fileName": "我的自然素材島明信片.png"}};
var key=new URLSearchParams(location.search).get('island')||'caps';
var card=Object.prototype.hasOwnProperty.call(cards,key)?cards[key]:cards.caps;
window.PostcardConfig=card;
document.title=card.title+'｜Wishlite 材料小島';
document.querySelector('main h1').textContent=card.title;
var image=document.querySelector('main img');image.src=card.image;image.alt=card.title;
var back=document.querySelector('nav a');back.href=card.returnURL;back.textContent='返回'+card.name;
}());
