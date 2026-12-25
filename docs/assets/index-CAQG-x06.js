(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const c of l.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&i(c)}).observe(document,{childList:!0,subtree:!0});function e(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function i(o){if(o.ep)return;o.ep=!0;const l=e(o);fetch(o.href,l)}})();var rf=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function sf(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var aa={exports:{}};/* @preserve
 * Leaflet 1.9.4, a JS library for interactive maps. https://leafletjs.com
 * (c) 2010-2023 Vladimir Agafonkin, (c) 2010-2011 CloudMade
 */(function(s,t){(function(e,i){i(t)})(rf,function(e){var i="1.9.4";function o(n){var r,a,h,d;for(a=1,h=arguments.length;a<h;a++){d=arguments[a];for(r in d)n[r]=d[r]}return n}var l=Object.create||function(){function n(){}return function(r){return n.prototype=r,new n}}();function c(n,r){var a=Array.prototype.slice;if(n.bind)return n.bind.apply(n,a.call(arguments,1));var h=a.call(arguments,2);return function(){return n.apply(r,h.length?h.concat(a.call(arguments)):arguments)}}var u=0;function f(n){return"_leaflet_id"in n||(n._leaflet_id=++u),n._leaflet_id}function p(n,r,a){var h,d,M,I;return I=function(){h=!1,d&&(M.apply(a,d),d=!1)},M=function(){h?d=arguments:(n.apply(a,arguments),setTimeout(I,r),h=!0)},M}function _(n,r,a){var h=r[1],d=r[0],M=h-d;return n===h&&a?n:((n-d)%M+M)%M+d}function g(){return!1}function v(n,r){if(r===!1)return n;var a=Math.pow(10,r===void 0?6:r);return Math.round(n*a)/a}function y(n){return n.trim?n.trim():n.replace(/^\s+|\s+$/g,"")}function E(n){return y(n).split(/\s+/)}function b(n,r){Object.prototype.hasOwnProperty.call(n,"options")||(n.options=n.options?l(n.options):{});for(var a in r)n.options[a]=r[a];return n.options}function x(n,r,a){var h=[];for(var d in n)h.push(encodeURIComponent(a?d.toUpperCase():d)+"="+encodeURIComponent(n[d]));return(!r||r.indexOf("?")===-1?"?":"&")+h.join("&")}var m=/\{ *([\w_ -]+) *\}/g;function D(n,r){return n.replace(m,function(a,h){var d=r[h];if(d===void 0)throw new Error("No value provided for variable "+a);return typeof d=="function"&&(d=d(r)),d})}var R=Array.isArray||function(n){return Object.prototype.toString.call(n)==="[object Array]"};function C(n,r){for(var a=0;a<n.length;a++)if(n[a]===r)return a;return-1}var W="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";function U(n){return window["webkit"+n]||window["moz"+n]||window["ms"+n]}var N=0;function B(n){var r=+new Date,a=Math.max(0,16-(r-N));return N=r+a,window.setTimeout(n,a)}var A=window.requestAnimationFrame||U("RequestAnimationFrame")||B,w=window.cancelAnimationFrame||U("CancelAnimationFrame")||U("CancelRequestAnimationFrame")||function(n){window.clearTimeout(n)};function O(n,r,a){if(a&&A===B)n.call(r);else return A.call(window,c(n,r))}function K(n){n&&w.call(window,n)}var j={__proto__:null,extend:o,create:l,bind:c,get lastId(){return u},stamp:f,throttle:p,wrapNum:_,falseFn:g,formatNum:v,trim:y,splitWords:E,setOptions:b,getParamString:x,template:D,isArray:R,indexOf:C,emptyImageUrl:W,requestFn:A,cancelFn:w,requestAnimFrame:O,cancelAnimFrame:K};function et(){}et.extend=function(n){var r=function(){b(this),this.initialize&&this.initialize.apply(this,arguments),this.callInitHooks()},a=r.__super__=this.prototype,h=l(a);h.constructor=r,r.prototype=h;for(var d in this)Object.prototype.hasOwnProperty.call(this,d)&&d!=="prototype"&&d!=="__super__"&&(r[d]=this[d]);return n.statics&&o(r,n.statics),n.includes&&(at(n.includes),o.apply(null,[h].concat(n.includes))),o(h,n),delete h.statics,delete h.includes,h.options&&(h.options=a.options?l(a.options):{},o(h.options,n.options)),h._initHooks=[],h.callInitHooks=function(){if(!this._initHooksCalled){a.callInitHooks&&a.callInitHooks.call(this),this._initHooksCalled=!0;for(var M=0,I=h._initHooks.length;M<I;M++)h._initHooks[M].call(this)}},r},et.include=function(n){var r=this.prototype.options;return o(this.prototype,n),n.options&&(this.prototype.options=r,this.mergeOptions(n.options)),this},et.mergeOptions=function(n){return o(this.prototype.options,n),this},et.addInitHook=function(n){var r=Array.prototype.slice.call(arguments,1),a=typeof n=="function"?n:function(){this[n].apply(this,r)};return this.prototype._initHooks=this.prototype._initHooks||[],this.prototype._initHooks.push(a),this};function at(n){if(!(typeof L>"u"||!L||!L.Mixin)){n=R(n)?n:[n];for(var r=0;r<n.length;r++)n[r]===L.Mixin.Events&&console.warn("Deprecated include of L.Mixin.Events: this property will be removed in future releases, please inherit from L.Evented instead.",new Error().stack)}}var tt={on:function(n,r,a){if(typeof n=="object")for(var h in n)this._on(h,n[h],r);else{n=E(n);for(var d=0,M=n.length;d<M;d++)this._on(n[d],r,a)}return this},off:function(n,r,a){if(!arguments.length)delete this._events;else if(typeof n=="object")for(var h in n)this._off(h,n[h],r);else{n=E(n);for(var d=arguments.length===1,M=0,I=n.length;M<I;M++)d?this._off(n[M]):this._off(n[M],r,a)}return this},_on:function(n,r,a,h){if(typeof r!="function"){console.warn("wrong listener type: "+typeof r);return}if(this._listens(n,r,a)===!1){a===this&&(a=void 0);var d={fn:r,ctx:a};h&&(d.once=!0),this._events=this._events||{},this._events[n]=this._events[n]||[],this._events[n].push(d)}},_off:function(n,r,a){var h,d,M;if(this._events&&(h=this._events[n],!!h)){if(arguments.length===1){if(this._firingCount)for(d=0,M=h.length;d<M;d++)h[d].fn=g;delete this._events[n];return}if(typeof r!="function"){console.warn("wrong listener type: "+typeof r);return}var I=this._listens(n,r,a);if(I!==!1){var G=h[I];this._firingCount&&(G.fn=g,this._events[n]=h=h.slice()),h.splice(I,1)}}},fire:function(n,r,a){if(!this.listens(n,a))return this;var h=o({},r,{type:n,target:this,sourceTarget:r&&r.sourceTarget||this});if(this._events){var d=this._events[n];if(d){this._firingCount=this._firingCount+1||1;for(var M=0,I=d.length;M<I;M++){var G=d[M],$=G.fn;G.once&&this.off(n,$,G.ctx),$.call(G.ctx||this,h)}this._firingCount--}}return a&&this._propagateEvent(h),this},listens:function(n,r,a,h){typeof n!="string"&&console.warn('"string" type argument expected');var d=r;typeof r!="function"&&(h=!!r,d=void 0,a=void 0);var M=this._events&&this._events[n];if(M&&M.length&&this._listens(n,d,a)!==!1)return!0;if(h){for(var I in this._eventParents)if(this._eventParents[I].listens(n,r,a,h))return!0}return!1},_listens:function(n,r,a){if(!this._events)return!1;var h=this._events[n]||[];if(!r)return!!h.length;a===this&&(a=void 0);for(var d=0,M=h.length;d<M;d++)if(h[d].fn===r&&h[d].ctx===a)return d;return!1},once:function(n,r,a){if(typeof n=="object")for(var h in n)this._on(h,n[h],r,!0);else{n=E(n);for(var d=0,M=n.length;d<M;d++)this._on(n[d],r,a,!0)}return this},addEventParent:function(n){return this._eventParents=this._eventParents||{},this._eventParents[f(n)]=n,this},removeEventParent:function(n){return this._eventParents&&delete this._eventParents[f(n)],this},_propagateEvent:function(n){for(var r in this._eventParents)this._eventParents[r].fire(n.type,o({layer:n.target,propagatedFrom:n.target},n),!0)}};tt.addEventListener=tt.on,tt.removeEventListener=tt.clearAllEventListeners=tt.off,tt.addOneTimeEventListener=tt.once,tt.fireEvent=tt.fire,tt.hasEventListeners=tt.listens;var ct=et.extend(tt);function V(n,r,a){this.x=a?Math.round(n):n,this.y=a?Math.round(r):r}var yt=Math.trunc||function(n){return n>0?Math.floor(n):Math.ceil(n)};V.prototype={clone:function(){return new V(this.x,this.y)},add:function(n){return this.clone()._add(rt(n))},_add:function(n){return this.x+=n.x,this.y+=n.y,this},subtract:function(n){return this.clone()._subtract(rt(n))},_subtract:function(n){return this.x-=n.x,this.y-=n.y,this},divideBy:function(n){return this.clone()._divideBy(n)},_divideBy:function(n){return this.x/=n,this.y/=n,this},multiplyBy:function(n){return this.clone()._multiplyBy(n)},_multiplyBy:function(n){return this.x*=n,this.y*=n,this},scaleBy:function(n){return new V(this.x*n.x,this.y*n.y)},unscaleBy:function(n){return new V(this.x/n.x,this.y/n.y)},round:function(){return this.clone()._round()},_round:function(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},floor:function(){return this.clone()._floor()},_floor:function(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this},ceil:function(){return this.clone()._ceil()},_ceil:function(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this},trunc:function(){return this.clone()._trunc()},_trunc:function(){return this.x=yt(this.x),this.y=yt(this.y),this},distanceTo:function(n){n=rt(n);var r=n.x-this.x,a=n.y-this.y;return Math.sqrt(r*r+a*a)},equals:function(n){return n=rt(n),n.x===this.x&&n.y===this.y},contains:function(n){return n=rt(n),Math.abs(n.x)<=Math.abs(this.x)&&Math.abs(n.y)<=Math.abs(this.y)},toString:function(){return"Point("+v(this.x)+", "+v(this.y)+")"}};function rt(n,r,a){return n instanceof V?n:R(n)?new V(n[0],n[1]):n==null?n:typeof n=="object"&&"x"in n&&"y"in n?new V(n.x,n.y):new V(n,r,a)}function _t(n,r){if(n)for(var a=r?[n,r]:n,h=0,d=a.length;h<d;h++)this.extend(a[h])}_t.prototype={extend:function(n){var r,a;if(!n)return this;if(n instanceof V||typeof n[0]=="number"||"x"in n)r=a=rt(n);else if(n=zt(n),r=n.min,a=n.max,!r||!a)return this;return!this.min&&!this.max?(this.min=r.clone(),this.max=a.clone()):(this.min.x=Math.min(r.x,this.min.x),this.max.x=Math.max(a.x,this.max.x),this.min.y=Math.min(r.y,this.min.y),this.max.y=Math.max(a.y,this.max.y)),this},getCenter:function(n){return rt((this.min.x+this.max.x)/2,(this.min.y+this.max.y)/2,n)},getBottomLeft:function(){return rt(this.min.x,this.max.y)},getTopRight:function(){return rt(this.max.x,this.min.y)},getTopLeft:function(){return this.min},getBottomRight:function(){return this.max},getSize:function(){return this.max.subtract(this.min)},contains:function(n){var r,a;return typeof n[0]=="number"||n instanceof V?n=rt(n):n=zt(n),n instanceof _t?(r=n.min,a=n.max):r=a=n,r.x>=this.min.x&&a.x<=this.max.x&&r.y>=this.min.y&&a.y<=this.max.y},intersects:function(n){n=zt(n);var r=this.min,a=this.max,h=n.min,d=n.max,M=d.x>=r.x&&h.x<=a.x,I=d.y>=r.y&&h.y<=a.y;return M&&I},overlaps:function(n){n=zt(n);var r=this.min,a=this.max,h=n.min,d=n.max,M=d.x>r.x&&h.x<a.x,I=d.y>r.y&&h.y<a.y;return M&&I},isValid:function(){return!!(this.min&&this.max)},pad:function(n){var r=this.min,a=this.max,h=Math.abs(r.x-a.x)*n,d=Math.abs(r.y-a.y)*n;return zt(rt(r.x-h,r.y-d),rt(a.x+h,a.y+d))},equals:function(n){return n?(n=zt(n),this.min.equals(n.getTopLeft())&&this.max.equals(n.getBottomRight())):!1}};function zt(n,r){return!n||n instanceof _t?n:new _t(n,r)}function Yt(n,r){if(n)for(var a=r?[n,r]:n,h=0,d=a.length;h<d;h++)this.extend(a[h])}Yt.prototype={extend:function(n){var r=this._southWest,a=this._northEast,h,d;if(n instanceof it)h=n,d=n;else if(n instanceof Yt){if(h=n._southWest,d=n._northEast,!h||!d)return this}else return n?this.extend(ut(n)||J(n)):this;return!r&&!a?(this._southWest=new it(h.lat,h.lng),this._northEast=new it(d.lat,d.lng)):(r.lat=Math.min(h.lat,r.lat),r.lng=Math.min(h.lng,r.lng),a.lat=Math.max(d.lat,a.lat),a.lng=Math.max(d.lng,a.lng)),this},pad:function(n){var r=this._southWest,a=this._northEast,h=Math.abs(r.lat-a.lat)*n,d=Math.abs(r.lng-a.lng)*n;return new Yt(new it(r.lat-h,r.lng-d),new it(a.lat+h,a.lng+d))},getCenter:function(){return new it((this._southWest.lat+this._northEast.lat)/2,(this._southWest.lng+this._northEast.lng)/2)},getSouthWest:function(){return this._southWest},getNorthEast:function(){return this._northEast},getNorthWest:function(){return new it(this.getNorth(),this.getWest())},getSouthEast:function(){return new it(this.getSouth(),this.getEast())},getWest:function(){return this._southWest.lng},getSouth:function(){return this._southWest.lat},getEast:function(){return this._northEast.lng},getNorth:function(){return this._northEast.lat},contains:function(n){typeof n[0]=="number"||n instanceof it||"lat"in n?n=ut(n):n=J(n);var r=this._southWest,a=this._northEast,h,d;return n instanceof Yt?(h=n.getSouthWest(),d=n.getNorthEast()):h=d=n,h.lat>=r.lat&&d.lat<=a.lat&&h.lng>=r.lng&&d.lng<=a.lng},intersects:function(n){n=J(n);var r=this._southWest,a=this._northEast,h=n.getSouthWest(),d=n.getNorthEast(),M=d.lat>=r.lat&&h.lat<=a.lat,I=d.lng>=r.lng&&h.lng<=a.lng;return M&&I},overlaps:function(n){n=J(n);var r=this._southWest,a=this._northEast,h=n.getSouthWest(),d=n.getNorthEast(),M=d.lat>r.lat&&h.lat<a.lat,I=d.lng>r.lng&&h.lng<a.lng;return M&&I},toBBoxString:function(){return[this.getWest(),this.getSouth(),this.getEast(),this.getNorth()].join(",")},equals:function(n,r){return n?(n=J(n),this._southWest.equals(n.getSouthWest(),r)&&this._northEast.equals(n.getNorthEast(),r)):!1},isValid:function(){return!!(this._southWest&&this._northEast)}};function J(n,r){return n instanceof Yt?n:new Yt(n,r)}function it(n,r,a){if(isNaN(n)||isNaN(r))throw new Error("Invalid LatLng object: ("+n+", "+r+")");this.lat=+n,this.lng=+r,a!==void 0&&(this.alt=+a)}it.prototype={equals:function(n,r){if(!n)return!1;n=ut(n);var a=Math.max(Math.abs(this.lat-n.lat),Math.abs(this.lng-n.lng));return a<=(r===void 0?1e-9:r)},toString:function(n){return"LatLng("+v(this.lat,n)+", "+v(this.lng,n)+")"},distanceTo:function(n){return Nt.distance(this,ut(n))},wrap:function(){return Nt.wrapLatLng(this)},toBounds:function(n){var r=180*n/40075017,a=r/Math.cos(Math.PI/180*this.lat);return J([this.lat-r,this.lng-a],[this.lat+r,this.lng+a])},clone:function(){return new it(this.lat,this.lng,this.alt)}};function ut(n,r,a){return n instanceof it?n:R(n)&&typeof n[0]!="object"?n.length===3?new it(n[0],n[1],n[2]):n.length===2?new it(n[0],n[1]):null:n==null?n:typeof n=="object"&&"lat"in n?new it(n.lat,"lng"in n?n.lng:n.lon,n.alt):r===void 0?null:new it(n,r,a)}var pt={latLngToPoint:function(n,r){var a=this.projection.project(n),h=this.scale(r);return this.transformation._transform(a,h)},pointToLatLng:function(n,r){var a=this.scale(r),h=this.transformation.untransform(n,a);return this.projection.unproject(h)},project:function(n){return this.projection.project(n)},unproject:function(n){return this.projection.unproject(n)},scale:function(n){return 256*Math.pow(2,n)},zoom:function(n){return Math.log(n/256)/Math.LN2},getProjectedBounds:function(n){if(this.infinite)return null;var r=this.projection.bounds,a=this.scale(n),h=this.transformation.transform(r.min,a),d=this.transformation.transform(r.max,a);return new _t(h,d)},infinite:!1,wrapLatLng:function(n){var r=this.wrapLng?_(n.lng,this.wrapLng,!0):n.lng,a=this.wrapLat?_(n.lat,this.wrapLat,!0):n.lat,h=n.alt;return new it(a,r,h)},wrapLatLngBounds:function(n){var r=n.getCenter(),a=this.wrapLatLng(r),h=r.lat-a.lat,d=r.lng-a.lng;if(h===0&&d===0)return n;var M=n.getSouthWest(),I=n.getNorthEast(),G=new it(M.lat-h,M.lng-d),$=new it(I.lat-h,I.lng-d);return new Yt(G,$)}},Nt=o({},pt,{wrapLng:[-180,180],R:6371e3,distance:function(n,r){var a=Math.PI/180,h=n.lat*a,d=r.lat*a,M=Math.sin((r.lat-n.lat)*a/2),I=Math.sin((r.lng-n.lng)*a/2),G=M*M+Math.cos(h)*Math.cos(d)*I*I,$=2*Math.atan2(Math.sqrt(G),Math.sqrt(1-G));return this.R*$}}),Xt=6378137,Kt={R:Xt,MAX_LATITUDE:85.0511287798,project:function(n){var r=Math.PI/180,a=this.MAX_LATITUDE,h=Math.max(Math.min(a,n.lat),-a),d=Math.sin(h*r);return new V(this.R*n.lng*r,this.R*Math.log((1+d)/(1-d))/2)},unproject:function(n){var r=180/Math.PI;return new it((2*Math.atan(Math.exp(n.y/this.R))-Math.PI/2)*r,n.x*r/this.R)},bounds:function(){var n=Xt*Math.PI;return new _t([-n,-n],[n,n])}()};function ve(n,r,a,h){if(R(n)){this._a=n[0],this._b=n[1],this._c=n[2],this._d=n[3];return}this._a=n,this._b=r,this._c=a,this._d=h}ve.prototype={transform:function(n,r){return this._transform(n.clone(),r)},_transform:function(n,r){return r=r||1,n.x=r*(this._a*n.x+this._b),n.y=r*(this._c*n.y+this._d),n},untransform:function(n,r){return r=r||1,new V((n.x/r-this._b)/this._a,(n.y/r-this._d)/this._c)}};function Qt(n,r,a,h){return new ve(n,r,a,h)}var Se=o({},Nt,{code:"EPSG:3857",projection:Kt,transformation:function(){var n=.5/(Math.PI*Kt.R);return Qt(n,.5,-n,.5)}()}),H=o({},Se,{code:"EPSG:900913"});function Ge(n){return document.createElementNS("http://www.w3.org/2000/svg",n)}function re(n,r){var a="",h,d,M,I,G,$;for(h=0,M=n.length;h<M;h++){for(G=n[h],d=0,I=G.length;d<I;d++)$=G[d],a+=(d?"L":"M")+$.x+" "+$.y;a+=r?Ut.svg?"z":"x":""}return a||"M0 0"}var te=document.documentElement.style,Ot="ActiveXObject"in window,xe=Ot&&!document.addEventListener,Bt="msLaunchUri"in navigator&&!("documentMode"in document),P=je("webkit"),S=je("android"),X=je("android 2")||je("android 3"),ot=parseInt(/WebKit\/([0-9]+)|$/.exec(navigator.userAgent)[1],10),ht=S&&je("Google")&&ot<537&&!("AudioNode"in window),nt=!!window.opera,Dt=!Bt&&je("chrome"),Mt=je("gecko")&&!P&&!nt&&!Ot,wt=!Dt&&je("safari"),oe=je("phantom"),dt="OTransition"in te,Ct=navigator.platform.indexOf("Win")===0,kt=Ot&&"transition"in te,Ht="WebKitCSSMatrix"in window&&"m11"in new window.WebKitCSSMatrix&&!X,At="MozPerspective"in te,ae=!window.L_DISABLE_3D&&(kt||Ht||At)&&!dt&&!oe,Gt=typeof orientation<"u"||je("mobile"),pe=Gt&&P,F=Gt&&Ht,vt=!window.PointerEvent&&window.MSPointerEvent,Q=!!(window.PointerEvent||vt),st="ontouchstart"in window||!!window.TouchEvent,Tt=!window.L_NO_TOUCH&&(st||Q),St=Gt&&nt,Zt=Gt&&Mt,Ee=(window.devicePixelRatio||window.screen.deviceXDPI/window.screen.logicalXDPI)>1,De=function(){var n=!1;try{var r=Object.defineProperty({},"passive",{get:function(){n=!0}});window.addEventListener("testPassiveEventSupport",g,r),window.removeEventListener("testPassiveEventSupport",g,r)}catch{}return n}(),ue=function(){return!!document.createElement("canvas").getContext}(),We=!!(document.createElementNS&&Ge("svg").createSVGRect),mn=!!We&&function(){var n=document.createElement("div");return n.innerHTML="<svg/>",(n.firstChild&&n.firstChild.namespaceURI)==="http://www.w3.org/2000/svg"}(),jr=!We&&function(){try{var n=document.createElement("div");n.innerHTML='<v:shape adj="1"/>';var r=n.firstChild;return r.style.behavior="url(#default#VML)",r&&typeof r.adj=="object"}catch{return!1}}(),Jr=navigator.platform.indexOf("Mac")===0,Un=navigator.platform.indexOf("Linux")===0;function je(n){return navigator.userAgent.toLowerCase().indexOf(n)>=0}var Ut={ie:Ot,ielt9:xe,edge:Bt,webkit:P,android:S,android23:X,androidStock:ht,opera:nt,chrome:Dt,gecko:Mt,safari:wt,phantom:oe,opera12:dt,win:Ct,ie3d:kt,webkit3d:Ht,gecko3d:At,any3d:ae,mobile:Gt,mobileWebkit:pe,mobileWebkit3d:F,msPointer:vt,pointer:Q,touch:Tt,touchNative:st,mobileOpera:St,mobileGecko:Zt,retina:Ee,passiveEvents:De,canvas:ue,svg:We,vml:jr,inlineSvg:mn,mac:Jr,linux:Un},yr=Ut.msPointer?"MSPointerDown":"pointerdown",hi=Ut.msPointer?"MSPointerMove":"pointermove",Mr=Ut.msPointer?"MSPointerUp":"pointerup",ui=Ut.msPointer?"MSPointerCancel":"pointercancel",Ui={touchstart:yr,touchmove:hi,touchend:Mr,touchcancel:ui},Sr={touchstart:Et,touchmove:ft,touchend:ft,touchcancel:ft},$n={},Qr=!1;function ro(n,r,a){return r==="touchstart"&&k(),Sr[r]?(a=Sr[r].bind(this,a),n.addEventListener(Ui[r],a,!1),a):(console.warn("wrong event specified:",r),g)}function T(n,r,a){if(!Ui[r]){console.warn("wrong event specified:",r);return}n.removeEventListener(Ui[r],a,!1)}function z(n){$n[n.pointerId]=n}function q(n){$n[n.pointerId]&&($n[n.pointerId]=n)}function Y(n){delete $n[n.pointerId]}function k(){Qr||(document.addEventListener(yr,z,!0),document.addEventListener(hi,q,!0),document.addEventListener(Mr,Y,!0),document.addEventListener(ui,Y,!0),Qr=!0)}function ft(n,r){if(r.pointerType!==(r.MSPOINTER_TYPE_MOUSE||"mouse")){r.touches=[];for(var a in $n)r.touches.push($n[a]);r.changedTouches=[r],n(r)}}function Et(n,r){r.MSPOINTER_TYPE_TOUCH&&r.pointerType===r.MSPOINTER_TYPE_TOUCH&&ze(r),ft(n,r)}function Lt(n){var r={},a,h;for(h in n)a=n[h],r[h]=a&&a.bind?a.bind(n):a;return n=r,r.type="dblclick",r.detail=2,r.isTrusted=!1,r._simulated=!0,r}var It=200;function Wt(n,r){n.addEventListener("dblclick",r);var a=0,h;function d(M){if(M.detail!==1){h=M.detail;return}if(!(M.pointerType==="mouse"||M.sourceCapabilities&&!M.sourceCapabilities.firesTouchEvents)){var I=xl(M);if(!(I.some(function($){return $ instanceof HTMLLabelElement&&$.attributes.for})&&!I.some(function($){return $ instanceof HTMLInputElement||$ instanceof HTMLSelectElement}))){var G=Date.now();G-a<=It?(h++,h===2&&r(Lt(M))):h=1,a=G}}}return n.addEventListener("click",d),{dblclick:r,simDblclick:d}}function qt(n,r){n.removeEventListener("dblclick",r.dblclick),n.removeEventListener("click",r.simDblclick)}var Rt=rn(["transform","webkitTransform","OTransform","MozTransform","msTransform"]),ee=rn(["webkitTransition","transition","OTransition","MozTransition","msTransition"]),fe=ee==="webkitTransition"||ee==="OTransition"?ee+"End":"transitionend";function me(n){return typeof n=="string"?document.getElementById(n):n}function Ce(n,r){var a=n.style[r]||n.currentStyle&&n.currentStyle[r];if((!a||a==="auto")&&document.defaultView){var h=document.defaultView.getComputedStyle(n,null);a=h?h[r]:null}return a==="auto"?null:a}function Pt(n,r,a){var h=document.createElement(n);return h.className=r||"",a&&a.appendChild(h),h}function mt(n){var r=n.parentNode;r&&r.removeChild(n)}function Je(n){for(;n.firstChild;)n.removeChild(n.firstChild)}function se(n){var r=n.parentNode;r&&r.lastChild!==n&&r.appendChild(n)}function Ue(n){var r=n.parentNode;r&&r.firstChild!==n&&r.insertBefore(n,r.firstChild)}function bn(n,r){if(n.classList!==void 0)return n.classList.contains(r);var a=Xe(n);return a.length>0&&new RegExp("(^|\\s)"+r+"(\\s|$)").test(a)}function Ft(n,r){if(n.classList!==void 0)for(var a=E(r),h=0,d=a.length;h<d;h++)n.classList.add(a[h]);else if(!bn(n,r)){var M=Xe(n);de(n,(M?M+" ":"")+r)}}function ye(n,r){n.classList!==void 0?n.classList.remove(r):de(n,y((" "+Xe(n)+" ").replace(" "+r+" "," ")))}function de(n,r){n.className.baseVal===void 0?n.className=r:n.className.baseVal=r}function Xe(n){return n.correspondingElement&&(n=n.correspondingElement),n.className.baseVal===void 0?n.className:n.className.baseVal}function Ne(n,r){"opacity"in n.style?n.style.opacity=r:"filter"in n.style&&Qe(n,r)}function Qe(n,r){var a=!1,h="DXImageTransform.Microsoft.Alpha";try{a=n.filters.item(h)}catch{if(r===1)return}r=Math.round(r*100),a?(a.Enabled=r!==100,a.Opacity=r):n.style.filter+=" progid:"+h+"(opacity="+r+")"}function rn(n){for(var r=document.documentElement.style,a=0;a<n.length;a++)if(n[a]in r)return n[a];return!1}function ke(n,r,a){var h=r||new V(0,0);n.style[Rt]=(Ut.ie3d?"translate("+h.x+"px,"+h.y+"px)":"translate3d("+h.x+"px,"+h.y+"px,0)")+(a?" scale("+a+")":"")}function be(n,r){n._leaflet_pos=r,Ut.any3d?ke(n,r):(n.style.left=r.x+"px",n.style.top=r.y+"px")}function fi(n){return n._leaflet_pos||new V(0,0)}var Er,Tr,so;if("onselectstart"in document)Er=function(){$t(window,"selectstart",ze)},Tr=function(){Me(window,"selectstart",ze)};else{var br=rn(["userSelect","WebkitUserSelect","OUserSelect","MozUserSelect","msUserSelect"]);Er=function(){if(br){var n=document.documentElement.style;so=n[br],n[br]="none"}},Tr=function(){br&&(document.documentElement.style[br]=so,so=void 0)}}function oo(){$t(window,"dragstart",ze)}function ao(){Me(window,"dragstart",ze)}var ts,lo;function co(n){for(;n.tabIndex===-1;)n=n.parentNode;n.style&&(es(),ts=n,lo=n.style.outlineStyle,n.style.outlineStyle="none",$t(window,"keydown",es))}function es(){ts&&(ts.style.outlineStyle=lo,ts=void 0,lo=void 0,Me(window,"keydown",es))}function gl(n){do n=n.parentNode;while((!n.offsetWidth||!n.offsetHeight)&&n!==document.body);return n}function ho(n){var r=n.getBoundingClientRect();return{x:r.width/n.offsetWidth||1,y:r.height/n.offsetHeight||1,boundingClientRect:r}}var cu={__proto__:null,TRANSFORM:Rt,TRANSITION:ee,TRANSITION_END:fe,get:me,getStyle:Ce,create:Pt,remove:mt,empty:Je,toFront:se,toBack:Ue,hasClass:bn,addClass:Ft,removeClass:ye,setClass:de,getClass:Xe,setOpacity:Ne,testProp:rn,setTransform:ke,setPosition:be,getPosition:fi,get disableTextSelection(){return Er},get enableTextSelection(){return Tr},disableImageDrag:oo,enableImageDrag:ao,preventOutline:co,restoreOutline:es,getSizedParentNode:gl,getScale:ho};function $t(n,r,a,h){if(r&&typeof r=="object")for(var d in r)fo(n,d,r[d],a);else{r=E(r);for(var M=0,I=r.length;M<I;M++)fo(n,r[M],a,h)}return this}var wn="_leaflet_events";function Me(n,r,a,h){if(arguments.length===1)vl(n),delete n[wn];else if(r&&typeof r=="object")for(var d in r)po(n,d,r[d],a);else if(r=E(r),arguments.length===2)vl(n,function(G){return C(r,G)!==-1});else for(var M=0,I=r.length;M<I;M++)po(n,r[M],a,h);return this}function vl(n,r){for(var a in n[wn]){var h=a.split(/\d/)[0];(!r||r(h))&&po(n,h,null,null,a)}}var uo={mouseenter:"mouseover",mouseleave:"mouseout",wheel:!("onwheel"in window)&&"mousewheel"};function fo(n,r,a,h){var d=r+f(a)+(h?"_"+f(h):"");if(n[wn]&&n[wn][d])return this;var M=function(G){return a.call(h||n,G||window.event)},I=M;!Ut.touchNative&&Ut.pointer&&r.indexOf("touch")===0?M=ro(n,r,M):Ut.touch&&r==="dblclick"?M=Wt(n,M):"addEventListener"in n?r==="touchstart"||r==="touchmove"||r==="wheel"||r==="mousewheel"?n.addEventListener(uo[r]||r,M,Ut.passiveEvents?{passive:!1}:!1):r==="mouseenter"||r==="mouseleave"?(M=function(G){G=G||window.event,_o(n,G)&&I(G)},n.addEventListener(uo[r],M,!1)):n.addEventListener(r,I,!1):n.attachEvent("on"+r,M),n[wn]=n[wn]||{},n[wn][d]=M}function po(n,r,a,h,d){d=d||r+f(a)+(h?"_"+f(h):"");var M=n[wn]&&n[wn][d];if(!M)return this;!Ut.touchNative&&Ut.pointer&&r.indexOf("touch")===0?T(n,r,M):Ut.touch&&r==="dblclick"?qt(n,M):"removeEventListener"in n?n.removeEventListener(uo[r]||r,M,!1):n.detachEvent("on"+r,M),n[wn][d]=null}function di(n){return n.stopPropagation?n.stopPropagation():n.originalEvent?n.originalEvent._stopped=!0:n.cancelBubble=!0,this}function mo(n){return fo(n,"wheel",di),this}function wr(n){return $t(n,"mousedown touchstart dblclick contextmenu",di),n._leaflet_disable_click=!0,this}function ze(n){return n.preventDefault?n.preventDefault():n.returnValue=!1,this}function pi(n){return ze(n),di(n),this}function xl(n){if(n.composedPath)return n.composedPath();for(var r=[],a=n.target;a;)r.push(a),a=a.parentNode;return r}function yl(n,r){if(!r)return new V(n.clientX,n.clientY);var a=ho(r),h=a.boundingClientRect;return new V((n.clientX-h.left)/a.x-r.clientLeft,(n.clientY-h.top)/a.y-r.clientTop)}var hu=Ut.linux&&Ut.chrome?window.devicePixelRatio:Ut.mac?window.devicePixelRatio*3:window.devicePixelRatio>0?2*window.devicePixelRatio:1;function Ml(n){return Ut.edge?n.wheelDeltaY/2:n.deltaY&&n.deltaMode===0?-n.deltaY/hu:n.deltaY&&n.deltaMode===1?-n.deltaY*20:n.deltaY&&n.deltaMode===2?-n.deltaY*60:n.deltaX||n.deltaZ?0:n.wheelDelta?(n.wheelDeltaY||n.wheelDelta)/2:n.detail&&Math.abs(n.detail)<32765?-n.detail*20:n.detail?n.detail/-32765*60:0}function _o(n,r){var a=r.relatedTarget;if(!a)return!0;try{for(;a&&a!==n;)a=a.parentNode}catch{return!1}return a!==n}var uu={__proto__:null,on:$t,off:Me,stopPropagation:di,disableScrollPropagation:mo,disableClickPropagation:wr,preventDefault:ze,stop:pi,getPropagationPath:xl,getMousePosition:yl,getWheelDelta:Ml,isExternalTarget:_o,addListener:$t,removeListener:Me},Sl=ct.extend({run:function(n,r,a,h){this.stop(),this._el=n,this._inProgress=!0,this._duration=a||.25,this._easeOutPower=1/Math.max(h||.5,.2),this._startPos=fi(n),this._offset=r.subtract(this._startPos),this._startTime=+new Date,this.fire("start"),this._animate()},stop:function(){this._inProgress&&(this._step(!0),this._complete())},_animate:function(){this._animId=O(this._animate,this),this._step()},_step:function(n){var r=+new Date-this._startTime,a=this._duration*1e3;r<a?this._runFrame(this._easeOut(r/a),n):(this._runFrame(1),this._complete())},_runFrame:function(n,r){var a=this._startPos.add(this._offset.multiplyBy(n));r&&a._round(),be(this._el,a),this.fire("step")},_complete:function(){K(this._animId),this._inProgress=!1,this.fire("end")},_easeOut:function(n){return 1-Math.pow(1-n,this._easeOutPower)}}),ce=ct.extend({options:{crs:Se,center:void 0,zoom:void 0,minZoom:void 0,maxZoom:void 0,layers:[],maxBounds:void 0,renderer:void 0,zoomAnimation:!0,zoomAnimationThreshold:4,fadeAnimation:!0,markerZoomAnimation:!0,transform3DLimit:8388608,zoomSnap:1,zoomDelta:1,trackResize:!0},initialize:function(n,r){r=b(this,r),this._handlers=[],this._layers={},this._zoomBoundLayers={},this._sizeChanged=!0,this._initContainer(n),this._initLayout(),this._onResize=c(this._onResize,this),this._initEvents(),r.maxBounds&&this.setMaxBounds(r.maxBounds),r.zoom!==void 0&&(this._zoom=this._limitZoom(r.zoom)),r.center&&r.zoom!==void 0&&this.setView(ut(r.center),r.zoom,{reset:!0}),this.callInitHooks(),this._zoomAnimated=ee&&Ut.any3d&&!Ut.mobileOpera&&this.options.zoomAnimation,this._zoomAnimated&&(this._createAnimProxy(),$t(this._proxy,fe,this._catchTransitionEnd,this)),this._addLayers(this.options.layers)},setView:function(n,r,a){if(r=r===void 0?this._zoom:this._limitZoom(r),n=this._limitCenter(ut(n),r,this.options.maxBounds),a=a||{},this._stop(),this._loaded&&!a.reset&&a!==!0){a.animate!==void 0&&(a.zoom=o({animate:a.animate},a.zoom),a.pan=o({animate:a.animate,duration:a.duration},a.pan));var h=this._zoom!==r?this._tryAnimatedZoom&&this._tryAnimatedZoom(n,r,a.zoom):this._tryAnimatedPan(n,a.pan);if(h)return clearTimeout(this._sizeTimer),this}return this._resetView(n,r,a.pan&&a.pan.noMoveStart),this},setZoom:function(n,r){return this._loaded?this.setView(this.getCenter(),n,{zoom:r}):(this._zoom=n,this)},zoomIn:function(n,r){return n=n||(Ut.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom+n,r)},zoomOut:function(n,r){return n=n||(Ut.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom-n,r)},setZoomAround:function(n,r,a){var h=this.getZoomScale(r),d=this.getSize().divideBy(2),M=n instanceof V?n:this.latLngToContainerPoint(n),I=M.subtract(d).multiplyBy(1-1/h),G=this.containerPointToLatLng(d.add(I));return this.setView(G,r,{zoom:a})},_getBoundsCenterZoom:function(n,r){r=r||{},n=n.getBounds?n.getBounds():J(n);var a=rt(r.paddingTopLeft||r.padding||[0,0]),h=rt(r.paddingBottomRight||r.padding||[0,0]),d=this.getBoundsZoom(n,!1,a.add(h));if(d=typeof r.maxZoom=="number"?Math.min(r.maxZoom,d):d,d===1/0)return{center:n.getCenter(),zoom:d};var M=h.subtract(a).divideBy(2),I=this.project(n.getSouthWest(),d),G=this.project(n.getNorthEast(),d),$=this.unproject(I.add(G).divideBy(2).add(M),d);return{center:$,zoom:d}},fitBounds:function(n,r){if(n=J(n),!n.isValid())throw new Error("Bounds are not valid.");var a=this._getBoundsCenterZoom(n,r);return this.setView(a.center,a.zoom,r)},fitWorld:function(n){return this.fitBounds([[-90,-180],[90,180]],n)},panTo:function(n,r){return this.setView(n,this._zoom,{pan:r})},panBy:function(n,r){if(n=rt(n).round(),r=r||{},!n.x&&!n.y)return this.fire("moveend");if(r.animate!==!0&&!this.getSize().contains(n))return this._resetView(this.unproject(this.project(this.getCenter()).add(n)),this.getZoom()),this;if(this._panAnim||(this._panAnim=new Sl,this._panAnim.on({step:this._onPanTransitionStep,end:this._onPanTransitionEnd},this)),r.noMoveStart||this.fire("movestart"),r.animate!==!1){Ft(this._mapPane,"leaflet-pan-anim");var a=this._getMapPanePos().subtract(n).round();this._panAnim.run(this._mapPane,a,r.duration||.25,r.easeLinearity)}else this._rawPanBy(n),this.fire("move").fire("moveend");return this},flyTo:function(n,r,a){if(a=a||{},a.animate===!1||!Ut.any3d)return this.setView(n,r,a);this._stop();var h=this.project(this.getCenter()),d=this.project(n),M=this.getSize(),I=this._zoom;n=ut(n),r=r===void 0?I:r;var G=Math.max(M.x,M.y),$=G*this.getZoomScale(I,r),lt=d.distanceTo(h)||1,bt=1.42,Vt=bt*bt;function ne(Pe){var ds=Pe?-1:1,Qu=Pe?$:G,tf=$*$-G*G+ds*Vt*Vt*lt*lt,ef=2*Qu*Vt*lt,Ao=tf/ef,nc=Math.sqrt(Ao*Ao+1)-Ao,nf=nc<1e-9?-18:Math.log(nc);return nf}function Ze(Pe){return(Math.exp(Pe)-Math.exp(-Pe))/2}function Oe(Pe){return(Math.exp(Pe)+Math.exp(-Pe))/2}function ln(Pe){return Ze(Pe)/Oe(Pe)}var tn=ne(0);function ki(Pe){return G*(Oe(tn)/Oe(tn+bt*Pe))}function $u(Pe){return G*(Oe(tn)*ln(tn+bt*Pe)-Ze(tn))/Vt}function Ku(Pe){return 1-Math.pow(1-Pe,1.5)}var ju=Date.now(),tc=(ne(1)-tn)/bt,Ju=a.duration?1e3*a.duration:1e3*tc*.8;function ec(){var Pe=(Date.now()-ju)/Ju,ds=Ku(Pe)*tc;Pe<=1?(this._flyToFrame=O(ec,this),this._move(this.unproject(h.add(d.subtract(h).multiplyBy($u(ds)/lt)),I),this.getScaleZoom(G/ki(ds),I),{flyTo:!0})):this._move(n,r)._moveEnd(!0)}return this._moveStart(!0,a.noMoveStart),ec.call(this),this},flyToBounds:function(n,r){var a=this._getBoundsCenterZoom(n,r);return this.flyTo(a.center,a.zoom,r)},setMaxBounds:function(n){return n=J(n),this.listens("moveend",this._panInsideMaxBounds)&&this.off("moveend",this._panInsideMaxBounds),n.isValid()?(this.options.maxBounds=n,this._loaded&&this._panInsideMaxBounds(),this.on("moveend",this._panInsideMaxBounds)):(this.options.maxBounds=null,this)},setMinZoom:function(n){var r=this.options.minZoom;return this.options.minZoom=n,this._loaded&&r!==n&&(this.fire("zoomlevelschange"),this.getZoom()<this.options.minZoom)?this.setZoom(n):this},setMaxZoom:function(n){var r=this.options.maxZoom;return this.options.maxZoom=n,this._loaded&&r!==n&&(this.fire("zoomlevelschange"),this.getZoom()>this.options.maxZoom)?this.setZoom(n):this},panInsideBounds:function(n,r){this._enforcingBounds=!0;var a=this.getCenter(),h=this._limitCenter(a,this._zoom,J(n));return a.equals(h)||this.panTo(h,r),this._enforcingBounds=!1,this},panInside:function(n,r){r=r||{};var a=rt(r.paddingTopLeft||r.padding||[0,0]),h=rt(r.paddingBottomRight||r.padding||[0,0]),d=this.project(this.getCenter()),M=this.project(n),I=this.getPixelBounds(),G=zt([I.min.add(a),I.max.subtract(h)]),$=G.getSize();if(!G.contains(M)){this._enforcingBounds=!0;var lt=M.subtract(G.getCenter()),bt=G.extend(M).getSize().subtract($);d.x+=lt.x<0?-bt.x:bt.x,d.y+=lt.y<0?-bt.y:bt.y,this.panTo(this.unproject(d),r),this._enforcingBounds=!1}return this},invalidateSize:function(n){if(!this._loaded)return this;n=o({animate:!1,pan:!0},n===!0?{animate:!0}:n);var r=this.getSize();this._sizeChanged=!0,this._lastCenter=null;var a=this.getSize(),h=r.divideBy(2).round(),d=a.divideBy(2).round(),M=h.subtract(d);return!M.x&&!M.y?this:(n.animate&&n.pan?this.panBy(M):(n.pan&&this._rawPanBy(M),this.fire("move"),n.debounceMoveend?(clearTimeout(this._sizeTimer),this._sizeTimer=setTimeout(c(this.fire,this,"moveend"),200)):this.fire("moveend")),this.fire("resize",{oldSize:r,newSize:a}))},stop:function(){return this.setZoom(this._limitZoom(this._zoom)),this.options.zoomSnap||this.fire("viewreset"),this._stop()},locate:function(n){if(n=this._locateOptions=o({timeout:1e4,watch:!1},n),!("geolocation"in navigator))return this._handleGeolocationError({code:0,message:"Geolocation not supported."}),this;var r=c(this._handleGeolocationResponse,this),a=c(this._handleGeolocationError,this);return n.watch?this._locationWatchId=navigator.geolocation.watchPosition(r,a,n):navigator.geolocation.getCurrentPosition(r,a,n),this},stopLocate:function(){return navigator.geolocation&&navigator.geolocation.clearWatch&&navigator.geolocation.clearWatch(this._locationWatchId),this._locateOptions&&(this._locateOptions.setView=!1),this},_handleGeolocationError:function(n){if(this._container._leaflet_id){var r=n.code,a=n.message||(r===1?"permission denied":r===2?"position unavailable":"timeout");this._locateOptions.setView&&!this._loaded&&this.fitWorld(),this.fire("locationerror",{code:r,message:"Geolocation error: "+a+"."})}},_handleGeolocationResponse:function(n){if(this._container._leaflet_id){var r=n.coords.latitude,a=n.coords.longitude,h=new it(r,a),d=h.toBounds(n.coords.accuracy*2),M=this._locateOptions;if(M.setView){var I=this.getBoundsZoom(d);this.setView(h,M.maxZoom?Math.min(I,M.maxZoom):I)}var G={latlng:h,bounds:d,timestamp:n.timestamp};for(var $ in n.coords)typeof n.coords[$]=="number"&&(G[$]=n.coords[$]);this.fire("locationfound",G)}},addHandler:function(n,r){if(!r)return this;var a=this[n]=new r(this);return this._handlers.push(a),this.options[n]&&a.enable(),this},remove:function(){if(this._initEvents(!0),this.options.maxBounds&&this.off("moveend",this._panInsideMaxBounds),this._containerId!==this._container._leaflet_id)throw new Error("Map container is being reused by another instance");try{delete this._container._leaflet_id,delete this._containerId}catch{this._container._leaflet_id=void 0,this._containerId=void 0}this._locationWatchId!==void 0&&this.stopLocate(),this._stop(),mt(this._mapPane),this._clearControlPos&&this._clearControlPos(),this._resizeRequest&&(K(this._resizeRequest),this._resizeRequest=null),this._clearHandlers(),this._loaded&&this.fire("unload");var n;for(n in this._layers)this._layers[n].remove();for(n in this._panes)mt(this._panes[n]);return this._layers=[],this._panes=[],delete this._mapPane,delete this._renderer,this},createPane:function(n,r){var a="leaflet-pane"+(n?" leaflet-"+n.replace("Pane","")+"-pane":""),h=Pt("div",a,r||this._mapPane);return n&&(this._panes[n]=h),h},getCenter:function(){return this._checkIfLoaded(),this._lastCenter&&!this._moved()?this._lastCenter.clone():this.layerPointToLatLng(this._getCenterLayerPoint())},getZoom:function(){return this._zoom},getBounds:function(){var n=this.getPixelBounds(),r=this.unproject(n.getBottomLeft()),a=this.unproject(n.getTopRight());return new Yt(r,a)},getMinZoom:function(){return this.options.minZoom===void 0?this._layersMinZoom||0:this.options.minZoom},getMaxZoom:function(){return this.options.maxZoom===void 0?this._layersMaxZoom===void 0?1/0:this._layersMaxZoom:this.options.maxZoom},getBoundsZoom:function(n,r,a){n=J(n),a=rt(a||[0,0]);var h=this.getZoom()||0,d=this.getMinZoom(),M=this.getMaxZoom(),I=n.getNorthWest(),G=n.getSouthEast(),$=this.getSize().subtract(a),lt=zt(this.project(G,h),this.project(I,h)).getSize(),bt=Ut.any3d?this.options.zoomSnap:1,Vt=$.x/lt.x,ne=$.y/lt.y,Ze=r?Math.max(Vt,ne):Math.min(Vt,ne);return h=this.getScaleZoom(Ze,h),bt&&(h=Math.round(h/(bt/100))*(bt/100),h=r?Math.ceil(h/bt)*bt:Math.floor(h/bt)*bt),Math.max(d,Math.min(M,h))},getSize:function(){return(!this._size||this._sizeChanged)&&(this._size=new V(this._container.clientWidth||0,this._container.clientHeight||0),this._sizeChanged=!1),this._size.clone()},getPixelBounds:function(n,r){var a=this._getTopLeftPoint(n,r);return new _t(a,a.add(this.getSize()))},getPixelOrigin:function(){return this._checkIfLoaded(),this._pixelOrigin},getPixelWorldBounds:function(n){return this.options.crs.getProjectedBounds(n===void 0?this.getZoom():n)},getPane:function(n){return typeof n=="string"?this._panes[n]:n},getPanes:function(){return this._panes},getContainer:function(){return this._container},getZoomScale:function(n,r){var a=this.options.crs;return r=r===void 0?this._zoom:r,a.scale(n)/a.scale(r)},getScaleZoom:function(n,r){var a=this.options.crs;r=r===void 0?this._zoom:r;var h=a.zoom(n*a.scale(r));return isNaN(h)?1/0:h},project:function(n,r){return r=r===void 0?this._zoom:r,this.options.crs.latLngToPoint(ut(n),r)},unproject:function(n,r){return r=r===void 0?this._zoom:r,this.options.crs.pointToLatLng(rt(n),r)},layerPointToLatLng:function(n){var r=rt(n).add(this.getPixelOrigin());return this.unproject(r)},latLngToLayerPoint:function(n){var r=this.project(ut(n))._round();return r._subtract(this.getPixelOrigin())},wrapLatLng:function(n){return this.options.crs.wrapLatLng(ut(n))},wrapLatLngBounds:function(n){return this.options.crs.wrapLatLngBounds(J(n))},distance:function(n,r){return this.options.crs.distance(ut(n),ut(r))},containerPointToLayerPoint:function(n){return rt(n).subtract(this._getMapPanePos())},layerPointToContainerPoint:function(n){return rt(n).add(this._getMapPanePos())},containerPointToLatLng:function(n){var r=this.containerPointToLayerPoint(rt(n));return this.layerPointToLatLng(r)},latLngToContainerPoint:function(n){return this.layerPointToContainerPoint(this.latLngToLayerPoint(ut(n)))},mouseEventToContainerPoint:function(n){return yl(n,this._container)},mouseEventToLayerPoint:function(n){return this.containerPointToLayerPoint(this.mouseEventToContainerPoint(n))},mouseEventToLatLng:function(n){return this.layerPointToLatLng(this.mouseEventToLayerPoint(n))},_initContainer:function(n){var r=this._container=me(n);if(r){if(r._leaflet_id)throw new Error("Map container is already initialized.")}else throw new Error("Map container not found.");$t(r,"scroll",this._onScroll,this),this._containerId=f(r)},_initLayout:function(){var n=this._container;this._fadeAnimated=this.options.fadeAnimation&&Ut.any3d,Ft(n,"leaflet-container"+(Ut.touch?" leaflet-touch":"")+(Ut.retina?" leaflet-retina":"")+(Ut.ielt9?" leaflet-oldie":"")+(Ut.safari?" leaflet-safari":"")+(this._fadeAnimated?" leaflet-fade-anim":""));var r=Ce(n,"position");r!=="absolute"&&r!=="relative"&&r!=="fixed"&&r!=="sticky"&&(n.style.position="relative"),this._initPanes(),this._initControlPos&&this._initControlPos()},_initPanes:function(){var n=this._panes={};this._paneRenderers={},this._mapPane=this.createPane("mapPane",this._container),be(this._mapPane,new V(0,0)),this.createPane("tilePane"),this.createPane("overlayPane"),this.createPane("shadowPane"),this.createPane("markerPane"),this.createPane("tooltipPane"),this.createPane("popupPane"),this.options.markerZoomAnimation||(Ft(n.markerPane,"leaflet-zoom-hide"),Ft(n.shadowPane,"leaflet-zoom-hide"))},_resetView:function(n,r,a){be(this._mapPane,new V(0,0));var h=!this._loaded;this._loaded=!0,r=this._limitZoom(r),this.fire("viewprereset");var d=this._zoom!==r;this._moveStart(d,a)._move(n,r)._moveEnd(d),this.fire("viewreset"),h&&this.fire("load")},_moveStart:function(n,r){return n&&this.fire("zoomstart"),r||this.fire("movestart"),this},_move:function(n,r,a,h){r===void 0&&(r=this._zoom);var d=this._zoom!==r;return this._zoom=r,this._lastCenter=n,this._pixelOrigin=this._getNewPixelOrigin(n),h?a&&a.pinch&&this.fire("zoom",a):((d||a&&a.pinch)&&this.fire("zoom",a),this.fire("move",a)),this},_moveEnd:function(n){return n&&this.fire("zoomend"),this.fire("moveend")},_stop:function(){return K(this._flyToFrame),this._panAnim&&this._panAnim.stop(),this},_rawPanBy:function(n){be(this._mapPane,this._getMapPanePos().subtract(n))},_getZoomSpan:function(){return this.getMaxZoom()-this.getMinZoom()},_panInsideMaxBounds:function(){this._enforcingBounds||this.panInsideBounds(this.options.maxBounds)},_checkIfLoaded:function(){if(!this._loaded)throw new Error("Set map center and zoom first.")},_initEvents:function(n){this._targets={},this._targets[f(this._container)]=this;var r=n?Me:$t;r(this._container,"click dblclick mousedown mouseup mouseover mouseout mousemove contextmenu keypress keydown keyup",this._handleDOMEvent,this),this.options.trackResize&&r(window,"resize",this._onResize,this),Ut.any3d&&this.options.transform3DLimit&&(n?this.off:this.on).call(this,"moveend",this._onMoveEnd)},_onResize:function(){K(this._resizeRequest),this._resizeRequest=O(function(){this.invalidateSize({debounceMoveend:!0})},this)},_onScroll:function(){this._container.scrollTop=0,this._container.scrollLeft=0},_onMoveEnd:function(){var n=this._getMapPanePos();Math.max(Math.abs(n.x),Math.abs(n.y))>=this.options.transform3DLimit&&this._resetView(this.getCenter(),this.getZoom())},_findEventTargets:function(n,r){for(var a=[],h,d=r==="mouseout"||r==="mouseover",M=n.target||n.srcElement,I=!1;M;){if(h=this._targets[f(M)],h&&(r==="click"||r==="preclick")&&this._draggableMoved(h)){I=!0;break}if(h&&h.listens(r,!0)&&(d&&!_o(M,n)||(a.push(h),d))||M===this._container)break;M=M.parentNode}return!a.length&&!I&&!d&&this.listens(r,!0)&&(a=[this]),a},_isClickDisabled:function(n){for(;n&&n!==this._container;){if(n._leaflet_disable_click)return!0;n=n.parentNode}},_handleDOMEvent:function(n){var r=n.target||n.srcElement;if(!(!this._loaded||r._leaflet_disable_events||n.type==="click"&&this._isClickDisabled(r))){var a=n.type;a==="mousedown"&&co(r),this._fireDOMEvent(n,a)}},_mouseEvents:["click","dblclick","mouseover","mouseout","contextmenu"],_fireDOMEvent:function(n,r,a){if(n.type==="click"){var h=o({},n);h.type="preclick",this._fireDOMEvent(h,h.type,a)}var d=this._findEventTargets(n,r);if(a){for(var M=[],I=0;I<a.length;I++)a[I].listens(r,!0)&&M.push(a[I]);d=M.concat(d)}if(d.length){r==="contextmenu"&&ze(n);var G=d[0],$={originalEvent:n};if(n.type!=="keypress"&&n.type!=="keydown"&&n.type!=="keyup"){var lt=G.getLatLng&&(!G._radius||G._radius<=10);$.containerPoint=lt?this.latLngToContainerPoint(G.getLatLng()):this.mouseEventToContainerPoint(n),$.layerPoint=this.containerPointToLayerPoint($.containerPoint),$.latlng=lt?G.getLatLng():this.layerPointToLatLng($.layerPoint)}for(I=0;I<d.length;I++)if(d[I].fire(r,$,!0),$.originalEvent._stopped||d[I].options.bubblingMouseEvents===!1&&C(this._mouseEvents,r)!==-1)return}},_draggableMoved:function(n){return n=n.dragging&&n.dragging.enabled()?n:this,n.dragging&&n.dragging.moved()||this.boxZoom&&this.boxZoom.moved()},_clearHandlers:function(){for(var n=0,r=this._handlers.length;n<r;n++)this._handlers[n].disable()},whenReady:function(n,r){return this._loaded?n.call(r||this,{target:this}):this.on("load",n,r),this},_getMapPanePos:function(){return fi(this._mapPane)||new V(0,0)},_moved:function(){var n=this._getMapPanePos();return n&&!n.equals([0,0])},_getTopLeftPoint:function(n,r){var a=n&&r!==void 0?this._getNewPixelOrigin(n,r):this.getPixelOrigin();return a.subtract(this._getMapPanePos())},_getNewPixelOrigin:function(n,r){var a=this.getSize()._divideBy(2);return this.project(n,r)._subtract(a)._add(this._getMapPanePos())._round()},_latLngToNewLayerPoint:function(n,r,a){var h=this._getNewPixelOrigin(a,r);return this.project(n,r)._subtract(h)},_latLngBoundsToNewLayerBounds:function(n,r,a){var h=this._getNewPixelOrigin(a,r);return zt([this.project(n.getSouthWest(),r)._subtract(h),this.project(n.getNorthWest(),r)._subtract(h),this.project(n.getSouthEast(),r)._subtract(h),this.project(n.getNorthEast(),r)._subtract(h)])},_getCenterLayerPoint:function(){return this.containerPointToLayerPoint(this.getSize()._divideBy(2))},_getCenterOffset:function(n){return this.latLngToLayerPoint(n).subtract(this._getCenterLayerPoint())},_limitCenter:function(n,r,a){if(!a)return n;var h=this.project(n,r),d=this.getSize().divideBy(2),M=new _t(h.subtract(d),h.add(d)),I=this._getBoundsOffset(M,a,r);return Math.abs(I.x)<=1&&Math.abs(I.y)<=1?n:this.unproject(h.add(I),r)},_limitOffset:function(n,r){if(!r)return n;var a=this.getPixelBounds(),h=new _t(a.min.add(n),a.max.add(n));return n.add(this._getBoundsOffset(h,r))},_getBoundsOffset:function(n,r,a){var h=zt(this.project(r.getNorthEast(),a),this.project(r.getSouthWest(),a)),d=h.min.subtract(n.min),M=h.max.subtract(n.max),I=this._rebound(d.x,-M.x),G=this._rebound(d.y,-M.y);return new V(I,G)},_rebound:function(n,r){return n+r>0?Math.round(n-r)/2:Math.max(0,Math.ceil(n))-Math.max(0,Math.floor(r))},_limitZoom:function(n){var r=this.getMinZoom(),a=this.getMaxZoom(),h=Ut.any3d?this.options.zoomSnap:1;return h&&(n=Math.round(n/h)*h),Math.max(r,Math.min(a,n))},_onPanTransitionStep:function(){this.fire("move")},_onPanTransitionEnd:function(){ye(this._mapPane,"leaflet-pan-anim"),this.fire("moveend")},_tryAnimatedPan:function(n,r){var a=this._getCenterOffset(n)._trunc();return(r&&r.animate)!==!0&&!this.getSize().contains(a)?!1:(this.panBy(a,r),!0)},_createAnimProxy:function(){var n=this._proxy=Pt("div","leaflet-proxy leaflet-zoom-animated");this._panes.mapPane.appendChild(n),this.on("zoomanim",function(r){var a=Rt,h=this._proxy.style[a];ke(this._proxy,this.project(r.center,r.zoom),this.getZoomScale(r.zoom,1)),h===this._proxy.style[a]&&this._animatingZoom&&this._onZoomTransitionEnd()},this),this.on("load moveend",this._animMoveEnd,this),this._on("unload",this._destroyAnimProxy,this)},_destroyAnimProxy:function(){mt(this._proxy),this.off("load moveend",this._animMoveEnd,this),delete this._proxy},_animMoveEnd:function(){var n=this.getCenter(),r=this.getZoom();ke(this._proxy,this.project(n,r),this.getZoomScale(r,1))},_catchTransitionEnd:function(n){this._animatingZoom&&n.propertyName.indexOf("transform")>=0&&this._onZoomTransitionEnd()},_nothingToAnimate:function(){return!this._container.getElementsByClassName("leaflet-zoom-animated").length},_tryAnimatedZoom:function(n,r,a){if(this._animatingZoom)return!0;if(a=a||{},!this._zoomAnimated||a.animate===!1||this._nothingToAnimate()||Math.abs(r-this._zoom)>this.options.zoomAnimationThreshold)return!1;var h=this.getZoomScale(r),d=this._getCenterOffset(n)._divideBy(1-1/h);return a.animate!==!0&&!this.getSize().contains(d)?!1:(O(function(){this._moveStart(!0,a.noMoveStart||!1)._animateZoom(n,r,!0)},this),!0)},_animateZoom:function(n,r,a,h){this._mapPane&&(a&&(this._animatingZoom=!0,this._animateToCenter=n,this._animateToZoom=r,Ft(this._mapPane,"leaflet-zoom-anim")),this.fire("zoomanim",{center:n,zoom:r,noUpdate:h}),this._tempFireZoomEvent||(this._tempFireZoomEvent=this._zoom!==this._animateToZoom),this._move(this._animateToCenter,this._animateToZoom,void 0,!0),setTimeout(c(this._onZoomTransitionEnd,this),250))},_onZoomTransitionEnd:function(){this._animatingZoom&&(this._mapPane&&ye(this._mapPane,"leaflet-zoom-anim"),this._animatingZoom=!1,this._move(this._animateToCenter,this._animateToZoom,void 0,!0),this._tempFireZoomEvent&&this.fire("zoom"),delete this._tempFireZoomEvent,this.fire("move"),this._moveEnd(!0))}});function fu(n,r){return new ce(n,r)}var _n=et.extend({options:{position:"topright"},initialize:function(n){b(this,n)},getPosition:function(){return this.options.position},setPosition:function(n){var r=this._map;return r&&r.removeControl(this),this.options.position=n,r&&r.addControl(this),this},getContainer:function(){return this._container},addTo:function(n){this.remove(),this._map=n;var r=this._container=this.onAdd(n),a=this.getPosition(),h=n._controlCorners[a];return Ft(r,"leaflet-control"),a.indexOf("bottom")!==-1?h.insertBefore(r,h.firstChild):h.appendChild(r),this._map.on("unload",this.remove,this),this},remove:function(){return this._map?(mt(this._container),this.onRemove&&this.onRemove(this._map),this._map.off("unload",this.remove,this),this._map=null,this):this},_refocusOnMap:function(n){this._map&&n&&n.screenX>0&&n.screenY>0&&this._map.getContainer().focus()}}),Ar=function(n){return new _n(n)};ce.include({addControl:function(n){return n.addTo(this),this},removeControl:function(n){return n.remove(),this},_initControlPos:function(){var n=this._controlCorners={},r="leaflet-",a=this._controlContainer=Pt("div",r+"control-container",this._container);function h(d,M){var I=r+d+" "+r+M;n[d+M]=Pt("div",I,a)}h("top","left"),h("top","right"),h("bottom","left"),h("bottom","right")},_clearControlPos:function(){for(var n in this._controlCorners)mt(this._controlCorners[n]);mt(this._controlContainer),delete this._controlCorners,delete this._controlContainer}});var El=_n.extend({options:{collapsed:!0,position:"topright",autoZIndex:!0,hideSingleBase:!1,sortLayers:!1,sortFunction:function(n,r,a,h){return a<h?-1:h<a?1:0}},initialize:function(n,r,a){b(this,a),this._layerControlInputs=[],this._layers=[],this._lastZIndex=0,this._handlingClick=!1,this._preventClick=!1;for(var h in n)this._addLayer(n[h],h);for(h in r)this._addLayer(r[h],h,!0)},onAdd:function(n){this._initLayout(),this._update(),this._map=n,n.on("zoomend",this._checkDisabledLayers,this);for(var r=0;r<this._layers.length;r++)this._layers[r].layer.on("add remove",this._onLayerChange,this);return this._container},addTo:function(n){return _n.prototype.addTo.call(this,n),this._expandIfNotCollapsed()},onRemove:function(){this._map.off("zoomend",this._checkDisabledLayers,this);for(var n=0;n<this._layers.length;n++)this._layers[n].layer.off("add remove",this._onLayerChange,this)},addBaseLayer:function(n,r){return this._addLayer(n,r),this._map?this._update():this},addOverlay:function(n,r){return this._addLayer(n,r,!0),this._map?this._update():this},removeLayer:function(n){n.off("add remove",this._onLayerChange,this);var r=this._getLayer(f(n));return r&&this._layers.splice(this._layers.indexOf(r),1),this._map?this._update():this},expand:function(){Ft(this._container,"leaflet-control-layers-expanded"),this._section.style.height=null;var n=this._map.getSize().y-(this._container.offsetTop+50);return n<this._section.clientHeight?(Ft(this._section,"leaflet-control-layers-scrollbar"),this._section.style.height=n+"px"):ye(this._section,"leaflet-control-layers-scrollbar"),this._checkDisabledLayers(),this},collapse:function(){return ye(this._container,"leaflet-control-layers-expanded"),this},_initLayout:function(){var n="leaflet-control-layers",r=this._container=Pt("div",n),a=this.options.collapsed;r.setAttribute("aria-haspopup",!0),wr(r),mo(r);var h=this._section=Pt("section",n+"-list");a&&(this._map.on("click",this.collapse,this),$t(r,{mouseenter:this._expandSafely,mouseleave:this.collapse},this));var d=this._layersLink=Pt("a",n+"-toggle",r);d.href="#",d.title="Layers",d.setAttribute("role","button"),$t(d,{keydown:function(M){M.keyCode===13&&this._expandSafely()},click:function(M){ze(M),this._expandSafely()}},this),a||this.expand(),this._baseLayersList=Pt("div",n+"-base",h),this._separator=Pt("div",n+"-separator",h),this._overlaysList=Pt("div",n+"-overlays",h),r.appendChild(h)},_getLayer:function(n){for(var r=0;r<this._layers.length;r++)if(this._layers[r]&&f(this._layers[r].layer)===n)return this._layers[r]},_addLayer:function(n,r,a){this._map&&n.on("add remove",this._onLayerChange,this),this._layers.push({layer:n,name:r,overlay:a}),this.options.sortLayers&&this._layers.sort(c(function(h,d){return this.options.sortFunction(h.layer,d.layer,h.name,d.name)},this)),this.options.autoZIndex&&n.setZIndex&&(this._lastZIndex++,n.setZIndex(this._lastZIndex)),this._expandIfNotCollapsed()},_update:function(){if(!this._container)return this;Je(this._baseLayersList),Je(this._overlaysList),this._layerControlInputs=[];var n,r,a,h,d=0;for(a=0;a<this._layers.length;a++)h=this._layers[a],this._addItem(h),r=r||h.overlay,n=n||!h.overlay,d+=h.overlay?0:1;return this.options.hideSingleBase&&(n=n&&d>1,this._baseLayersList.style.display=n?"":"none"),this._separator.style.display=r&&n?"":"none",this},_onLayerChange:function(n){this._handlingClick||this._update();var r=this._getLayer(f(n.target)),a=r.overlay?n.type==="add"?"overlayadd":"overlayremove":n.type==="add"?"baselayerchange":null;a&&this._map.fire(a,r)},_createRadioElement:function(n,r){var a='<input type="radio" class="leaflet-control-layers-selector" name="'+n+'"'+(r?' checked="checked"':"")+"/>",h=document.createElement("div");return h.innerHTML=a,h.firstChild},_addItem:function(n){var r=document.createElement("label"),a=this._map.hasLayer(n.layer),h;n.overlay?(h=document.createElement("input"),h.type="checkbox",h.className="leaflet-control-layers-selector",h.defaultChecked=a):h=this._createRadioElement("leaflet-base-layers_"+f(this),a),this._layerControlInputs.push(h),h.layerId=f(n.layer),$t(h,"click",this._onInputClick,this);var d=document.createElement("span");d.innerHTML=" "+n.name;var M=document.createElement("span");r.appendChild(M),M.appendChild(h),M.appendChild(d);var I=n.overlay?this._overlaysList:this._baseLayersList;return I.appendChild(r),this._checkDisabledLayers(),r},_onInputClick:function(){if(!this._preventClick){var n=this._layerControlInputs,r,a,h=[],d=[];this._handlingClick=!0;for(var M=n.length-1;M>=0;M--)r=n[M],a=this._getLayer(r.layerId).layer,r.checked?h.push(a):r.checked||d.push(a);for(M=0;M<d.length;M++)this._map.hasLayer(d[M])&&this._map.removeLayer(d[M]);for(M=0;M<h.length;M++)this._map.hasLayer(h[M])||this._map.addLayer(h[M]);this._handlingClick=!1,this._refocusOnMap()}},_checkDisabledLayers:function(){for(var n=this._layerControlInputs,r,a,h=this._map.getZoom(),d=n.length-1;d>=0;d--)r=n[d],a=this._getLayer(r.layerId).layer,r.disabled=a.options.minZoom!==void 0&&h<a.options.minZoom||a.options.maxZoom!==void 0&&h>a.options.maxZoom},_expandIfNotCollapsed:function(){return this._map&&!this.options.collapsed&&this.expand(),this},_expandSafely:function(){var n=this._section;this._preventClick=!0,$t(n,"click",ze),this.expand();var r=this;setTimeout(function(){Me(n,"click",ze),r._preventClick=!1})}}),du=function(n,r,a){return new El(n,r,a)},go=_n.extend({options:{position:"topleft",zoomInText:'<span aria-hidden="true">+</span>',zoomInTitle:"Zoom in",zoomOutText:'<span aria-hidden="true">&#x2212;</span>',zoomOutTitle:"Zoom out"},onAdd:function(n){var r="leaflet-control-zoom",a=Pt("div",r+" leaflet-bar"),h=this.options;return this._zoomInButton=this._createButton(h.zoomInText,h.zoomInTitle,r+"-in",a,this._zoomIn),this._zoomOutButton=this._createButton(h.zoomOutText,h.zoomOutTitle,r+"-out",a,this._zoomOut),this._updateDisabled(),n.on("zoomend zoomlevelschange",this._updateDisabled,this),a},onRemove:function(n){n.off("zoomend zoomlevelschange",this._updateDisabled,this)},disable:function(){return this._disabled=!0,this._updateDisabled(),this},enable:function(){return this._disabled=!1,this._updateDisabled(),this},_zoomIn:function(n){!this._disabled&&this._map._zoom<this._map.getMaxZoom()&&this._map.zoomIn(this._map.options.zoomDelta*(n.shiftKey?3:1))},_zoomOut:function(n){!this._disabled&&this._map._zoom>this._map.getMinZoom()&&this._map.zoomOut(this._map.options.zoomDelta*(n.shiftKey?3:1))},_createButton:function(n,r,a,h,d){var M=Pt("a",a,h);return M.innerHTML=n,M.href="#",M.title=r,M.setAttribute("role","button"),M.setAttribute("aria-label",r),wr(M),$t(M,"click",pi),$t(M,"click",d,this),$t(M,"click",this._refocusOnMap,this),M},_updateDisabled:function(){var n=this._map,r="leaflet-disabled";ye(this._zoomInButton,r),ye(this._zoomOutButton,r),this._zoomInButton.setAttribute("aria-disabled","false"),this._zoomOutButton.setAttribute("aria-disabled","false"),(this._disabled||n._zoom===n.getMinZoom())&&(Ft(this._zoomOutButton,r),this._zoomOutButton.setAttribute("aria-disabled","true")),(this._disabled||n._zoom===n.getMaxZoom())&&(Ft(this._zoomInButton,r),this._zoomInButton.setAttribute("aria-disabled","true"))}});ce.mergeOptions({zoomControl:!0}),ce.addInitHook(function(){this.options.zoomControl&&(this.zoomControl=new go,this.addControl(this.zoomControl))});var pu=function(n){return new go(n)},Tl=_n.extend({options:{position:"bottomleft",maxWidth:100,metric:!0,imperial:!0},onAdd:function(n){var r="leaflet-control-scale",a=Pt("div",r),h=this.options;return this._addScales(h,r+"-line",a),n.on(h.updateWhenIdle?"moveend":"move",this._update,this),n.whenReady(this._update,this),a},onRemove:function(n){n.off(this.options.updateWhenIdle?"moveend":"move",this._update,this)},_addScales:function(n,r,a){n.metric&&(this._mScale=Pt("div",r,a)),n.imperial&&(this._iScale=Pt("div",r,a))},_update:function(){var n=this._map,r=n.getSize().y/2,a=n.distance(n.containerPointToLatLng([0,r]),n.containerPointToLatLng([this.options.maxWidth,r]));this._updateScales(a)},_updateScales:function(n){this.options.metric&&n&&this._updateMetric(n),this.options.imperial&&n&&this._updateImperial(n)},_updateMetric:function(n){var r=this._getRoundNum(n),a=r<1e3?r+" m":r/1e3+" km";this._updateScale(this._mScale,a,r/n)},_updateImperial:function(n){var r=n*3.2808399,a,h,d;r>5280?(a=r/5280,h=this._getRoundNum(a),this._updateScale(this._iScale,h+" mi",h/a)):(d=this._getRoundNum(r),this._updateScale(this._iScale,d+" ft",d/r))},_updateScale:function(n,r,a){n.style.width=Math.round(this.options.maxWidth*a)+"px",n.innerHTML=r},_getRoundNum:function(n){var r=Math.pow(10,(Math.floor(n)+"").length-1),a=n/r;return a=a>=10?10:a>=5?5:a>=3?3:a>=2?2:1,r*a}}),mu=function(n){return new Tl(n)},_u='<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="12" height="8" viewBox="0 0 12 8" class="leaflet-attribution-flag"><path fill="#4C7BE1" d="M0 0h12v4H0z"/><path fill="#FFD500" d="M0 4h12v3H0z"/><path fill="#E0BC00" d="M0 7h12v1H0z"/></svg>',vo=_n.extend({options:{position:"bottomright",prefix:'<a href="https://leafletjs.com" title="A JavaScript library for interactive maps">'+(Ut.inlineSvg?_u+" ":"")+"Leaflet</a>"},initialize:function(n){b(this,n),this._attributions={}},onAdd:function(n){n.attributionControl=this,this._container=Pt("div","leaflet-control-attribution"),wr(this._container);for(var r in n._layers)n._layers[r].getAttribution&&this.addAttribution(n._layers[r].getAttribution());return this._update(),n.on("layeradd",this._addAttribution,this),this._container},onRemove:function(n){n.off("layeradd",this._addAttribution,this)},_addAttribution:function(n){n.layer.getAttribution&&(this.addAttribution(n.layer.getAttribution()),n.layer.once("remove",function(){this.removeAttribution(n.layer.getAttribution())},this))},setPrefix:function(n){return this.options.prefix=n,this._update(),this},addAttribution:function(n){return n?(this._attributions[n]||(this._attributions[n]=0),this._attributions[n]++,this._update(),this):this},removeAttribution:function(n){return n?(this._attributions[n]&&(this._attributions[n]--,this._update()),this):this},_update:function(){if(this._map){var n=[];for(var r in this._attributions)this._attributions[r]&&n.push(r);var a=[];this.options.prefix&&a.push(this.options.prefix),n.length&&a.push(n.join(", ")),this._container.innerHTML=a.join(' <span aria-hidden="true">|</span> ')}}});ce.mergeOptions({attributionControl:!0}),ce.addInitHook(function(){this.options.attributionControl&&new vo().addTo(this)});var gu=function(n){return new vo(n)};_n.Layers=El,_n.Zoom=go,_n.Scale=Tl,_n.Attribution=vo,Ar.layers=du,Ar.zoom=pu,Ar.scale=mu,Ar.attribution=gu;var An=et.extend({initialize:function(n){this._map=n},enable:function(){return this._enabled?this:(this._enabled=!0,this.addHooks(),this)},disable:function(){return this._enabled?(this._enabled=!1,this.removeHooks(),this):this},enabled:function(){return!!this._enabled}});An.addTo=function(n,r){return n.addHandler(r,this),this};var vu={Events:tt},bl=Ut.touch?"touchstart mousedown":"mousedown",Kn=ct.extend({options:{clickTolerance:3},initialize:function(n,r,a,h){b(this,h),this._element=n,this._dragStartTarget=r||n,this._preventOutline=a},enable:function(){this._enabled||($t(this._dragStartTarget,bl,this._onDown,this),this._enabled=!0)},disable:function(){this._enabled&&(Kn._dragging===this&&this.finishDrag(!0),Me(this._dragStartTarget,bl,this._onDown,this),this._enabled=!1,this._moved=!1)},_onDown:function(n){if(this._enabled&&(this._moved=!1,!bn(this._element,"leaflet-zoom-anim"))){if(n.touches&&n.touches.length!==1){Kn._dragging===this&&this.finishDrag();return}if(!(Kn._dragging||n.shiftKey||n.which!==1&&n.button!==1&&!n.touches)&&(Kn._dragging=this,this._preventOutline&&co(this._element),oo(),Er(),!this._moving)){this.fire("down");var r=n.touches?n.touches[0]:n,a=gl(this._element);this._startPoint=new V(r.clientX,r.clientY),this._startPos=fi(this._element),this._parentScale=ho(a);var h=n.type==="mousedown";$t(document,h?"mousemove":"touchmove",this._onMove,this),$t(document,h?"mouseup":"touchend touchcancel",this._onUp,this)}}},_onMove:function(n){if(this._enabled){if(n.touches&&n.touches.length>1){this._moved=!0;return}var r=n.touches&&n.touches.length===1?n.touches[0]:n,a=new V(r.clientX,r.clientY)._subtract(this._startPoint);!a.x&&!a.y||Math.abs(a.x)+Math.abs(a.y)<this.options.clickTolerance||(a.x/=this._parentScale.x,a.y/=this._parentScale.y,ze(n),this._moved||(this.fire("dragstart"),this._moved=!0,Ft(document.body,"leaflet-dragging"),this._lastTarget=n.target||n.srcElement,window.SVGElementInstance&&this._lastTarget instanceof window.SVGElementInstance&&(this._lastTarget=this._lastTarget.correspondingUseElement),Ft(this._lastTarget,"leaflet-drag-target")),this._newPos=this._startPos.add(a),this._moving=!0,this._lastEvent=n,this._updatePosition())}},_updatePosition:function(){var n={originalEvent:this._lastEvent};this.fire("predrag",n),be(this._element,this._newPos),this.fire("drag",n)},_onUp:function(){this._enabled&&this.finishDrag()},finishDrag:function(n){ye(document.body,"leaflet-dragging"),this._lastTarget&&(ye(this._lastTarget,"leaflet-drag-target"),this._lastTarget=null),Me(document,"mousemove touchmove",this._onMove,this),Me(document,"mouseup touchend touchcancel",this._onUp,this),ao(),Tr();var r=this._moved&&this._moving;this._moving=!1,Kn._dragging=!1,r&&this.fire("dragend",{noInertia:n,distance:this._newPos.distanceTo(this._startPos)})}});function wl(n,r,a){var h,d=[1,4,2,8],M,I,G,$,lt,bt,Vt,ne;for(M=0,bt=n.length;M<bt;M++)n[M]._code=mi(n[M],r);for(G=0;G<4;G++){for(Vt=d[G],h=[],M=0,bt=n.length,I=bt-1;M<bt;I=M++)$=n[M],lt=n[I],$._code&Vt?lt._code&Vt||(ne=ns(lt,$,Vt,r,a),ne._code=mi(ne,r),h.push(ne)):(lt._code&Vt&&(ne=ns(lt,$,Vt,r,a),ne._code=mi(ne,r),h.push(ne)),h.push($));n=h}return n}function Al(n,r){var a,h,d,M,I,G,$,lt,bt;if(!n||n.length===0)throw new Error("latlngs not passed");an(n)||(console.warn("latlngs are not flat! Only the first ring will be used"),n=n[0]);var Vt=ut([0,0]),ne=J(n),Ze=ne.getNorthWest().distanceTo(ne.getSouthWest())*ne.getNorthEast().distanceTo(ne.getNorthWest());Ze<1700&&(Vt=xo(n));var Oe=n.length,ln=[];for(a=0;a<Oe;a++){var tn=ut(n[a]);ln.push(r.project(ut([tn.lat-Vt.lat,tn.lng-Vt.lng])))}for(G=$=lt=0,a=0,h=Oe-1;a<Oe;h=a++)d=ln[a],M=ln[h],I=d.y*M.x-M.y*d.x,$+=(d.x+M.x)*I,lt+=(d.y+M.y)*I,G+=I*3;G===0?bt=ln[0]:bt=[$/G,lt/G];var ki=r.unproject(rt(bt));return ut([ki.lat+Vt.lat,ki.lng+Vt.lng])}function xo(n){for(var r=0,a=0,h=0,d=0;d<n.length;d++){var M=ut(n[d]);r+=M.lat,a+=M.lng,h++}return ut([r/h,a/h])}var xu={__proto__:null,clipPolygon:wl,polygonCenter:Al,centroid:xo};function Cl(n,r){if(!r||!n.length)return n.slice();var a=r*r;return n=Su(n,a),n=Mu(n,a),n}function Pl(n,r,a){return Math.sqrt(Cr(n,r,a,!0))}function yu(n,r,a){return Cr(n,r,a)}function Mu(n,r){var a=n.length,h=typeof Uint8Array<"u"?Uint8Array:Array,d=new h(a);d[0]=d[a-1]=1,yo(n,d,r,0,a-1);var M,I=[];for(M=0;M<a;M++)d[M]&&I.push(n[M]);return I}function yo(n,r,a,h,d){var M=0,I,G,$;for(G=h+1;G<=d-1;G++)$=Cr(n[G],n[h],n[d],!0),$>M&&(I=G,M=$);M>a&&(r[I]=1,yo(n,r,a,h,I),yo(n,r,a,I,d))}function Su(n,r){for(var a=[n[0]],h=1,d=0,M=n.length;h<M;h++)Eu(n[h],n[d])>r&&(a.push(n[h]),d=h);return d<M-1&&a.push(n[M-1]),a}var Rl;function Ll(n,r,a,h,d){var M=h?Rl:mi(n,a),I=mi(r,a),G,$,lt;for(Rl=I;;){if(!(M|I))return[n,r];if(M&I)return!1;G=M||I,$=ns(n,r,G,a,d),lt=mi($,a),G===M?(n=$,M=lt):(r=$,I=lt)}}function ns(n,r,a,h,d){var M=r.x-n.x,I=r.y-n.y,G=h.min,$=h.max,lt,bt;return a&8?(lt=n.x+M*($.y-n.y)/I,bt=$.y):a&4?(lt=n.x+M*(G.y-n.y)/I,bt=G.y):a&2?(lt=$.x,bt=n.y+I*($.x-n.x)/M):a&1&&(lt=G.x,bt=n.y+I*(G.x-n.x)/M),new V(lt,bt,d)}function mi(n,r){var a=0;return n.x<r.min.x?a|=1:n.x>r.max.x&&(a|=2),n.y<r.min.y?a|=4:n.y>r.max.y&&(a|=8),a}function Eu(n,r){var a=r.x-n.x,h=r.y-n.y;return a*a+h*h}function Cr(n,r,a,h){var d=r.x,M=r.y,I=a.x-d,G=a.y-M,$=I*I+G*G,lt;return $>0&&(lt=((n.x-d)*I+(n.y-M)*G)/$,lt>1?(d=a.x,M=a.y):lt>0&&(d+=I*lt,M+=G*lt)),I=n.x-d,G=n.y-M,h?I*I+G*G:new V(d,M)}function an(n){return!R(n[0])||typeof n[0][0]!="object"&&typeof n[0][0]<"u"}function Il(n){return console.warn("Deprecated use of _flat, please use L.LineUtil.isFlat instead."),an(n)}function Dl(n,r){var a,h,d,M,I,G,$,lt;if(!n||n.length===0)throw new Error("latlngs not passed");an(n)||(console.warn("latlngs are not flat! Only the first ring will be used"),n=n[0]);var bt=ut([0,0]),Vt=J(n),ne=Vt.getNorthWest().distanceTo(Vt.getSouthWest())*Vt.getNorthEast().distanceTo(Vt.getNorthWest());ne<1700&&(bt=xo(n));var Ze=n.length,Oe=[];for(a=0;a<Ze;a++){var ln=ut(n[a]);Oe.push(r.project(ut([ln.lat-bt.lat,ln.lng-bt.lng])))}for(a=0,h=0;a<Ze-1;a++)h+=Oe[a].distanceTo(Oe[a+1])/2;if(h===0)lt=Oe[0];else for(a=0,M=0;a<Ze-1;a++)if(I=Oe[a],G=Oe[a+1],d=I.distanceTo(G),M+=d,M>h){$=(M-h)/d,lt=[G.x-$*(G.x-I.x),G.y-$*(G.y-I.y)];break}var tn=r.unproject(rt(lt));return ut([tn.lat+bt.lat,tn.lng+bt.lng])}var Tu={__proto__:null,simplify:Cl,pointToSegmentDistance:Pl,closestPointOnSegment:yu,clipSegment:Ll,_getEdgeIntersection:ns,_getBitCode:mi,_sqClosestPointOnSegment:Cr,isFlat:an,_flat:Il,polylineCenter:Dl},Mo={project:function(n){return new V(n.lng,n.lat)},unproject:function(n){return new it(n.y,n.x)},bounds:new _t([-180,-90],[180,90])},So={R:6378137,R_MINOR:6356752314245179e-9,bounds:new _t([-2003750834279e-5,-1549657073972e-5],[2003750834279e-5,1876465623138e-5]),project:function(n){var r=Math.PI/180,a=this.R,h=n.lat*r,d=this.R_MINOR/a,M=Math.sqrt(1-d*d),I=M*Math.sin(h),G=Math.tan(Math.PI/4-h/2)/Math.pow((1-I)/(1+I),M/2);return h=-a*Math.log(Math.max(G,1e-10)),new V(n.lng*r*a,h)},unproject:function(n){for(var r=180/Math.PI,a=this.R,h=this.R_MINOR/a,d=Math.sqrt(1-h*h),M=Math.exp(-n.y/a),I=Math.PI/2-2*Math.atan(M),G=0,$=.1,lt;G<15&&Math.abs($)>1e-7;G++)lt=d*Math.sin(I),lt=Math.pow((1-lt)/(1+lt),d/2),$=Math.PI/2-2*Math.atan(M*lt)-I,I+=$;return new it(I*r,n.x*r/a)}},bu={__proto__:null,LonLat:Mo,Mercator:So,SphericalMercator:Kt},wu=o({},Nt,{code:"EPSG:3395",projection:So,transformation:function(){var n=.5/(Math.PI*So.R);return Qt(n,.5,-n,.5)}()}),Ul=o({},Nt,{code:"EPSG:4326",projection:Mo,transformation:Qt(1/180,1,-1/180,.5)}),Au=o({},pt,{projection:Mo,transformation:Qt(1,0,-1,0),scale:function(n){return Math.pow(2,n)},zoom:function(n){return Math.log(n)/Math.LN2},distance:function(n,r){var a=r.lng-n.lng,h=r.lat-n.lat;return Math.sqrt(a*a+h*h)},infinite:!0});pt.Earth=Nt,pt.EPSG3395=wu,pt.EPSG3857=Se,pt.EPSG900913=H,pt.EPSG4326=Ul,pt.Simple=Au;var gn=ct.extend({options:{pane:"overlayPane",attribution:null,bubblingMouseEvents:!0},addTo:function(n){return n.addLayer(this),this},remove:function(){return this.removeFrom(this._map||this._mapToAdd)},removeFrom:function(n){return n&&n.removeLayer(this),this},getPane:function(n){return this._map.getPane(n?this.options[n]||n:this.options.pane)},addInteractiveTarget:function(n){return this._map._targets[f(n)]=this,this},removeInteractiveTarget:function(n){return delete this._map._targets[f(n)],this},getAttribution:function(){return this.options.attribution},_layerAdd:function(n){var r=n.target;if(r.hasLayer(this)){if(this._map=r,this._zoomAnimated=r._zoomAnimated,this.getEvents){var a=this.getEvents();r.on(a,this),this.once("remove",function(){r.off(a,this)},this)}this.onAdd(r),this.fire("add"),r.fire("layeradd",{layer:this})}}});ce.include({addLayer:function(n){if(!n._layerAdd)throw new Error("The provided object is not a Layer.");var r=f(n);return this._layers[r]?this:(this._layers[r]=n,n._mapToAdd=this,n.beforeAdd&&n.beforeAdd(this),this.whenReady(n._layerAdd,n),this)},removeLayer:function(n){var r=f(n);return this._layers[r]?(this._loaded&&n.onRemove(this),delete this._layers[r],this._loaded&&(this.fire("layerremove",{layer:n}),n.fire("remove")),n._map=n._mapToAdd=null,this):this},hasLayer:function(n){return f(n)in this._layers},eachLayer:function(n,r){for(var a in this._layers)n.call(r,this._layers[a]);return this},_addLayers:function(n){n=n?R(n)?n:[n]:[];for(var r=0,a=n.length;r<a;r++)this.addLayer(n[r])},_addZoomLimit:function(n){(!isNaN(n.options.maxZoom)||!isNaN(n.options.minZoom))&&(this._zoomBoundLayers[f(n)]=n,this._updateZoomLevels())},_removeZoomLimit:function(n){var r=f(n);this._zoomBoundLayers[r]&&(delete this._zoomBoundLayers[r],this._updateZoomLevels())},_updateZoomLevels:function(){var n=1/0,r=-1/0,a=this._getZoomSpan();for(var h in this._zoomBoundLayers){var d=this._zoomBoundLayers[h].options;n=d.minZoom===void 0?n:Math.min(n,d.minZoom),r=d.maxZoom===void 0?r:Math.max(r,d.maxZoom)}this._layersMaxZoom=r===-1/0?void 0:r,this._layersMinZoom=n===1/0?void 0:n,a!==this._getZoomSpan()&&this.fire("zoomlevelschange"),this.options.maxZoom===void 0&&this._layersMaxZoom&&this.getZoom()>this._layersMaxZoom&&this.setZoom(this._layersMaxZoom),this.options.minZoom===void 0&&this._layersMinZoom&&this.getZoom()<this._layersMinZoom&&this.setZoom(this._layersMinZoom)}});var Ni=gn.extend({initialize:function(n,r){b(this,r),this._layers={};var a,h;if(n)for(a=0,h=n.length;a<h;a++)this.addLayer(n[a])},addLayer:function(n){var r=this.getLayerId(n);return this._layers[r]=n,this._map&&this._map.addLayer(n),this},removeLayer:function(n){var r=n in this._layers?n:this.getLayerId(n);return this._map&&this._layers[r]&&this._map.removeLayer(this._layers[r]),delete this._layers[r],this},hasLayer:function(n){var r=typeof n=="number"?n:this.getLayerId(n);return r in this._layers},clearLayers:function(){return this.eachLayer(this.removeLayer,this)},invoke:function(n){var r=Array.prototype.slice.call(arguments,1),a,h;for(a in this._layers)h=this._layers[a],h[n]&&h[n].apply(h,r);return this},onAdd:function(n){this.eachLayer(n.addLayer,n)},onRemove:function(n){this.eachLayer(n.removeLayer,n)},eachLayer:function(n,r){for(var a in this._layers)n.call(r,this._layers[a]);return this},getLayer:function(n){return this._layers[n]},getLayers:function(){var n=[];return this.eachLayer(n.push,n),n},setZIndex:function(n){return this.invoke("setZIndex",n)},getLayerId:function(n){return f(n)}}),Cu=function(n,r){return new Ni(n,r)},Nn=Ni.extend({addLayer:function(n){return this.hasLayer(n)?this:(n.addEventParent(this),Ni.prototype.addLayer.call(this,n),this.fire("layeradd",{layer:n}))},removeLayer:function(n){return this.hasLayer(n)?(n in this._layers&&(n=this._layers[n]),n.removeEventParent(this),Ni.prototype.removeLayer.call(this,n),this.fire("layerremove",{layer:n})):this},setStyle:function(n){return this.invoke("setStyle",n)},bringToFront:function(){return this.invoke("bringToFront")},bringToBack:function(){return this.invoke("bringToBack")},getBounds:function(){var n=new Yt;for(var r in this._layers){var a=this._layers[r];n.extend(a.getBounds?a.getBounds():a.getLatLng())}return n}}),Pu=function(n,r){return new Nn(n,r)},Oi=et.extend({options:{popupAnchor:[0,0],tooltipAnchor:[0,0],crossOrigin:!1},initialize:function(n){b(this,n)},createIcon:function(n){return this._createIcon("icon",n)},createShadow:function(n){return this._createIcon("shadow",n)},_createIcon:function(n,r){var a=this._getIconUrl(n);if(!a){if(n==="icon")throw new Error("iconUrl not set in Icon options (see the docs).");return null}var h=this._createImg(a,r&&r.tagName==="IMG"?r:null);return this._setIconStyles(h,n),(this.options.crossOrigin||this.options.crossOrigin==="")&&(h.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),h},_setIconStyles:function(n,r){var a=this.options,h=a[r+"Size"];typeof h=="number"&&(h=[h,h]);var d=rt(h),M=rt(r==="shadow"&&a.shadowAnchor||a.iconAnchor||d&&d.divideBy(2,!0));n.className="leaflet-marker-"+r+" "+(a.className||""),M&&(n.style.marginLeft=-M.x+"px",n.style.marginTop=-M.y+"px"),d&&(n.style.width=d.x+"px",n.style.height=d.y+"px")},_createImg:function(n,r){return r=r||document.createElement("img"),r.src=n,r},_getIconUrl:function(n){return Ut.retina&&this.options[n+"RetinaUrl"]||this.options[n+"Url"]}});function Ru(n){return new Oi(n)}var Pr=Oi.extend({options:{iconUrl:"marker-icon.png",iconRetinaUrl:"marker-icon-2x.png",shadowUrl:"marker-shadow.png",iconSize:[25,41],iconAnchor:[12,41],popupAnchor:[1,-34],tooltipAnchor:[16,-28],shadowSize:[41,41]},_getIconUrl:function(n){return typeof Pr.imagePath!="string"&&(Pr.imagePath=this._detectIconPath()),(this.options.imagePath||Pr.imagePath)+Oi.prototype._getIconUrl.call(this,n)},_stripUrl:function(n){var r=function(a,h,d){var M=h.exec(a);return M&&M[d]};return n=r(n,/^url\((['"])?(.+)\1\)$/,2),n&&r(n,/^(.*)marker-icon\.png$/,1)},_detectIconPath:function(){var n=Pt("div","leaflet-default-icon-path",document.body),r=Ce(n,"background-image")||Ce(n,"backgroundImage");if(document.body.removeChild(n),r=this._stripUrl(r),r)return r;var a=document.querySelector('link[href$="leaflet.css"]');return a?a.href.substring(0,a.href.length-11-1):""}}),Nl=An.extend({initialize:function(n){this._marker=n},addHooks:function(){var n=this._marker._icon;this._draggable||(this._draggable=new Kn(n,n,!0)),this._draggable.on({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).enable(),Ft(n,"leaflet-marker-draggable")},removeHooks:function(){this._draggable.off({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).disable(),this._marker._icon&&ye(this._marker._icon,"leaflet-marker-draggable")},moved:function(){return this._draggable&&this._draggable._moved},_adjustPan:function(n){var r=this._marker,a=r._map,h=this._marker.options.autoPanSpeed,d=this._marker.options.autoPanPadding,M=fi(r._icon),I=a.getPixelBounds(),G=a.getPixelOrigin(),$=zt(I.min._subtract(G).add(d),I.max._subtract(G).subtract(d));if(!$.contains(M)){var lt=rt((Math.max($.max.x,M.x)-$.max.x)/(I.max.x-$.max.x)-(Math.min($.min.x,M.x)-$.min.x)/(I.min.x-$.min.x),(Math.max($.max.y,M.y)-$.max.y)/(I.max.y-$.max.y)-(Math.min($.min.y,M.y)-$.min.y)/(I.min.y-$.min.y)).multiplyBy(h);a.panBy(lt,{animate:!1}),this._draggable._newPos._add(lt),this._draggable._startPos._add(lt),be(r._icon,this._draggable._newPos),this._onDrag(n),this._panRequest=O(this._adjustPan.bind(this,n))}},_onDragStart:function(){this._oldLatLng=this._marker.getLatLng(),this._marker.closePopup&&this._marker.closePopup(),this._marker.fire("movestart").fire("dragstart")},_onPreDrag:function(n){this._marker.options.autoPan&&(K(this._panRequest),this._panRequest=O(this._adjustPan.bind(this,n)))},_onDrag:function(n){var r=this._marker,a=r._shadow,h=fi(r._icon),d=r._map.layerPointToLatLng(h);a&&be(a,h),r._latlng=d,n.latlng=d,n.oldLatLng=this._oldLatLng,r.fire("move",n).fire("drag",n)},_onDragEnd:function(n){K(this._panRequest),delete this._oldLatLng,this._marker.fire("moveend").fire("dragend",n)}}),is=gn.extend({options:{icon:new Pr,interactive:!0,keyboard:!0,title:"",alt:"Marker",zIndexOffset:0,opacity:1,riseOnHover:!1,riseOffset:250,pane:"markerPane",shadowPane:"shadowPane",bubblingMouseEvents:!1,autoPanOnFocus:!0,draggable:!1,autoPan:!1,autoPanPadding:[50,50],autoPanSpeed:10},initialize:function(n,r){b(this,r),this._latlng=ut(n)},onAdd:function(n){this._zoomAnimated=this._zoomAnimated&&n.options.markerZoomAnimation,this._zoomAnimated&&n.on("zoomanim",this._animateZoom,this),this._initIcon(),this.update()},onRemove:function(n){this.dragging&&this.dragging.enabled()&&(this.options.draggable=!0,this.dragging.removeHooks()),delete this.dragging,this._zoomAnimated&&n.off("zoomanim",this._animateZoom,this),this._removeIcon(),this._removeShadow()},getEvents:function(){return{zoom:this.update,viewreset:this.update}},getLatLng:function(){return this._latlng},setLatLng:function(n){var r=this._latlng;return this._latlng=ut(n),this.update(),this.fire("move",{oldLatLng:r,latlng:this._latlng})},setZIndexOffset:function(n){return this.options.zIndexOffset=n,this.update()},getIcon:function(){return this.options.icon},setIcon:function(n){return this.options.icon=n,this._map&&(this._initIcon(),this.update()),this._popup&&this.bindPopup(this._popup,this._popup.options),this},getElement:function(){return this._icon},update:function(){if(this._icon&&this._map){var n=this._map.latLngToLayerPoint(this._latlng).round();this._setPos(n)}return this},_initIcon:function(){var n=this.options,r="leaflet-zoom-"+(this._zoomAnimated?"animated":"hide"),a=n.icon.createIcon(this._icon),h=!1;a!==this._icon&&(this._icon&&this._removeIcon(),h=!0,n.title&&(a.title=n.title),a.tagName==="IMG"&&(a.alt=n.alt||"")),Ft(a,r),n.keyboard&&(a.tabIndex="0",a.setAttribute("role","button")),this._icon=a,n.riseOnHover&&this.on({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&$t(a,"focus",this._panOnFocus,this);var d=n.icon.createShadow(this._shadow),M=!1;d!==this._shadow&&(this._removeShadow(),M=!0),d&&(Ft(d,r),d.alt=""),this._shadow=d,n.opacity<1&&this._updateOpacity(),h&&this.getPane().appendChild(this._icon),this._initInteraction(),d&&M&&this.getPane(n.shadowPane).appendChild(this._shadow)},_removeIcon:function(){this.options.riseOnHover&&this.off({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&Me(this._icon,"focus",this._panOnFocus,this),mt(this._icon),this.removeInteractiveTarget(this._icon),this._icon=null},_removeShadow:function(){this._shadow&&mt(this._shadow),this._shadow=null},_setPos:function(n){this._icon&&be(this._icon,n),this._shadow&&be(this._shadow,n),this._zIndex=n.y+this.options.zIndexOffset,this._resetZIndex()},_updateZIndex:function(n){this._icon&&(this._icon.style.zIndex=this._zIndex+n)},_animateZoom:function(n){var r=this._map._latLngToNewLayerPoint(this._latlng,n.zoom,n.center).round();this._setPos(r)},_initInteraction:function(){if(this.options.interactive&&(Ft(this._icon,"leaflet-interactive"),this.addInteractiveTarget(this._icon),Nl)){var n=this.options.draggable;this.dragging&&(n=this.dragging.enabled(),this.dragging.disable()),this.dragging=new Nl(this),n&&this.dragging.enable()}},setOpacity:function(n){return this.options.opacity=n,this._map&&this._updateOpacity(),this},_updateOpacity:function(){var n=this.options.opacity;this._icon&&Ne(this._icon,n),this._shadow&&Ne(this._shadow,n)},_bringToFront:function(){this._updateZIndex(this.options.riseOffset)},_resetZIndex:function(){this._updateZIndex(0)},_panOnFocus:function(){var n=this._map;if(n){var r=this.options.icon.options,a=r.iconSize?rt(r.iconSize):rt(0,0),h=r.iconAnchor?rt(r.iconAnchor):rt(0,0);n.panInside(this._latlng,{paddingTopLeft:h,paddingBottomRight:a.subtract(h)})}},_getPopupAnchor:function(){return this.options.icon.options.popupAnchor},_getTooltipAnchor:function(){return this.options.icon.options.tooltipAnchor}});function Lu(n,r){return new is(n,r)}var jn=gn.extend({options:{stroke:!0,color:"#3388ff",weight:3,opacity:1,lineCap:"round",lineJoin:"round",dashArray:null,dashOffset:null,fill:!1,fillColor:null,fillOpacity:.2,fillRule:"evenodd",interactive:!0,bubblingMouseEvents:!0},beforeAdd:function(n){this._renderer=n.getRenderer(this)},onAdd:function(){this._renderer._initPath(this),this._reset(),this._renderer._addPath(this)},onRemove:function(){this._renderer._removePath(this)},redraw:function(){return this._map&&this._renderer._updatePath(this),this},setStyle:function(n){return b(this,n),this._renderer&&(this._renderer._updateStyle(this),this.options.stroke&&n&&Object.prototype.hasOwnProperty.call(n,"weight")&&this._updateBounds()),this},bringToFront:function(){return this._renderer&&this._renderer._bringToFront(this),this},bringToBack:function(){return this._renderer&&this._renderer._bringToBack(this),this},getElement:function(){return this._path},_reset:function(){this._project(),this._update()},_clickTolerance:function(){return(this.options.stroke?this.options.weight/2:0)+(this._renderer.options.tolerance||0)}}),rs=jn.extend({options:{fill:!0,radius:10},initialize:function(n,r){b(this,r),this._latlng=ut(n),this._radius=this.options.radius},setLatLng:function(n){var r=this._latlng;return this._latlng=ut(n),this.redraw(),this.fire("move",{oldLatLng:r,latlng:this._latlng})},getLatLng:function(){return this._latlng},setRadius:function(n){return this.options.radius=this._radius=n,this.redraw()},getRadius:function(){return this._radius},setStyle:function(n){var r=n&&n.radius||this._radius;return jn.prototype.setStyle.call(this,n),this.setRadius(r),this},_project:function(){this._point=this._map.latLngToLayerPoint(this._latlng),this._updateBounds()},_updateBounds:function(){var n=this._radius,r=this._radiusY||n,a=this._clickTolerance(),h=[n+a,r+a];this._pxBounds=new _t(this._point.subtract(h),this._point.add(h))},_update:function(){this._map&&this._updatePath()},_updatePath:function(){this._renderer._updateCircle(this)},_empty:function(){return this._radius&&!this._renderer._bounds.intersects(this._pxBounds)},_containsPoint:function(n){return n.distanceTo(this._point)<=this._radius+this._clickTolerance()}});function Iu(n,r){return new rs(n,r)}var Eo=rs.extend({initialize:function(n,r,a){if(typeof r=="number"&&(r=o({},a,{radius:r})),b(this,r),this._latlng=ut(n),isNaN(this.options.radius))throw new Error("Circle radius cannot be NaN");this._mRadius=this.options.radius},setRadius:function(n){return this._mRadius=n,this.redraw()},getRadius:function(){return this._mRadius},getBounds:function(){var n=[this._radius,this._radiusY||this._radius];return new Yt(this._map.layerPointToLatLng(this._point.subtract(n)),this._map.layerPointToLatLng(this._point.add(n)))},setStyle:jn.prototype.setStyle,_project:function(){var n=this._latlng.lng,r=this._latlng.lat,a=this._map,h=a.options.crs;if(h.distance===Nt.distance){var d=Math.PI/180,M=this._mRadius/Nt.R/d,I=a.project([r+M,n]),G=a.project([r-M,n]),$=I.add(G).divideBy(2),lt=a.unproject($).lat,bt=Math.acos((Math.cos(M*d)-Math.sin(r*d)*Math.sin(lt*d))/(Math.cos(r*d)*Math.cos(lt*d)))/d;(isNaN(bt)||bt===0)&&(bt=M/Math.cos(Math.PI/180*r)),this._point=$.subtract(a.getPixelOrigin()),this._radius=isNaN(bt)?0:$.x-a.project([lt,n-bt]).x,this._radiusY=$.y-I.y}else{var Vt=h.unproject(h.project(this._latlng).subtract([this._mRadius,0]));this._point=a.latLngToLayerPoint(this._latlng),this._radius=this._point.x-a.latLngToLayerPoint(Vt).x}this._updateBounds()}});function Du(n,r,a){return new Eo(n,r,a)}var On=jn.extend({options:{smoothFactor:1,noClip:!1},initialize:function(n,r){b(this,r),this._setLatLngs(n)},getLatLngs:function(){return this._latlngs},setLatLngs:function(n){return this._setLatLngs(n),this.redraw()},isEmpty:function(){return!this._latlngs.length},closestLayerPoint:function(n){for(var r=1/0,a=null,h=Cr,d,M,I=0,G=this._parts.length;I<G;I++)for(var $=this._parts[I],lt=1,bt=$.length;lt<bt;lt++){d=$[lt-1],M=$[lt];var Vt=h(n,d,M,!0);Vt<r&&(r=Vt,a=h(n,d,M))}return a&&(a.distance=Math.sqrt(r)),a},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return Dl(this._defaultShape(),this._map.options.crs)},getBounds:function(){return this._bounds},addLatLng:function(n,r){return r=r||this._defaultShape(),n=ut(n),r.push(n),this._bounds.extend(n),this.redraw()},_setLatLngs:function(n){this._bounds=new Yt,this._latlngs=this._convertLatLngs(n)},_defaultShape:function(){return an(this._latlngs)?this._latlngs:this._latlngs[0]},_convertLatLngs:function(n){for(var r=[],a=an(n),h=0,d=n.length;h<d;h++)a?(r[h]=ut(n[h]),this._bounds.extend(r[h])):r[h]=this._convertLatLngs(n[h]);return r},_project:function(){var n=new _t;this._rings=[],this._projectLatlngs(this._latlngs,this._rings,n),this._bounds.isValid()&&n.isValid()&&(this._rawPxBounds=n,this._updateBounds())},_updateBounds:function(){var n=this._clickTolerance(),r=new V(n,n);this._rawPxBounds&&(this._pxBounds=new _t([this._rawPxBounds.min.subtract(r),this._rawPxBounds.max.add(r)]))},_projectLatlngs:function(n,r,a){var h=n[0]instanceof it,d=n.length,M,I;if(h){for(I=[],M=0;M<d;M++)I[M]=this._map.latLngToLayerPoint(n[M]),a.extend(I[M]);r.push(I)}else for(M=0;M<d;M++)this._projectLatlngs(n[M],r,a)},_clipPoints:function(){var n=this._renderer._bounds;if(this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(n))){if(this.options.noClip){this._parts=this._rings;return}var r=this._parts,a,h,d,M,I,G,$;for(a=0,d=0,M=this._rings.length;a<M;a++)for($=this._rings[a],h=0,I=$.length;h<I-1;h++)G=Ll($[h],$[h+1],n,h,!0),G&&(r[d]=r[d]||[],r[d].push(G[0]),(G[1]!==$[h+1]||h===I-2)&&(r[d].push(G[1]),d++))}},_simplifyPoints:function(){for(var n=this._parts,r=this.options.smoothFactor,a=0,h=n.length;a<h;a++)n[a]=Cl(n[a],r)},_update:function(){this._map&&(this._clipPoints(),this._simplifyPoints(),this._updatePath())},_updatePath:function(){this._renderer._updatePoly(this)},_containsPoint:function(n,r){var a,h,d,M,I,G,$=this._clickTolerance();if(!this._pxBounds||!this._pxBounds.contains(n))return!1;for(a=0,M=this._parts.length;a<M;a++)for(G=this._parts[a],h=0,I=G.length,d=I-1;h<I;d=h++)if(!(!r&&h===0)&&Pl(n,G[d],G[h])<=$)return!0;return!1}});function Uu(n,r){return new On(n,r)}On._flat=Il;var Fi=On.extend({options:{fill:!0},isEmpty:function(){return!this._latlngs.length||!this._latlngs[0].length},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return Al(this._defaultShape(),this._map.options.crs)},_convertLatLngs:function(n){var r=On.prototype._convertLatLngs.call(this,n),a=r.length;return a>=2&&r[0]instanceof it&&r[0].equals(r[a-1])&&r.pop(),r},_setLatLngs:function(n){On.prototype._setLatLngs.call(this,n),an(this._latlngs)&&(this._latlngs=[this._latlngs])},_defaultShape:function(){return an(this._latlngs[0])?this._latlngs[0]:this._latlngs[0][0]},_clipPoints:function(){var n=this._renderer._bounds,r=this.options.weight,a=new V(r,r);if(n=new _t(n.min.subtract(a),n.max.add(a)),this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(n))){if(this.options.noClip){this._parts=this._rings;return}for(var h=0,d=this._rings.length,M;h<d;h++)M=wl(this._rings[h],n,!0),M.length&&this._parts.push(M)}},_updatePath:function(){this._renderer._updatePoly(this,!0)},_containsPoint:function(n){var r=!1,a,h,d,M,I,G,$,lt;if(!this._pxBounds||!this._pxBounds.contains(n))return!1;for(M=0,$=this._parts.length;M<$;M++)for(a=this._parts[M],I=0,lt=a.length,G=lt-1;I<lt;G=I++)h=a[I],d=a[G],h.y>n.y!=d.y>n.y&&n.x<(d.x-h.x)*(n.y-h.y)/(d.y-h.y)+h.x&&(r=!r);return r||On.prototype._containsPoint.call(this,n,!0)}});function Nu(n,r){return new Fi(n,r)}var Fn=Nn.extend({initialize:function(n,r){b(this,r),this._layers={},n&&this.addData(n)},addData:function(n){var r=R(n)?n:n.features,a,h,d;if(r){for(a=0,h=r.length;a<h;a++)d=r[a],(d.geometries||d.geometry||d.features||d.coordinates)&&this.addData(d);return this}var M=this.options;if(M.filter&&!M.filter(n))return this;var I=ss(n,M);return I?(I.feature=ls(n),I.defaultOptions=I.options,this.resetStyle(I),M.onEachFeature&&M.onEachFeature(n,I),this.addLayer(I)):this},resetStyle:function(n){return n===void 0?this.eachLayer(this.resetStyle,this):(n.options=o({},n.defaultOptions),this._setLayerStyle(n,this.options.style),this)},setStyle:function(n){return this.eachLayer(function(r){this._setLayerStyle(r,n)},this)},_setLayerStyle:function(n,r){n.setStyle&&(typeof r=="function"&&(r=r(n.feature)),n.setStyle(r))}});function ss(n,r){var a=n.type==="Feature"?n.geometry:n,h=a?a.coordinates:null,d=[],M=r&&r.pointToLayer,I=r&&r.coordsToLatLng||To,G,$,lt,bt;if(!h&&!a)return null;switch(a.type){case"Point":return G=I(h),Ol(M,n,G,r);case"MultiPoint":for(lt=0,bt=h.length;lt<bt;lt++)G=I(h[lt]),d.push(Ol(M,n,G,r));return new Nn(d);case"LineString":case"MultiLineString":return $=os(h,a.type==="LineString"?0:1,I),new On($,r);case"Polygon":case"MultiPolygon":return $=os(h,a.type==="Polygon"?1:2,I),new Fi($,r);case"GeometryCollection":for(lt=0,bt=a.geometries.length;lt<bt;lt++){var Vt=ss({geometry:a.geometries[lt],type:"Feature",properties:n.properties},r);Vt&&d.push(Vt)}return new Nn(d);case"FeatureCollection":for(lt=0,bt=a.features.length;lt<bt;lt++){var ne=ss(a.features[lt],r);ne&&d.push(ne)}return new Nn(d);default:throw new Error("Invalid GeoJSON object.")}}function Ol(n,r,a,h){return n?n(r,a):new is(a,h&&h.markersInheritOptions&&h)}function To(n){return new it(n[1],n[0],n[2])}function os(n,r,a){for(var h=[],d=0,M=n.length,I;d<M;d++)I=r?os(n[d],r-1,a):(a||To)(n[d]),h.push(I);return h}function bo(n,r){return n=ut(n),n.alt!==void 0?[v(n.lng,r),v(n.lat,r),v(n.alt,r)]:[v(n.lng,r),v(n.lat,r)]}function as(n,r,a,h){for(var d=[],M=0,I=n.length;M<I;M++)d.push(r?as(n[M],an(n[M])?0:r-1,a,h):bo(n[M],h));return!r&&a&&d.length>0&&d.push(d[0].slice()),d}function Bi(n,r){return n.feature?o({},n.feature,{geometry:r}):ls(r)}function ls(n){return n.type==="Feature"||n.type==="FeatureCollection"?n:{type:"Feature",properties:{},geometry:n}}var wo={toGeoJSON:function(n){return Bi(this,{type:"Point",coordinates:bo(this.getLatLng(),n)})}};is.include(wo),Eo.include(wo),rs.include(wo),On.include({toGeoJSON:function(n){var r=!an(this._latlngs),a=as(this._latlngs,r?1:0,!1,n);return Bi(this,{type:(r?"Multi":"")+"LineString",coordinates:a})}}),Fi.include({toGeoJSON:function(n){var r=!an(this._latlngs),a=r&&!an(this._latlngs[0]),h=as(this._latlngs,a?2:r?1:0,!0,n);return r||(h=[h]),Bi(this,{type:(a?"Multi":"")+"Polygon",coordinates:h})}}),Ni.include({toMultiPoint:function(n){var r=[];return this.eachLayer(function(a){r.push(a.toGeoJSON(n).geometry.coordinates)}),Bi(this,{type:"MultiPoint",coordinates:r})},toGeoJSON:function(n){var r=this.feature&&this.feature.geometry&&this.feature.geometry.type;if(r==="MultiPoint")return this.toMultiPoint(n);var a=r==="GeometryCollection",h=[];return this.eachLayer(function(d){if(d.toGeoJSON){var M=d.toGeoJSON(n);if(a)h.push(M.geometry);else{var I=ls(M);I.type==="FeatureCollection"?h.push.apply(h,I.features):h.push(I)}}}),a?Bi(this,{geometries:h,type:"GeometryCollection"}):{type:"FeatureCollection",features:h}}});function Fl(n,r){return new Fn(n,r)}var Ou=Fl,cs=gn.extend({options:{opacity:1,alt:"",interactive:!1,crossOrigin:!1,errorOverlayUrl:"",zIndex:1,className:""},initialize:function(n,r,a){this._url=n,this._bounds=J(r),b(this,a)},onAdd:function(){this._image||(this._initImage(),this.options.opacity<1&&this._updateOpacity()),this.options.interactive&&(Ft(this._image,"leaflet-interactive"),this.addInteractiveTarget(this._image)),this.getPane().appendChild(this._image),this._reset()},onRemove:function(){mt(this._image),this.options.interactive&&this.removeInteractiveTarget(this._image)},setOpacity:function(n){return this.options.opacity=n,this._image&&this._updateOpacity(),this},setStyle:function(n){return n.opacity&&this.setOpacity(n.opacity),this},bringToFront:function(){return this._map&&se(this._image),this},bringToBack:function(){return this._map&&Ue(this._image),this},setUrl:function(n){return this._url=n,this._image&&(this._image.src=n),this},setBounds:function(n){return this._bounds=J(n),this._map&&this._reset(),this},getEvents:function(){var n={zoom:this._reset,viewreset:this._reset};return this._zoomAnimated&&(n.zoomanim=this._animateZoom),n},setZIndex:function(n){return this.options.zIndex=n,this._updateZIndex(),this},getBounds:function(){return this._bounds},getElement:function(){return this._image},_initImage:function(){var n=this._url.tagName==="IMG",r=this._image=n?this._url:Pt("img");if(Ft(r,"leaflet-image-layer"),this._zoomAnimated&&Ft(r,"leaflet-zoom-animated"),this.options.className&&Ft(r,this.options.className),r.onselectstart=g,r.onmousemove=g,r.onload=c(this.fire,this,"load"),r.onerror=c(this._overlayOnError,this,"error"),(this.options.crossOrigin||this.options.crossOrigin==="")&&(r.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),this.options.zIndex&&this._updateZIndex(),n){this._url=r.src;return}r.src=this._url,r.alt=this.options.alt},_animateZoom:function(n){var r=this._map.getZoomScale(n.zoom),a=this._map._latLngBoundsToNewLayerBounds(this._bounds,n.zoom,n.center).min;ke(this._image,a,r)},_reset:function(){var n=this._image,r=new _t(this._map.latLngToLayerPoint(this._bounds.getNorthWest()),this._map.latLngToLayerPoint(this._bounds.getSouthEast())),a=r.getSize();be(n,r.min),n.style.width=a.x+"px",n.style.height=a.y+"px"},_updateOpacity:function(){Ne(this._image,this.options.opacity)},_updateZIndex:function(){this._image&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._image.style.zIndex=this.options.zIndex)},_overlayOnError:function(){this.fire("error");var n=this.options.errorOverlayUrl;n&&this._url!==n&&(this._url=n,this._image.src=n)},getCenter:function(){return this._bounds.getCenter()}}),Fu=function(n,r,a){return new cs(n,r,a)},Bl=cs.extend({options:{autoplay:!0,loop:!0,keepAspectRatio:!0,muted:!1,playsInline:!0},_initImage:function(){var n=this._url.tagName==="VIDEO",r=this._image=n?this._url:Pt("video");if(Ft(r,"leaflet-image-layer"),this._zoomAnimated&&Ft(r,"leaflet-zoom-animated"),this.options.className&&Ft(r,this.options.className),r.onselectstart=g,r.onmousemove=g,r.onloadeddata=c(this.fire,this,"load"),n){for(var a=r.getElementsByTagName("source"),h=[],d=0;d<a.length;d++)h.push(a[d].src);this._url=a.length>0?h:[r.src];return}R(this._url)||(this._url=[this._url]),!this.options.keepAspectRatio&&Object.prototype.hasOwnProperty.call(r.style,"objectFit")&&(r.style.objectFit="fill"),r.autoplay=!!this.options.autoplay,r.loop=!!this.options.loop,r.muted=!!this.options.muted,r.playsInline=!!this.options.playsInline;for(var M=0;M<this._url.length;M++){var I=Pt("source");I.src=this._url[M],r.appendChild(I)}}});function Bu(n,r,a){return new Bl(n,r,a)}var zl=cs.extend({_initImage:function(){var n=this._image=this._url;Ft(n,"leaflet-image-layer"),this._zoomAnimated&&Ft(n,"leaflet-zoom-animated"),this.options.className&&Ft(n,this.options.className),n.onselectstart=g,n.onmousemove=g}});function zu(n,r,a){return new zl(n,r,a)}var Cn=gn.extend({options:{interactive:!1,offset:[0,0],className:"",pane:void 0,content:""},initialize:function(n,r){n&&(n instanceof it||R(n))?(this._latlng=ut(n),b(this,r)):(b(this,n),this._source=r),this.options.content&&(this._content=this.options.content)},openOn:function(n){return n=arguments.length?n:this._source._map,n.hasLayer(this)||n.addLayer(this),this},close:function(){return this._map&&this._map.removeLayer(this),this},toggle:function(n){return this._map?this.close():(arguments.length?this._source=n:n=this._source,this._prepareOpen(),this.openOn(n._map)),this},onAdd:function(n){this._zoomAnimated=n._zoomAnimated,this._container||this._initLayout(),n._fadeAnimated&&Ne(this._container,0),clearTimeout(this._removeTimeout),this.getPane().appendChild(this._container),this.update(),n._fadeAnimated&&Ne(this._container,1),this.bringToFront(),this.options.interactive&&(Ft(this._container,"leaflet-interactive"),this.addInteractiveTarget(this._container))},onRemove:function(n){n._fadeAnimated?(Ne(this._container,0),this._removeTimeout=setTimeout(c(mt,void 0,this._container),200)):mt(this._container),this.options.interactive&&(ye(this._container,"leaflet-interactive"),this.removeInteractiveTarget(this._container))},getLatLng:function(){return this._latlng},setLatLng:function(n){return this._latlng=ut(n),this._map&&(this._updatePosition(),this._adjustPan()),this},getContent:function(){return this._content},setContent:function(n){return this._content=n,this.update(),this},getElement:function(){return this._container},update:function(){this._map&&(this._container.style.visibility="hidden",this._updateContent(),this._updateLayout(),this._updatePosition(),this._container.style.visibility="",this._adjustPan())},getEvents:function(){var n={zoom:this._updatePosition,viewreset:this._updatePosition};return this._zoomAnimated&&(n.zoomanim=this._animateZoom),n},isOpen:function(){return!!this._map&&this._map.hasLayer(this)},bringToFront:function(){return this._map&&se(this._container),this},bringToBack:function(){return this._map&&Ue(this._container),this},_prepareOpen:function(n){var r=this._source;if(!r._map)return!1;if(r instanceof Nn){r=null;var a=this._source._layers;for(var h in a)if(a[h]._map){r=a[h];break}if(!r)return!1;this._source=r}if(!n)if(r.getCenter)n=r.getCenter();else if(r.getLatLng)n=r.getLatLng();else if(r.getBounds)n=r.getBounds().getCenter();else throw new Error("Unable to get source layer LatLng.");return this.setLatLng(n),this._map&&this.update(),!0},_updateContent:function(){if(this._content){var n=this._contentNode,r=typeof this._content=="function"?this._content(this._source||this):this._content;if(typeof r=="string")n.innerHTML=r;else{for(;n.hasChildNodes();)n.removeChild(n.firstChild);n.appendChild(r)}this.fire("contentupdate")}},_updatePosition:function(){if(this._map){var n=this._map.latLngToLayerPoint(this._latlng),r=rt(this.options.offset),a=this._getAnchor();this._zoomAnimated?be(this._container,n.add(a)):r=r.add(n).add(a);var h=this._containerBottom=-r.y,d=this._containerLeft=-Math.round(this._containerWidth/2)+r.x;this._container.style.bottom=h+"px",this._container.style.left=d+"px"}},_getAnchor:function(){return[0,0]}});ce.include({_initOverlay:function(n,r,a,h){var d=r;return d instanceof n||(d=new n(h).setContent(r)),a&&d.setLatLng(a),d}}),gn.include({_initOverlay:function(n,r,a,h){var d=a;return d instanceof n?(b(d,h),d._source=this):(d=r&&!h?r:new n(h,this),d.setContent(a)),d}});var hs=Cn.extend({options:{pane:"popupPane",offset:[0,7],maxWidth:300,minWidth:50,maxHeight:null,autoPan:!0,autoPanPaddingTopLeft:null,autoPanPaddingBottomRight:null,autoPanPadding:[5,5],keepInView:!1,closeButton:!0,autoClose:!0,closeOnEscapeKey:!0,className:""},openOn:function(n){return n=arguments.length?n:this._source._map,!n.hasLayer(this)&&n._popup&&n._popup.options.autoClose&&n.removeLayer(n._popup),n._popup=this,Cn.prototype.openOn.call(this,n)},onAdd:function(n){Cn.prototype.onAdd.call(this,n),n.fire("popupopen",{popup:this}),this._source&&(this._source.fire("popupopen",{popup:this},!0),this._source instanceof jn||this._source.on("preclick",di))},onRemove:function(n){Cn.prototype.onRemove.call(this,n),n.fire("popupclose",{popup:this}),this._source&&(this._source.fire("popupclose",{popup:this},!0),this._source instanceof jn||this._source.off("preclick",di))},getEvents:function(){var n=Cn.prototype.getEvents.call(this);return(this.options.closeOnClick!==void 0?this.options.closeOnClick:this._map.options.closePopupOnClick)&&(n.preclick=this.close),this.options.keepInView&&(n.moveend=this._adjustPan),n},_initLayout:function(){var n="leaflet-popup",r=this._container=Pt("div",n+" "+(this.options.className||"")+" leaflet-zoom-animated"),a=this._wrapper=Pt("div",n+"-content-wrapper",r);if(this._contentNode=Pt("div",n+"-content",a),wr(r),mo(this._contentNode),$t(r,"contextmenu",di),this._tipContainer=Pt("div",n+"-tip-container",r),this._tip=Pt("div",n+"-tip",this._tipContainer),this.options.closeButton){var h=this._closeButton=Pt("a",n+"-close-button",r);h.setAttribute("role","button"),h.setAttribute("aria-label","Close popup"),h.href="#close",h.innerHTML='<span aria-hidden="true">&#215;</span>',$t(h,"click",function(d){ze(d),this.close()},this)}},_updateLayout:function(){var n=this._contentNode,r=n.style;r.width="",r.whiteSpace="nowrap";var a=n.offsetWidth;a=Math.min(a,this.options.maxWidth),a=Math.max(a,this.options.minWidth),r.width=a+1+"px",r.whiteSpace="",r.height="";var h=n.offsetHeight,d=this.options.maxHeight,M="leaflet-popup-scrolled";d&&h>d?(r.height=d+"px",Ft(n,M)):ye(n,M),this._containerWidth=this._container.offsetWidth},_animateZoom:function(n){var r=this._map._latLngToNewLayerPoint(this._latlng,n.zoom,n.center),a=this._getAnchor();be(this._container,r.add(a))},_adjustPan:function(){if(this.options.autoPan){if(this._map._panAnim&&this._map._panAnim.stop(),this._autopanning){this._autopanning=!1;return}var n=this._map,r=parseInt(Ce(this._container,"marginBottom"),10)||0,a=this._container.offsetHeight+r,h=this._containerWidth,d=new V(this._containerLeft,-a-this._containerBottom);d._add(fi(this._container));var M=n.layerPointToContainerPoint(d),I=rt(this.options.autoPanPadding),G=rt(this.options.autoPanPaddingTopLeft||I),$=rt(this.options.autoPanPaddingBottomRight||I),lt=n.getSize(),bt=0,Vt=0;M.x+h+$.x>lt.x&&(bt=M.x+h-lt.x+$.x),M.x-bt-G.x<0&&(bt=M.x-G.x),M.y+a+$.y>lt.y&&(Vt=M.y+a-lt.y+$.y),M.y-Vt-G.y<0&&(Vt=M.y-G.y),(bt||Vt)&&(this.options.keepInView&&(this._autopanning=!0),n.fire("autopanstart").panBy([bt,Vt]))}},_getAnchor:function(){return rt(this._source&&this._source._getPopupAnchor?this._source._getPopupAnchor():[0,0])}}),ku=function(n,r){return new hs(n,r)};ce.mergeOptions({closePopupOnClick:!0}),ce.include({openPopup:function(n,r,a){return this._initOverlay(hs,n,r,a).openOn(this),this},closePopup:function(n){return n=arguments.length?n:this._popup,n&&n.close(),this}}),gn.include({bindPopup:function(n,r){return this._popup=this._initOverlay(hs,this._popup,n,r),this._popupHandlersAdded||(this.on({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!0),this},unbindPopup:function(){return this._popup&&(this.off({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!1,this._popup=null),this},openPopup:function(n){return this._popup&&(this instanceof Nn||(this._popup._source=this),this._popup._prepareOpen(n||this._latlng)&&this._popup.openOn(this._map)),this},closePopup:function(){return this._popup&&this._popup.close(),this},togglePopup:function(){return this._popup&&this._popup.toggle(this),this},isPopupOpen:function(){return this._popup?this._popup.isOpen():!1},setPopupContent:function(n){return this._popup&&this._popup.setContent(n),this},getPopup:function(){return this._popup},_openPopup:function(n){if(!(!this._popup||!this._map)){pi(n);var r=n.layer||n.target;if(this._popup._source===r&&!(r instanceof jn)){this._map.hasLayer(this._popup)?this.closePopup():this.openPopup(n.latlng);return}this._popup._source=r,this.openPopup(n.latlng)}},_movePopup:function(n){this._popup.setLatLng(n.latlng)},_onKeyPress:function(n){n.originalEvent.keyCode===13&&this._openPopup(n)}});var us=Cn.extend({options:{pane:"tooltipPane",offset:[0,0],direction:"auto",permanent:!1,sticky:!1,opacity:.9},onAdd:function(n){Cn.prototype.onAdd.call(this,n),this.setOpacity(this.options.opacity),n.fire("tooltipopen",{tooltip:this}),this._source&&(this.addEventParent(this._source),this._source.fire("tooltipopen",{tooltip:this},!0))},onRemove:function(n){Cn.prototype.onRemove.call(this,n),n.fire("tooltipclose",{tooltip:this}),this._source&&(this.removeEventParent(this._source),this._source.fire("tooltipclose",{tooltip:this},!0))},getEvents:function(){var n=Cn.prototype.getEvents.call(this);return this.options.permanent||(n.preclick=this.close),n},_initLayout:function(){var n="leaflet-tooltip",r=n+" "+(this.options.className||"")+" leaflet-zoom-"+(this._zoomAnimated?"animated":"hide");this._contentNode=this._container=Pt("div",r),this._container.setAttribute("role","tooltip"),this._container.setAttribute("id","leaflet-tooltip-"+f(this))},_updateLayout:function(){},_adjustPan:function(){},_setPosition:function(n){var r,a,h=this._map,d=this._container,M=h.latLngToContainerPoint(h.getCenter()),I=h.layerPointToContainerPoint(n),G=this.options.direction,$=d.offsetWidth,lt=d.offsetHeight,bt=rt(this.options.offset),Vt=this._getAnchor();G==="top"?(r=$/2,a=lt):G==="bottom"?(r=$/2,a=0):G==="center"?(r=$/2,a=lt/2):G==="right"?(r=0,a=lt/2):G==="left"?(r=$,a=lt/2):I.x<M.x?(G="right",r=0,a=lt/2):(G="left",r=$+(bt.x+Vt.x)*2,a=lt/2),n=n.subtract(rt(r,a,!0)).add(bt).add(Vt),ye(d,"leaflet-tooltip-right"),ye(d,"leaflet-tooltip-left"),ye(d,"leaflet-tooltip-top"),ye(d,"leaflet-tooltip-bottom"),Ft(d,"leaflet-tooltip-"+G),be(d,n)},_updatePosition:function(){var n=this._map.latLngToLayerPoint(this._latlng);this._setPosition(n)},setOpacity:function(n){this.options.opacity=n,this._container&&Ne(this._container,n)},_animateZoom:function(n){var r=this._map._latLngToNewLayerPoint(this._latlng,n.zoom,n.center);this._setPosition(r)},_getAnchor:function(){return rt(this._source&&this._source._getTooltipAnchor&&!this.options.sticky?this._source._getTooltipAnchor():[0,0])}}),Hu=function(n,r){return new us(n,r)};ce.include({openTooltip:function(n,r,a){return this._initOverlay(us,n,r,a).openOn(this),this},closeTooltip:function(n){return n.close(),this}}),gn.include({bindTooltip:function(n,r){return this._tooltip&&this.isTooltipOpen()&&this.unbindTooltip(),this._tooltip=this._initOverlay(us,this._tooltip,n,r),this._initTooltipInteractions(),this._tooltip.options.permanent&&this._map&&this._map.hasLayer(this)&&this.openTooltip(),this},unbindTooltip:function(){return this._tooltip&&(this._initTooltipInteractions(!0),this.closeTooltip(),this._tooltip=null),this},_initTooltipInteractions:function(n){if(!(!n&&this._tooltipHandlersAdded)){var r=n?"off":"on",a={remove:this.closeTooltip,move:this._moveTooltip};this._tooltip.options.permanent?a.add=this._openTooltip:(a.mouseover=this._openTooltip,a.mouseout=this.closeTooltip,a.click=this._openTooltip,this._map?this._addFocusListeners():a.add=this._addFocusListeners),this._tooltip.options.sticky&&(a.mousemove=this._moveTooltip),this[r](a),this._tooltipHandlersAdded=!n}},openTooltip:function(n){return this._tooltip&&(this instanceof Nn||(this._tooltip._source=this),this._tooltip._prepareOpen(n)&&(this._tooltip.openOn(this._map),this.getElement?this._setAriaDescribedByOnLayer(this):this.eachLayer&&this.eachLayer(this._setAriaDescribedByOnLayer,this))),this},closeTooltip:function(){if(this._tooltip)return this._tooltip.close()},toggleTooltip:function(){return this._tooltip&&this._tooltip.toggle(this),this},isTooltipOpen:function(){return this._tooltip.isOpen()},setTooltipContent:function(n){return this._tooltip&&this._tooltip.setContent(n),this},getTooltip:function(){return this._tooltip},_addFocusListeners:function(){this.getElement?this._addFocusListenersOnLayer(this):this.eachLayer&&this.eachLayer(this._addFocusListenersOnLayer,this)},_addFocusListenersOnLayer:function(n){var r=typeof n.getElement=="function"&&n.getElement();r&&($t(r,"focus",function(){this._tooltip._source=n,this.openTooltip()},this),$t(r,"blur",this.closeTooltip,this))},_setAriaDescribedByOnLayer:function(n){var r=typeof n.getElement=="function"&&n.getElement();r&&r.setAttribute("aria-describedby",this._tooltip._container.id)},_openTooltip:function(n){if(!(!this._tooltip||!this._map)){if(this._map.dragging&&this._map.dragging.moving()&&!this._openOnceFlag){this._openOnceFlag=!0;var r=this;this._map.once("moveend",function(){r._openOnceFlag=!1,r._openTooltip(n)});return}this._tooltip._source=n.layer||n.target,this.openTooltip(this._tooltip.options.sticky?n.latlng:void 0)}},_moveTooltip:function(n){var r=n.latlng,a,h;this._tooltip.options.sticky&&n.originalEvent&&(a=this._map.mouseEventToContainerPoint(n.originalEvent),h=this._map.containerPointToLayerPoint(a),r=this._map.layerPointToLatLng(h)),this._tooltip.setLatLng(r)}});var kl=Oi.extend({options:{iconSize:[12,12],html:!1,bgPos:null,className:"leaflet-div-icon"},createIcon:function(n){var r=n&&n.tagName==="DIV"?n:document.createElement("div"),a=this.options;if(a.html instanceof Element?(Je(r),r.appendChild(a.html)):r.innerHTML=a.html!==!1?a.html:"",a.bgPos){var h=rt(a.bgPos);r.style.backgroundPosition=-h.x+"px "+-h.y+"px"}return this._setIconStyles(r,"icon"),r},createShadow:function(){return null}});function Vu(n){return new kl(n)}Oi.Default=Pr;var Rr=gn.extend({options:{tileSize:256,opacity:1,updateWhenIdle:Ut.mobile,updateWhenZooming:!0,updateInterval:200,zIndex:1,bounds:null,minZoom:0,maxZoom:void 0,maxNativeZoom:void 0,minNativeZoom:void 0,noWrap:!1,pane:"tilePane",className:"",keepBuffer:2},initialize:function(n){b(this,n)},onAdd:function(){this._initContainer(),this._levels={},this._tiles={},this._resetView()},beforeAdd:function(n){n._addZoomLimit(this)},onRemove:function(n){this._removeAllTiles(),mt(this._container),n._removeZoomLimit(this),this._container=null,this._tileZoom=void 0},bringToFront:function(){return this._map&&(se(this._container),this._setAutoZIndex(Math.max)),this},bringToBack:function(){return this._map&&(Ue(this._container),this._setAutoZIndex(Math.min)),this},getContainer:function(){return this._container},setOpacity:function(n){return this.options.opacity=n,this._updateOpacity(),this},setZIndex:function(n){return this.options.zIndex=n,this._updateZIndex(),this},isLoading:function(){return this._loading},redraw:function(){if(this._map){this._removeAllTiles();var n=this._clampZoom(this._map.getZoom());n!==this._tileZoom&&(this._tileZoom=n,this._updateLevels()),this._update()}return this},getEvents:function(){var n={viewprereset:this._invalidateAll,viewreset:this._resetView,zoom:this._resetView,moveend:this._onMoveEnd};return this.options.updateWhenIdle||(this._onMove||(this._onMove=p(this._onMoveEnd,this.options.updateInterval,this)),n.move=this._onMove),this._zoomAnimated&&(n.zoomanim=this._animateZoom),n},createTile:function(){return document.createElement("div")},getTileSize:function(){var n=this.options.tileSize;return n instanceof V?n:new V(n,n)},_updateZIndex:function(){this._container&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._container.style.zIndex=this.options.zIndex)},_setAutoZIndex:function(n){for(var r=this.getPane().children,a=-n(-1/0,1/0),h=0,d=r.length,M;h<d;h++)M=r[h].style.zIndex,r[h]!==this._container&&M&&(a=n(a,+M));isFinite(a)&&(this.options.zIndex=a+n(-1,1),this._updateZIndex())},_updateOpacity:function(){if(this._map&&!Ut.ielt9){Ne(this._container,this.options.opacity);var n=+new Date,r=!1,a=!1;for(var h in this._tiles){var d=this._tiles[h];if(!(!d.current||!d.loaded)){var M=Math.min(1,(n-d.loaded)/200);Ne(d.el,M),M<1?r=!0:(d.active?a=!0:this._onOpaqueTile(d),d.active=!0)}}a&&!this._noPrune&&this._pruneTiles(),r&&(K(this._fadeFrame),this._fadeFrame=O(this._updateOpacity,this))}},_onOpaqueTile:g,_initContainer:function(){this._container||(this._container=Pt("div","leaflet-layer "+(this.options.className||"")),this._updateZIndex(),this.options.opacity<1&&this._updateOpacity(),this.getPane().appendChild(this._container))},_updateLevels:function(){var n=this._tileZoom,r=this.options.maxZoom;if(n!==void 0){for(var a in this._levels)a=Number(a),this._levels[a].el.children.length||a===n?(this._levels[a].el.style.zIndex=r-Math.abs(n-a),this._onUpdateLevel(a)):(mt(this._levels[a].el),this._removeTilesAtZoom(a),this._onRemoveLevel(a),delete this._levels[a]);var h=this._levels[n],d=this._map;return h||(h=this._levels[n]={},h.el=Pt("div","leaflet-tile-container leaflet-zoom-animated",this._container),h.el.style.zIndex=r,h.origin=d.project(d.unproject(d.getPixelOrigin()),n).round(),h.zoom=n,this._setZoomTransform(h,d.getCenter(),d.getZoom()),g(h.el.offsetWidth),this._onCreateLevel(h)),this._level=h,h}},_onUpdateLevel:g,_onRemoveLevel:g,_onCreateLevel:g,_pruneTiles:function(){if(this._map){var n,r,a=this._map.getZoom();if(a>this.options.maxZoom||a<this.options.minZoom){this._removeAllTiles();return}for(n in this._tiles)r=this._tiles[n],r.retain=r.current;for(n in this._tiles)if(r=this._tiles[n],r.current&&!r.active){var h=r.coords;this._retainParent(h.x,h.y,h.z,h.z-5)||this._retainChildren(h.x,h.y,h.z,h.z+2)}for(n in this._tiles)this._tiles[n].retain||this._removeTile(n)}},_removeTilesAtZoom:function(n){for(var r in this._tiles)this._tiles[r].coords.z===n&&this._removeTile(r)},_removeAllTiles:function(){for(var n in this._tiles)this._removeTile(n)},_invalidateAll:function(){for(var n in this._levels)mt(this._levels[n].el),this._onRemoveLevel(Number(n)),delete this._levels[n];this._removeAllTiles(),this._tileZoom=void 0},_retainParent:function(n,r,a,h){var d=Math.floor(n/2),M=Math.floor(r/2),I=a-1,G=new V(+d,+M);G.z=+I;var $=this._tileCoordsToKey(G),lt=this._tiles[$];return lt&&lt.active?(lt.retain=!0,!0):(lt&&lt.loaded&&(lt.retain=!0),I>h?this._retainParent(d,M,I,h):!1)},_retainChildren:function(n,r,a,h){for(var d=2*n;d<2*n+2;d++)for(var M=2*r;M<2*r+2;M++){var I=new V(d,M);I.z=a+1;var G=this._tileCoordsToKey(I),$=this._tiles[G];if($&&$.active){$.retain=!0;continue}else $&&$.loaded&&($.retain=!0);a+1<h&&this._retainChildren(d,M,a+1,h)}},_resetView:function(n){var r=n&&(n.pinch||n.flyTo);this._setView(this._map.getCenter(),this._map.getZoom(),r,r)},_animateZoom:function(n){this._setView(n.center,n.zoom,!0,n.noUpdate)},_clampZoom:function(n){var r=this.options;return r.minNativeZoom!==void 0&&n<r.minNativeZoom?r.minNativeZoom:r.maxNativeZoom!==void 0&&r.maxNativeZoom<n?r.maxNativeZoom:n},_setView:function(n,r,a,h){var d=Math.round(r);this.options.maxZoom!==void 0&&d>this.options.maxZoom||this.options.minZoom!==void 0&&d<this.options.minZoom?d=void 0:d=this._clampZoom(d);var M=this.options.updateWhenZooming&&d!==this._tileZoom;(!h||M)&&(this._tileZoom=d,this._abortLoading&&this._abortLoading(),this._updateLevels(),this._resetGrid(),d!==void 0&&this._update(n),a||this._pruneTiles(),this._noPrune=!!a),this._setZoomTransforms(n,r)},_setZoomTransforms:function(n,r){for(var a in this._levels)this._setZoomTransform(this._levels[a],n,r)},_setZoomTransform:function(n,r,a){var h=this._map.getZoomScale(a,n.zoom),d=n.origin.multiplyBy(h).subtract(this._map._getNewPixelOrigin(r,a)).round();Ut.any3d?ke(n.el,d,h):be(n.el,d)},_resetGrid:function(){var n=this._map,r=n.options.crs,a=this._tileSize=this.getTileSize(),h=this._tileZoom,d=this._map.getPixelWorldBounds(this._tileZoom);d&&(this._globalTileRange=this._pxBoundsToTileRange(d)),this._wrapX=r.wrapLng&&!this.options.noWrap&&[Math.floor(n.project([0,r.wrapLng[0]],h).x/a.x),Math.ceil(n.project([0,r.wrapLng[1]],h).x/a.y)],this._wrapY=r.wrapLat&&!this.options.noWrap&&[Math.floor(n.project([r.wrapLat[0],0],h).y/a.x),Math.ceil(n.project([r.wrapLat[1],0],h).y/a.y)]},_onMoveEnd:function(){!this._map||this._map._animatingZoom||this._update()},_getTiledPixelBounds:function(n){var r=this._map,a=r._animatingZoom?Math.max(r._animateToZoom,r.getZoom()):r.getZoom(),h=r.getZoomScale(a,this._tileZoom),d=r.project(n,this._tileZoom).floor(),M=r.getSize().divideBy(h*2);return new _t(d.subtract(M),d.add(M))},_update:function(n){var r=this._map;if(r){var a=this._clampZoom(r.getZoom());if(n===void 0&&(n=r.getCenter()),this._tileZoom!==void 0){var h=this._getTiledPixelBounds(n),d=this._pxBoundsToTileRange(h),M=d.getCenter(),I=[],G=this.options.keepBuffer,$=new _t(d.getBottomLeft().subtract([G,-G]),d.getTopRight().add([G,-G]));if(!(isFinite(d.min.x)&&isFinite(d.min.y)&&isFinite(d.max.x)&&isFinite(d.max.y)))throw new Error("Attempted to load an infinite number of tiles");for(var lt in this._tiles){var bt=this._tiles[lt].coords;(bt.z!==this._tileZoom||!$.contains(new V(bt.x,bt.y)))&&(this._tiles[lt].current=!1)}if(Math.abs(a-this._tileZoom)>1){this._setView(n,a);return}for(var Vt=d.min.y;Vt<=d.max.y;Vt++)for(var ne=d.min.x;ne<=d.max.x;ne++){var Ze=new V(ne,Vt);if(Ze.z=this._tileZoom,!!this._isValidTile(Ze)){var Oe=this._tiles[this._tileCoordsToKey(Ze)];Oe?Oe.current=!0:I.push(Ze)}}if(I.sort(function(tn,ki){return tn.distanceTo(M)-ki.distanceTo(M)}),I.length!==0){this._loading||(this._loading=!0,this.fire("loading"));var ln=document.createDocumentFragment();for(ne=0;ne<I.length;ne++)this._addTile(I[ne],ln);this._level.el.appendChild(ln)}}}},_isValidTile:function(n){var r=this._map.options.crs;if(!r.infinite){var a=this._globalTileRange;if(!r.wrapLng&&(n.x<a.min.x||n.x>a.max.x)||!r.wrapLat&&(n.y<a.min.y||n.y>a.max.y))return!1}if(!this.options.bounds)return!0;var h=this._tileCoordsToBounds(n);return J(this.options.bounds).overlaps(h)},_keyToBounds:function(n){return this._tileCoordsToBounds(this._keyToTileCoords(n))},_tileCoordsToNwSe:function(n){var r=this._map,a=this.getTileSize(),h=n.scaleBy(a),d=h.add(a),M=r.unproject(h,n.z),I=r.unproject(d,n.z);return[M,I]},_tileCoordsToBounds:function(n){var r=this._tileCoordsToNwSe(n),a=new Yt(r[0],r[1]);return this.options.noWrap||(a=this._map.wrapLatLngBounds(a)),a},_tileCoordsToKey:function(n){return n.x+":"+n.y+":"+n.z},_keyToTileCoords:function(n){var r=n.split(":"),a=new V(+r[0],+r[1]);return a.z=+r[2],a},_removeTile:function(n){var r=this._tiles[n];r&&(mt(r.el),delete this._tiles[n],this.fire("tileunload",{tile:r.el,coords:this._keyToTileCoords(n)}))},_initTile:function(n){Ft(n,"leaflet-tile");var r=this.getTileSize();n.style.width=r.x+"px",n.style.height=r.y+"px",n.onselectstart=g,n.onmousemove=g,Ut.ielt9&&this.options.opacity<1&&Ne(n,this.options.opacity)},_addTile:function(n,r){var a=this._getTilePos(n),h=this._tileCoordsToKey(n),d=this.createTile(this._wrapCoords(n),c(this._tileReady,this,n));this._initTile(d),this.createTile.length<2&&O(c(this._tileReady,this,n,null,d)),be(d,a),this._tiles[h]={el:d,coords:n,current:!0},r.appendChild(d),this.fire("tileloadstart",{tile:d,coords:n})},_tileReady:function(n,r,a){r&&this.fire("tileerror",{error:r,tile:a,coords:n});var h=this._tileCoordsToKey(n);a=this._tiles[h],a&&(a.loaded=+new Date,this._map._fadeAnimated?(Ne(a.el,0),K(this._fadeFrame),this._fadeFrame=O(this._updateOpacity,this)):(a.active=!0,this._pruneTiles()),r||(Ft(a.el,"leaflet-tile-loaded"),this.fire("tileload",{tile:a.el,coords:n})),this._noTilesToLoad()&&(this._loading=!1,this.fire("load"),Ut.ielt9||!this._map._fadeAnimated?O(this._pruneTiles,this):setTimeout(c(this._pruneTiles,this),250)))},_getTilePos:function(n){return n.scaleBy(this.getTileSize()).subtract(this._level.origin)},_wrapCoords:function(n){var r=new V(this._wrapX?_(n.x,this._wrapX):n.x,this._wrapY?_(n.y,this._wrapY):n.y);return r.z=n.z,r},_pxBoundsToTileRange:function(n){var r=this.getTileSize();return new _t(n.min.unscaleBy(r).floor(),n.max.unscaleBy(r).ceil().subtract([1,1]))},_noTilesToLoad:function(){for(var n in this._tiles)if(!this._tiles[n].loaded)return!1;return!0}});function Gu(n){return new Rr(n)}var zi=Rr.extend({options:{minZoom:0,maxZoom:18,subdomains:"abc",errorTileUrl:"",zoomOffset:0,tms:!1,zoomReverse:!1,detectRetina:!1,crossOrigin:!1,referrerPolicy:!1},initialize:function(n,r){this._url=n,r=b(this,r),r.detectRetina&&Ut.retina&&r.maxZoom>0?(r.tileSize=Math.floor(r.tileSize/2),r.zoomReverse?(r.zoomOffset--,r.minZoom=Math.min(r.maxZoom,r.minZoom+1)):(r.zoomOffset++,r.maxZoom=Math.max(r.minZoom,r.maxZoom-1)),r.minZoom=Math.max(0,r.minZoom)):r.zoomReverse?r.minZoom=Math.min(r.maxZoom,r.minZoom):r.maxZoom=Math.max(r.minZoom,r.maxZoom),typeof r.subdomains=="string"&&(r.subdomains=r.subdomains.split("")),this.on("tileunload",this._onTileRemove)},setUrl:function(n,r){return this._url===n&&r===void 0&&(r=!0),this._url=n,r||this.redraw(),this},createTile:function(n,r){var a=document.createElement("img");return $t(a,"load",c(this._tileOnLoad,this,r,a)),$t(a,"error",c(this._tileOnError,this,r,a)),(this.options.crossOrigin||this.options.crossOrigin==="")&&(a.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),typeof this.options.referrerPolicy=="string"&&(a.referrerPolicy=this.options.referrerPolicy),a.alt="",a.src=this.getTileUrl(n),a},getTileUrl:function(n){var r={r:Ut.retina?"@2x":"",s:this._getSubdomain(n),x:n.x,y:n.y,z:this._getZoomForUrl()};if(this._map&&!this._map.options.crs.infinite){var a=this._globalTileRange.max.y-n.y;this.options.tms&&(r.y=a),r["-y"]=a}return D(this._url,o(r,this.options))},_tileOnLoad:function(n,r){Ut.ielt9?setTimeout(c(n,this,null,r),0):n(null,r)},_tileOnError:function(n,r,a){var h=this.options.errorTileUrl;h&&r.getAttribute("src")!==h&&(r.src=h),n(a,r)},_onTileRemove:function(n){n.tile.onload=null},_getZoomForUrl:function(){var n=this._tileZoom,r=this.options.maxZoom,a=this.options.zoomReverse,h=this.options.zoomOffset;return a&&(n=r-n),n+h},_getSubdomain:function(n){var r=Math.abs(n.x+n.y)%this.options.subdomains.length;return this.options.subdomains[r]},_abortLoading:function(){var n,r;for(n in this._tiles)if(this._tiles[n].coords.z!==this._tileZoom&&(r=this._tiles[n].el,r.onload=g,r.onerror=g,!r.complete)){r.src=W;var a=this._tiles[n].coords;mt(r),delete this._tiles[n],this.fire("tileabort",{tile:r,coords:a})}},_removeTile:function(n){var r=this._tiles[n];if(r)return r.el.setAttribute("src",W),Rr.prototype._removeTile.call(this,n)},_tileReady:function(n,r,a){if(!(!this._map||a&&a.getAttribute("src")===W))return Rr.prototype._tileReady.call(this,n,r,a)}});function Hl(n,r){return new zi(n,r)}var Vl=zi.extend({defaultWmsParams:{service:"WMS",request:"GetMap",layers:"",styles:"",format:"image/jpeg",transparent:!1,version:"1.1.1"},options:{crs:null,uppercase:!1},initialize:function(n,r){this._url=n;var a=o({},this.defaultWmsParams);for(var h in r)h in this.options||(a[h]=r[h]);r=b(this,r);var d=r.detectRetina&&Ut.retina?2:1,M=this.getTileSize();a.width=M.x*d,a.height=M.y*d,this.wmsParams=a},onAdd:function(n){this._crs=this.options.crs||n.options.crs,this._wmsVersion=parseFloat(this.wmsParams.version);var r=this._wmsVersion>=1.3?"crs":"srs";this.wmsParams[r]=this._crs.code,zi.prototype.onAdd.call(this,n)},getTileUrl:function(n){var r=this._tileCoordsToNwSe(n),a=this._crs,h=zt(a.project(r[0]),a.project(r[1])),d=h.min,M=h.max,I=(this._wmsVersion>=1.3&&this._crs===Ul?[d.y,d.x,M.y,M.x]:[d.x,d.y,M.x,M.y]).join(","),G=zi.prototype.getTileUrl.call(this,n);return G+x(this.wmsParams,G,this.options.uppercase)+(this.options.uppercase?"&BBOX=":"&bbox=")+I},setParams:function(n,r){return o(this.wmsParams,n),r||this.redraw(),this}});function Wu(n,r){return new Vl(n,r)}zi.WMS=Vl,Hl.wms=Wu;var Bn=gn.extend({options:{padding:.1},initialize:function(n){b(this,n),f(this),this._layers=this._layers||{}},onAdd:function(){this._container||(this._initContainer(),Ft(this._container,"leaflet-zoom-animated")),this.getPane().appendChild(this._container),this._update(),this.on("update",this._updatePaths,this)},onRemove:function(){this.off("update",this._updatePaths,this),this._destroyContainer()},getEvents:function(){var n={viewreset:this._reset,zoom:this._onZoom,moveend:this._update,zoomend:this._onZoomEnd};return this._zoomAnimated&&(n.zoomanim=this._onAnimZoom),n},_onAnimZoom:function(n){this._updateTransform(n.center,n.zoom)},_onZoom:function(){this._updateTransform(this._map.getCenter(),this._map.getZoom())},_updateTransform:function(n,r){var a=this._map.getZoomScale(r,this._zoom),h=this._map.getSize().multiplyBy(.5+this.options.padding),d=this._map.project(this._center,r),M=h.multiplyBy(-a).add(d).subtract(this._map._getNewPixelOrigin(n,r));Ut.any3d?ke(this._container,M,a):be(this._container,M)},_reset:function(){this._update(),this._updateTransform(this._center,this._zoom);for(var n in this._layers)this._layers[n]._reset()},_onZoomEnd:function(){for(var n in this._layers)this._layers[n]._project()},_updatePaths:function(){for(var n in this._layers)this._layers[n]._update()},_update:function(){var n=this.options.padding,r=this._map.getSize(),a=this._map.containerPointToLayerPoint(r.multiplyBy(-n)).round();this._bounds=new _t(a,a.add(r.multiplyBy(1+n*2)).round()),this._center=this._map.getCenter(),this._zoom=this._map.getZoom()}}),Gl=Bn.extend({options:{tolerance:0},getEvents:function(){var n=Bn.prototype.getEvents.call(this);return n.viewprereset=this._onViewPreReset,n},_onViewPreReset:function(){this._postponeUpdatePaths=!0},onAdd:function(){Bn.prototype.onAdd.call(this),this._draw()},_initContainer:function(){var n=this._container=document.createElement("canvas");$t(n,"mousemove",this._onMouseMove,this),$t(n,"click dblclick mousedown mouseup contextmenu",this._onClick,this),$t(n,"mouseout",this._handleMouseOut,this),n._leaflet_disable_events=!0,this._ctx=n.getContext("2d")},_destroyContainer:function(){K(this._redrawRequest),delete this._ctx,mt(this._container),Me(this._container),delete this._container},_updatePaths:function(){if(!this._postponeUpdatePaths){var n;this._redrawBounds=null;for(var r in this._layers)n=this._layers[r],n._update();this._redraw()}},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){Bn.prototype._update.call(this);var n=this._bounds,r=this._container,a=n.getSize(),h=Ut.retina?2:1;be(r,n.min),r.width=h*a.x,r.height=h*a.y,r.style.width=a.x+"px",r.style.height=a.y+"px",Ut.retina&&this._ctx.scale(2,2),this._ctx.translate(-n.min.x,-n.min.y),this.fire("update")}},_reset:function(){Bn.prototype._reset.call(this),this._postponeUpdatePaths&&(this._postponeUpdatePaths=!1,this._updatePaths())},_initPath:function(n){this._updateDashArray(n),this._layers[f(n)]=n;var r=n._order={layer:n,prev:this._drawLast,next:null};this._drawLast&&(this._drawLast.next=r),this._drawLast=r,this._drawFirst=this._drawFirst||this._drawLast},_addPath:function(n){this._requestRedraw(n)},_removePath:function(n){var r=n._order,a=r.next,h=r.prev;a?a.prev=h:this._drawLast=h,h?h.next=a:this._drawFirst=a,delete n._order,delete this._layers[f(n)],this._requestRedraw(n)},_updatePath:function(n){this._extendRedrawBounds(n),n._project(),n._update(),this._requestRedraw(n)},_updateStyle:function(n){this._updateDashArray(n),this._requestRedraw(n)},_updateDashArray:function(n){if(typeof n.options.dashArray=="string"){var r=n.options.dashArray.split(/[, ]+/),a=[],h,d;for(d=0;d<r.length;d++){if(h=Number(r[d]),isNaN(h))return;a.push(h)}n.options._dashArray=a}else n.options._dashArray=n.options.dashArray},_requestRedraw:function(n){this._map&&(this._extendRedrawBounds(n),this._redrawRequest=this._redrawRequest||O(this._redraw,this))},_extendRedrawBounds:function(n){if(n._pxBounds){var r=(n.options.weight||0)+1;this._redrawBounds=this._redrawBounds||new _t,this._redrawBounds.extend(n._pxBounds.min.subtract([r,r])),this._redrawBounds.extend(n._pxBounds.max.add([r,r]))}},_redraw:function(){this._redrawRequest=null,this._redrawBounds&&(this._redrawBounds.min._floor(),this._redrawBounds.max._ceil()),this._clear(),this._draw(),this._redrawBounds=null},_clear:function(){var n=this._redrawBounds;if(n){var r=n.getSize();this._ctx.clearRect(n.min.x,n.min.y,r.x,r.y)}else this._ctx.save(),this._ctx.setTransform(1,0,0,1,0,0),this._ctx.clearRect(0,0,this._container.width,this._container.height),this._ctx.restore()},_draw:function(){var n,r=this._redrawBounds;if(this._ctx.save(),r){var a=r.getSize();this._ctx.beginPath(),this._ctx.rect(r.min.x,r.min.y,a.x,a.y),this._ctx.clip()}this._drawing=!0;for(var h=this._drawFirst;h;h=h.next)n=h.layer,(!r||n._pxBounds&&n._pxBounds.intersects(r))&&n._updatePath();this._drawing=!1,this._ctx.restore()},_updatePoly:function(n,r){if(this._drawing){var a,h,d,M,I=n._parts,G=I.length,$=this._ctx;if(G){for($.beginPath(),a=0;a<G;a++){for(h=0,d=I[a].length;h<d;h++)M=I[a][h],$[h?"lineTo":"moveTo"](M.x,M.y);r&&$.closePath()}this._fillStroke($,n)}}},_updateCircle:function(n){if(!(!this._drawing||n._empty())){var r=n._point,a=this._ctx,h=Math.max(Math.round(n._radius),1),d=(Math.max(Math.round(n._radiusY),1)||h)/h;d!==1&&(a.save(),a.scale(1,d)),a.beginPath(),a.arc(r.x,r.y/d,h,0,Math.PI*2,!1),d!==1&&a.restore(),this._fillStroke(a,n)}},_fillStroke:function(n,r){var a=r.options;a.fill&&(n.globalAlpha=a.fillOpacity,n.fillStyle=a.fillColor||a.color,n.fill(a.fillRule||"evenodd")),a.stroke&&a.weight!==0&&(n.setLineDash&&n.setLineDash(r.options&&r.options._dashArray||[]),n.globalAlpha=a.opacity,n.lineWidth=a.weight,n.strokeStyle=a.color,n.lineCap=a.lineCap,n.lineJoin=a.lineJoin,n.stroke())},_onClick:function(n){for(var r=this._map.mouseEventToLayerPoint(n),a,h,d=this._drawFirst;d;d=d.next)a=d.layer,a.options.interactive&&a._containsPoint(r)&&(!(n.type==="click"||n.type==="preclick")||!this._map._draggableMoved(a))&&(h=a);this._fireEvent(h?[h]:!1,n)},_onMouseMove:function(n){if(!(!this._map||this._map.dragging.moving()||this._map._animatingZoom)){var r=this._map.mouseEventToLayerPoint(n);this._handleMouseHover(n,r)}},_handleMouseOut:function(n){var r=this._hoveredLayer;r&&(ye(this._container,"leaflet-interactive"),this._fireEvent([r],n,"mouseout"),this._hoveredLayer=null,this._mouseHoverThrottled=!1)},_handleMouseHover:function(n,r){if(!this._mouseHoverThrottled){for(var a,h,d=this._drawFirst;d;d=d.next)a=d.layer,a.options.interactive&&a._containsPoint(r)&&(h=a);h!==this._hoveredLayer&&(this._handleMouseOut(n),h&&(Ft(this._container,"leaflet-interactive"),this._fireEvent([h],n,"mouseover"),this._hoveredLayer=h)),this._fireEvent(this._hoveredLayer?[this._hoveredLayer]:!1,n),this._mouseHoverThrottled=!0,setTimeout(c(function(){this._mouseHoverThrottled=!1},this),32)}},_fireEvent:function(n,r,a){this._map._fireDOMEvent(r,a||r.type,n)},_bringToFront:function(n){var r=n._order;if(r){var a=r.next,h=r.prev;if(a)a.prev=h;else return;h?h.next=a:a&&(this._drawFirst=a),r.prev=this._drawLast,this._drawLast.next=r,r.next=null,this._drawLast=r,this._requestRedraw(n)}},_bringToBack:function(n){var r=n._order;if(r){var a=r.next,h=r.prev;if(h)h.next=a;else return;a?a.prev=h:h&&(this._drawLast=h),r.prev=null,r.next=this._drawFirst,this._drawFirst.prev=r,this._drawFirst=r,this._requestRedraw(n)}}});function Wl(n){return Ut.canvas?new Gl(n):null}var Lr=function(){try{return document.namespaces.add("lvml","urn:schemas-microsoft-com:vml"),function(n){return document.createElement("<lvml:"+n+' class="lvml">')}}catch{}return function(n){return document.createElement("<"+n+' xmlns="urn:schemas-microsoft.com:vml" class="lvml">')}}(),Xu={_initContainer:function(){this._container=Pt("div","leaflet-vml-container")},_update:function(){this._map._animatingZoom||(Bn.prototype._update.call(this),this.fire("update"))},_initPath:function(n){var r=n._container=Lr("shape");Ft(r,"leaflet-vml-shape "+(this.options.className||"")),r.coordsize="1 1",n._path=Lr("path"),r.appendChild(n._path),this._updateStyle(n),this._layers[f(n)]=n},_addPath:function(n){var r=n._container;this._container.appendChild(r),n.options.interactive&&n.addInteractiveTarget(r)},_removePath:function(n){var r=n._container;mt(r),n.removeInteractiveTarget(r),delete this._layers[f(n)]},_updateStyle:function(n){var r=n._stroke,a=n._fill,h=n.options,d=n._container;d.stroked=!!h.stroke,d.filled=!!h.fill,h.stroke?(r||(r=n._stroke=Lr("stroke")),d.appendChild(r),r.weight=h.weight+"px",r.color=h.color,r.opacity=h.opacity,h.dashArray?r.dashStyle=R(h.dashArray)?h.dashArray.join(" "):h.dashArray.replace(/( *, *)/g," "):r.dashStyle="",r.endcap=h.lineCap.replace("butt","flat"),r.joinstyle=h.lineJoin):r&&(d.removeChild(r),n._stroke=null),h.fill?(a||(a=n._fill=Lr("fill")),d.appendChild(a),a.color=h.fillColor||h.color,a.opacity=h.fillOpacity):a&&(d.removeChild(a),n._fill=null)},_updateCircle:function(n){var r=n._point.round(),a=Math.round(n._radius),h=Math.round(n._radiusY||a);this._setPath(n,n._empty()?"M0 0":"AL "+r.x+","+r.y+" "+a+","+h+" 0,"+65535*360)},_setPath:function(n,r){n._path.v=r},_bringToFront:function(n){se(n._container)},_bringToBack:function(n){Ue(n._container)}},fs=Ut.vml?Lr:Ge,Ir=Bn.extend({_initContainer:function(){this._container=fs("svg"),this._container.setAttribute("pointer-events","none"),this._rootGroup=fs("g"),this._container.appendChild(this._rootGroup)},_destroyContainer:function(){mt(this._container),Me(this._container),delete this._container,delete this._rootGroup,delete this._svgSize},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){Bn.prototype._update.call(this);var n=this._bounds,r=n.getSize(),a=this._container;(!this._svgSize||!this._svgSize.equals(r))&&(this._svgSize=r,a.setAttribute("width",r.x),a.setAttribute("height",r.y)),be(a,n.min),a.setAttribute("viewBox",[n.min.x,n.min.y,r.x,r.y].join(" ")),this.fire("update")}},_initPath:function(n){var r=n._path=fs("path");n.options.className&&Ft(r,n.options.className),n.options.interactive&&Ft(r,"leaflet-interactive"),this._updateStyle(n),this._layers[f(n)]=n},_addPath:function(n){this._rootGroup||this._initContainer(),this._rootGroup.appendChild(n._path),n.addInteractiveTarget(n._path)},_removePath:function(n){mt(n._path),n.removeInteractiveTarget(n._path),delete this._layers[f(n)]},_updatePath:function(n){n._project(),n._update()},_updateStyle:function(n){var r=n._path,a=n.options;r&&(a.stroke?(r.setAttribute("stroke",a.color),r.setAttribute("stroke-opacity",a.opacity),r.setAttribute("stroke-width",a.weight),r.setAttribute("stroke-linecap",a.lineCap),r.setAttribute("stroke-linejoin",a.lineJoin),a.dashArray?r.setAttribute("stroke-dasharray",a.dashArray):r.removeAttribute("stroke-dasharray"),a.dashOffset?r.setAttribute("stroke-dashoffset",a.dashOffset):r.removeAttribute("stroke-dashoffset")):r.setAttribute("stroke","none"),a.fill?(r.setAttribute("fill",a.fillColor||a.color),r.setAttribute("fill-opacity",a.fillOpacity),r.setAttribute("fill-rule",a.fillRule||"evenodd")):r.setAttribute("fill","none"))},_updatePoly:function(n,r){this._setPath(n,re(n._parts,r))},_updateCircle:function(n){var r=n._point,a=Math.max(Math.round(n._radius),1),h=Math.max(Math.round(n._radiusY),1)||a,d="a"+a+","+h+" 0 1,0 ",M=n._empty()?"M0 0":"M"+(r.x-a)+","+r.y+d+a*2+",0 "+d+-a*2+",0 ";this._setPath(n,M)},_setPath:function(n,r){n._path.setAttribute("d",r)},_bringToFront:function(n){se(n._path)},_bringToBack:function(n){Ue(n._path)}});Ut.vml&&Ir.include(Xu);function Xl(n){return Ut.svg||Ut.vml?new Ir(n):null}ce.include({getRenderer:function(n){var r=n.options.renderer||this._getPaneRenderer(n.options.pane)||this.options.renderer||this._renderer;return r||(r=this._renderer=this._createRenderer()),this.hasLayer(r)||this.addLayer(r),r},_getPaneRenderer:function(n){if(n==="overlayPane"||n===void 0)return!1;var r=this._paneRenderers[n];return r===void 0&&(r=this._createRenderer({pane:n}),this._paneRenderers[n]=r),r},_createRenderer:function(n){return this.options.preferCanvas&&Wl(n)||Xl(n)}});var Zl=Fi.extend({initialize:function(n,r){Fi.prototype.initialize.call(this,this._boundsToLatLngs(n),r)},setBounds:function(n){return this.setLatLngs(this._boundsToLatLngs(n))},_boundsToLatLngs:function(n){return n=J(n),[n.getSouthWest(),n.getNorthWest(),n.getNorthEast(),n.getSouthEast()]}});function Zu(n,r){return new Zl(n,r)}Ir.create=fs,Ir.pointsToPath=re,Fn.geometryToLayer=ss,Fn.coordsToLatLng=To,Fn.coordsToLatLngs=os,Fn.latLngToCoords=bo,Fn.latLngsToCoords=as,Fn.getFeature=Bi,Fn.asFeature=ls,ce.mergeOptions({boxZoom:!0});var ql=An.extend({initialize:function(n){this._map=n,this._container=n._container,this._pane=n._panes.overlayPane,this._resetStateTimeout=0,n.on("unload",this._destroy,this)},addHooks:function(){$t(this._container,"mousedown",this._onMouseDown,this)},removeHooks:function(){Me(this._container,"mousedown",this._onMouseDown,this)},moved:function(){return this._moved},_destroy:function(){mt(this._pane),delete this._pane},_resetState:function(){this._resetStateTimeout=0,this._moved=!1},_clearDeferredResetState:function(){this._resetStateTimeout!==0&&(clearTimeout(this._resetStateTimeout),this._resetStateTimeout=0)},_onMouseDown:function(n){if(!n.shiftKey||n.which!==1&&n.button!==1)return!1;this._clearDeferredResetState(),this._resetState(),Er(),oo(),this._startPoint=this._map.mouseEventToContainerPoint(n),$t(document,{contextmenu:pi,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseMove:function(n){this._moved||(this._moved=!0,this._box=Pt("div","leaflet-zoom-box",this._container),Ft(this._container,"leaflet-crosshair"),this._map.fire("boxzoomstart")),this._point=this._map.mouseEventToContainerPoint(n);var r=new _t(this._point,this._startPoint),a=r.getSize();be(this._box,r.min),this._box.style.width=a.x+"px",this._box.style.height=a.y+"px"},_finish:function(){this._moved&&(mt(this._box),ye(this._container,"leaflet-crosshair")),Tr(),ao(),Me(document,{contextmenu:pi,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseUp:function(n){if(!(n.which!==1&&n.button!==1)&&(this._finish(),!!this._moved)){this._clearDeferredResetState(),this._resetStateTimeout=setTimeout(c(this._resetState,this),0);var r=new Yt(this._map.containerPointToLatLng(this._startPoint),this._map.containerPointToLatLng(this._point));this._map.fitBounds(r).fire("boxzoomend",{boxZoomBounds:r})}},_onKeyDown:function(n){n.keyCode===27&&(this._finish(),this._clearDeferredResetState(),this._resetState())}});ce.addInitHook("addHandler","boxZoom",ql),ce.mergeOptions({doubleClickZoom:!0});var Yl=An.extend({addHooks:function(){this._map.on("dblclick",this._onDoubleClick,this)},removeHooks:function(){this._map.off("dblclick",this._onDoubleClick,this)},_onDoubleClick:function(n){var r=this._map,a=r.getZoom(),h=r.options.zoomDelta,d=n.originalEvent.shiftKey?a-h:a+h;r.options.doubleClickZoom==="center"?r.setZoom(d):r.setZoomAround(n.containerPoint,d)}});ce.addInitHook("addHandler","doubleClickZoom",Yl),ce.mergeOptions({dragging:!0,inertia:!0,inertiaDeceleration:3400,inertiaMaxSpeed:1/0,easeLinearity:.2,worldCopyJump:!1,maxBoundsViscosity:0});var $l=An.extend({addHooks:function(){if(!this._draggable){var n=this._map;this._draggable=new Kn(n._mapPane,n._container),this._draggable.on({dragstart:this._onDragStart,drag:this._onDrag,dragend:this._onDragEnd},this),this._draggable.on("predrag",this._onPreDragLimit,this),n.options.worldCopyJump&&(this._draggable.on("predrag",this._onPreDragWrap,this),n.on("zoomend",this._onZoomEnd,this),n.whenReady(this._onZoomEnd,this))}Ft(this._map._container,"leaflet-grab leaflet-touch-drag"),this._draggable.enable(),this._positions=[],this._times=[]},removeHooks:function(){ye(this._map._container,"leaflet-grab"),ye(this._map._container,"leaflet-touch-drag"),this._draggable.disable()},moved:function(){return this._draggable&&this._draggable._moved},moving:function(){return this._draggable&&this._draggable._moving},_onDragStart:function(){var n=this._map;if(n._stop(),this._map.options.maxBounds&&this._map.options.maxBoundsViscosity){var r=J(this._map.options.maxBounds);this._offsetLimit=zt(this._map.latLngToContainerPoint(r.getNorthWest()).multiplyBy(-1),this._map.latLngToContainerPoint(r.getSouthEast()).multiplyBy(-1).add(this._map.getSize())),this._viscosity=Math.min(1,Math.max(0,this._map.options.maxBoundsViscosity))}else this._offsetLimit=null;n.fire("movestart").fire("dragstart"),n.options.inertia&&(this._positions=[],this._times=[])},_onDrag:function(n){if(this._map.options.inertia){var r=this._lastTime=+new Date,a=this._lastPos=this._draggable._absPos||this._draggable._newPos;this._positions.push(a),this._times.push(r),this._prunePositions(r)}this._map.fire("move",n).fire("drag",n)},_prunePositions:function(n){for(;this._positions.length>1&&n-this._times[0]>50;)this._positions.shift(),this._times.shift()},_onZoomEnd:function(){var n=this._map.getSize().divideBy(2),r=this._map.latLngToLayerPoint([0,0]);this._initialWorldOffset=r.subtract(n).x,this._worldWidth=this._map.getPixelWorldBounds().getSize().x},_viscousLimit:function(n,r){return n-(n-r)*this._viscosity},_onPreDragLimit:function(){if(!(!this._viscosity||!this._offsetLimit)){var n=this._draggable._newPos.subtract(this._draggable._startPos),r=this._offsetLimit;n.x<r.min.x&&(n.x=this._viscousLimit(n.x,r.min.x)),n.y<r.min.y&&(n.y=this._viscousLimit(n.y,r.min.y)),n.x>r.max.x&&(n.x=this._viscousLimit(n.x,r.max.x)),n.y>r.max.y&&(n.y=this._viscousLimit(n.y,r.max.y)),this._draggable._newPos=this._draggable._startPos.add(n)}},_onPreDragWrap:function(){var n=this._worldWidth,r=Math.round(n/2),a=this._initialWorldOffset,h=this._draggable._newPos.x,d=(h-r+a)%n+r-a,M=(h+r+a)%n-r-a,I=Math.abs(d+a)<Math.abs(M+a)?d:M;this._draggable._absPos=this._draggable._newPos.clone(),this._draggable._newPos.x=I},_onDragEnd:function(n){var r=this._map,a=r.options,h=!a.inertia||n.noInertia||this._times.length<2;if(r.fire("dragend",n),h)r.fire("moveend");else{this._prunePositions(+new Date);var d=this._lastPos.subtract(this._positions[0]),M=(this._lastTime-this._times[0])/1e3,I=a.easeLinearity,G=d.multiplyBy(I/M),$=G.distanceTo([0,0]),lt=Math.min(a.inertiaMaxSpeed,$),bt=G.multiplyBy(lt/$),Vt=lt/(a.inertiaDeceleration*I),ne=bt.multiplyBy(-Vt/2).round();!ne.x&&!ne.y?r.fire("moveend"):(ne=r._limitOffset(ne,r.options.maxBounds),O(function(){r.panBy(ne,{duration:Vt,easeLinearity:I,noMoveStart:!0,animate:!0})}))}}});ce.addInitHook("addHandler","dragging",$l),ce.mergeOptions({keyboard:!0,keyboardPanDelta:80});var Kl=An.extend({keyCodes:{left:[37],right:[39],down:[40],up:[38],zoomIn:[187,107,61,171],zoomOut:[189,109,54,173]},initialize:function(n){this._map=n,this._setPanDelta(n.options.keyboardPanDelta),this._setZoomDelta(n.options.zoomDelta)},addHooks:function(){var n=this._map._container;n.tabIndex<=0&&(n.tabIndex="0"),$t(n,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.on({focus:this._addHooks,blur:this._removeHooks},this)},removeHooks:function(){this._removeHooks(),Me(this._map._container,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.off({focus:this._addHooks,blur:this._removeHooks},this)},_onMouseDown:function(){if(!this._focused){var n=document.body,r=document.documentElement,a=n.scrollTop||r.scrollTop,h=n.scrollLeft||r.scrollLeft;this._map._container.focus(),window.scrollTo(h,a)}},_onFocus:function(){this._focused=!0,this._map.fire("focus")},_onBlur:function(){this._focused=!1,this._map.fire("blur")},_setPanDelta:function(n){var r=this._panKeys={},a=this.keyCodes,h,d;for(h=0,d=a.left.length;h<d;h++)r[a.left[h]]=[-1*n,0];for(h=0,d=a.right.length;h<d;h++)r[a.right[h]]=[n,0];for(h=0,d=a.down.length;h<d;h++)r[a.down[h]]=[0,n];for(h=0,d=a.up.length;h<d;h++)r[a.up[h]]=[0,-1*n]},_setZoomDelta:function(n){var r=this._zoomKeys={},a=this.keyCodes,h,d;for(h=0,d=a.zoomIn.length;h<d;h++)r[a.zoomIn[h]]=n;for(h=0,d=a.zoomOut.length;h<d;h++)r[a.zoomOut[h]]=-n},_addHooks:function(){$t(document,"keydown",this._onKeyDown,this)},_removeHooks:function(){Me(document,"keydown",this._onKeyDown,this)},_onKeyDown:function(n){if(!(n.altKey||n.ctrlKey||n.metaKey)){var r=n.keyCode,a=this._map,h;if(r in this._panKeys){if(!a._panAnim||!a._panAnim._inProgress)if(h=this._panKeys[r],n.shiftKey&&(h=rt(h).multiplyBy(3)),a.options.maxBounds&&(h=a._limitOffset(rt(h),a.options.maxBounds)),a.options.worldCopyJump){var d=a.wrapLatLng(a.unproject(a.project(a.getCenter()).add(h)));a.panTo(d)}else a.panBy(h)}else if(r in this._zoomKeys)a.setZoom(a.getZoom()+(n.shiftKey?3:1)*this._zoomKeys[r]);else if(r===27&&a._popup&&a._popup.options.closeOnEscapeKey)a.closePopup();else return;pi(n)}}});ce.addInitHook("addHandler","keyboard",Kl),ce.mergeOptions({scrollWheelZoom:!0,wheelDebounceTime:40,wheelPxPerZoomLevel:60});var jl=An.extend({addHooks:function(){$t(this._map._container,"wheel",this._onWheelScroll,this),this._delta=0},removeHooks:function(){Me(this._map._container,"wheel",this._onWheelScroll,this)},_onWheelScroll:function(n){var r=Ml(n),a=this._map.options.wheelDebounceTime;this._delta+=r,this._lastMousePos=this._map.mouseEventToContainerPoint(n),this._startTime||(this._startTime=+new Date);var h=Math.max(a-(+new Date-this._startTime),0);clearTimeout(this._timer),this._timer=setTimeout(c(this._performZoom,this),h),pi(n)},_performZoom:function(){var n=this._map,r=n.getZoom(),a=this._map.options.zoomSnap||0;n._stop();var h=this._delta/(this._map.options.wheelPxPerZoomLevel*4),d=4*Math.log(2/(1+Math.exp(-Math.abs(h))))/Math.LN2,M=a?Math.ceil(d/a)*a:d,I=n._limitZoom(r+(this._delta>0?M:-M))-r;this._delta=0,this._startTime=null,I&&(n.options.scrollWheelZoom==="center"?n.setZoom(r+I):n.setZoomAround(this._lastMousePos,r+I))}});ce.addInitHook("addHandler","scrollWheelZoom",jl);var qu=600;ce.mergeOptions({tapHold:Ut.touchNative&&Ut.safari&&Ut.mobile,tapTolerance:15});var Jl=An.extend({addHooks:function(){$t(this._map._container,"touchstart",this._onDown,this)},removeHooks:function(){Me(this._map._container,"touchstart",this._onDown,this)},_onDown:function(n){if(clearTimeout(this._holdTimeout),n.touches.length===1){var r=n.touches[0];this._startPos=this._newPos=new V(r.clientX,r.clientY),this._holdTimeout=setTimeout(c(function(){this._cancel(),this._isTapValid()&&($t(document,"touchend",ze),$t(document,"touchend touchcancel",this._cancelClickPrevent),this._simulateEvent("contextmenu",r))},this),qu),$t(document,"touchend touchcancel contextmenu",this._cancel,this),$t(document,"touchmove",this._onMove,this)}},_cancelClickPrevent:function n(){Me(document,"touchend",ze),Me(document,"touchend touchcancel",n)},_cancel:function(){clearTimeout(this._holdTimeout),Me(document,"touchend touchcancel contextmenu",this._cancel,this),Me(document,"touchmove",this._onMove,this)},_onMove:function(n){var r=n.touches[0];this._newPos=new V(r.clientX,r.clientY)},_isTapValid:function(){return this._newPos.distanceTo(this._startPos)<=this._map.options.tapTolerance},_simulateEvent:function(n,r){var a=new MouseEvent(n,{bubbles:!0,cancelable:!0,view:window,screenX:r.screenX,screenY:r.screenY,clientX:r.clientX,clientY:r.clientY});a._simulated=!0,r.target.dispatchEvent(a)}});ce.addInitHook("addHandler","tapHold",Jl),ce.mergeOptions({touchZoom:Ut.touch,bounceAtZoomLimits:!0});var Ql=An.extend({addHooks:function(){Ft(this._map._container,"leaflet-touch-zoom"),$t(this._map._container,"touchstart",this._onTouchStart,this)},removeHooks:function(){ye(this._map._container,"leaflet-touch-zoom"),Me(this._map._container,"touchstart",this._onTouchStart,this)},_onTouchStart:function(n){var r=this._map;if(!(!n.touches||n.touches.length!==2||r._animatingZoom||this._zooming)){var a=r.mouseEventToContainerPoint(n.touches[0]),h=r.mouseEventToContainerPoint(n.touches[1]);this._centerPoint=r.getSize()._divideBy(2),this._startLatLng=r.containerPointToLatLng(this._centerPoint),r.options.touchZoom!=="center"&&(this._pinchStartLatLng=r.containerPointToLatLng(a.add(h)._divideBy(2))),this._startDist=a.distanceTo(h),this._startZoom=r.getZoom(),this._moved=!1,this._zooming=!0,r._stop(),$t(document,"touchmove",this._onTouchMove,this),$t(document,"touchend touchcancel",this._onTouchEnd,this),ze(n)}},_onTouchMove:function(n){if(!(!n.touches||n.touches.length!==2||!this._zooming)){var r=this._map,a=r.mouseEventToContainerPoint(n.touches[0]),h=r.mouseEventToContainerPoint(n.touches[1]),d=a.distanceTo(h)/this._startDist;if(this._zoom=r.getScaleZoom(d,this._startZoom),!r.options.bounceAtZoomLimits&&(this._zoom<r.getMinZoom()&&d<1||this._zoom>r.getMaxZoom()&&d>1)&&(this._zoom=r._limitZoom(this._zoom)),r.options.touchZoom==="center"){if(this._center=this._startLatLng,d===1)return}else{var M=a._add(h)._divideBy(2)._subtract(this._centerPoint);if(d===1&&M.x===0&&M.y===0)return;this._center=r.unproject(r.project(this._pinchStartLatLng,this._zoom).subtract(M),this._zoom)}this._moved||(r._moveStart(!0,!1),this._moved=!0),K(this._animRequest);var I=c(r._move,r,this._center,this._zoom,{pinch:!0,round:!1},void 0);this._animRequest=O(I,this,!0),ze(n)}},_onTouchEnd:function(){if(!this._moved||!this._zooming){this._zooming=!1;return}this._zooming=!1,K(this._animRequest),Me(document,"touchmove",this._onTouchMove,this),Me(document,"touchend touchcancel",this._onTouchEnd,this),this._map.options.zoomAnimation?this._map._animateZoom(this._center,this._map._limitZoom(this._zoom),!0,this._map.options.zoomSnap):this._map._resetView(this._center,this._map._limitZoom(this._zoom))}});ce.addInitHook("addHandler","touchZoom",Ql),ce.BoxZoom=ql,ce.DoubleClickZoom=Yl,ce.Drag=$l,ce.Keyboard=Kl,ce.ScrollWheelZoom=jl,ce.TapHold=Jl,ce.TouchZoom=Ql,e.Bounds=_t,e.Browser=Ut,e.CRS=pt,e.Canvas=Gl,e.Circle=Eo,e.CircleMarker=rs,e.Class=et,e.Control=_n,e.DivIcon=kl,e.DivOverlay=Cn,e.DomEvent=uu,e.DomUtil=cu,e.Draggable=Kn,e.Evented=ct,e.FeatureGroup=Nn,e.GeoJSON=Fn,e.GridLayer=Rr,e.Handler=An,e.Icon=Oi,e.ImageOverlay=cs,e.LatLng=it,e.LatLngBounds=Yt,e.Layer=gn,e.LayerGroup=Ni,e.LineUtil=Tu,e.Map=ce,e.Marker=is,e.Mixin=vu,e.Path=jn,e.Point=V,e.PolyUtil=xu,e.Polygon=Fi,e.Polyline=On,e.Popup=hs,e.PosAnimation=Sl,e.Projection=bu,e.Rectangle=Zl,e.Renderer=Bn,e.SVG=Ir,e.SVGOverlay=zl,e.TileLayer=zi,e.Tooltip=us,e.Transformation=ve,e.Util=j,e.VideoOverlay=Bl,e.bind=c,e.bounds=zt,e.canvas=Wl,e.circle=Du,e.circleMarker=Iu,e.control=Ar,e.divIcon=Vu,e.extend=o,e.featureGroup=Pu,e.geoJSON=Fl,e.geoJson=Ou,e.gridLayer=Gu,e.icon=Ru,e.imageOverlay=Fu,e.latLng=ut,e.latLngBounds=J,e.layerGroup=Cu,e.map=fu,e.marker=Lu,e.point=rt,e.polygon=Nu,e.polyline=Uu,e.popup=ku,e.rectangle=Zu,e.setOptions=b,e.stamp=f,e.svg=Xl,e.svgOverlay=zu,e.tileLayer=Hl,e.tooltip=Hu,e.transformation=Qt,e.version=i,e.videoOverlay=Bu;var Yu=window.L;e.noConflict=function(){return window.L=Yu,this},window.L=e})})(aa,aa.exports);var of=aa.exports;const Ii=sf(of);function Ai(s){return s*Math.PI/180}function uh(s){return s*180/Math.PI}const af=6371e3;function fh(s){return(s%360+360)%360}function dh(s,t,e,i){const o=Ai(s),l=Ai(e),c=Ai(i-t),u=Math.sin(c)*Math.cos(l),f=Math.cos(o)*Math.sin(l)-Math.sin(o)*Math.cos(l)*Math.cos(c);return fh(uh(Math.atan2(u,f)))}function Xr(s,t,e,i){const o=Ai(s),l=Ai(e),c=Ai(e-s),u=Ai(i-t),f=Math.sin(c/2)**2+Math.cos(o)*Math.cos(l)*Math.sin(u/2)**2;return 2*af*Math.atan2(Math.sqrt(f),Math.sqrt(1-f))}function tl(s,t){return((s-t)%360+540)%360-180}function lf(s,t,e){return Math.abs(tl(s,t))<=e/2}function cf(s,t,e){const i=tl(s,t);return Math.abs(i)>e/2?null:i/(e/2)}function hf(s,t,e){return e<=0?0:uh(Math.atan2(s-t,e))}function uf(s,t,e){const i=t-s*(100/e);return Math.min(95,Math.max(2,i))}const ff=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSO","SO","OSO","O","ONO","NO","NNO"];function ph(s){const t=Math.round(fh(s)/22.5)%16;return ff[t]}function Js(s){return s<1e3?`${Math.round(s)} m`:`${(s/1e3).toFixed(1).replace(".",",")} km`}const df="https://overpass-api.de/api/interpreter";function pf(s){return s.natural==="peak"?"Sommet":s.historic==="monument"||s.historic==="memorial"?"Monument":s.historic==="castle"?"Château":s.historic==="ruins"?"Ruines":s.tourism==="viewpoint"?"Belvédère":s.tourism==="attraction"?"Attraction":s.tourism==="museum"?"Musée":s.tourism==="artwork"?"Œuvre":s.man_made==="lighthouse"?"Phare":s.place==="city"||s.place==="town"?"Ville":s.place==="village"?"Village":s.place==="hamlet"?"Lieu-dit":null}function mf(s){var c,u;const t=s.tags??{},e=t["name:fr"]??t.name,i=pf(t),o=s.lat??((c=s.center)==null?void 0:c.lat),l=s.lon??((u=s.center)==null?void 0:u.lon);return!e||!i||o===void 0||l===void 0?null:{id:`${s.type}/${s.id}`,name:e,kind:i,lat:o,lon:l}}async function _f(s,t,e){const i=["[out:json][timeout:25];","(",`node["natural"="peak"](around:${e},${s},${t});`,`node["historic"~"^(monument|memorial|castle|ruins)$"](around:${e},${s},${t});`,`node["tourism"~"^(attraction|viewpoint|museum|artwork)$"](around:${e},${s},${t});`,`node["man_made"="lighthouse"](around:${e},${s},${t});`,`node["place"~"^(city|town|village|hamlet)$"](around:${e},${s},${t});`,");","out body;"].join(`
`),o=await fetch(df,{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:`data=${encodeURIComponent(i)}`});if(!o.ok)throw new Error(`Overpass API: HTTP ${o.status}`);const c=((await o.json()).elements??[]).map(mf).filter(f=>f!==null),u=new Set;return c.filter(f=>u.has(f.id)?!1:(u.add(f.id),!0))}const gf="https://geo.api.gouv.fr/communes";async function vf(s,t){var e;try{const i=`${gf}?lat=${s}&lon=${t}&fields=nom&format=json&geometry=centre`,o=await fetch(i);return o.ok?((e=(await o.json())[0])==null?void 0:e.nom)??null:null}catch{return null}}function xf(s){return typeof s.webkitCompassHeading=="number"?(s.webkitCompassHeading+360)%360:typeof s.alpha=="number"?(360-s.alpha)%360:null}async function yf(){if(typeof DeviceOrientationEvent>"u")return!1;const s=DeviceOrientationEvent;if(typeof s.requestPermission!="function")return!0;try{return await s.requestPermission()==="granted"}catch{return!1}}async function Mf(s){var e;if(!((e=navigator.mediaDevices)!=null&&e.getUserMedia))throw new Error("Caméra non supportée par ce navigateur");const t=await navigator.mediaDevices.getUserMedia({video:{facingMode:"environment"},audio:!1});return s.srcObject=t,await s.play(),t}function Sf(s){for(const t of s.getTracks())t.stop()}const Ef="https://api.open-meteo.com/v1/elevation",Tf=100;function bf(s,t){const e=[];for(let i=0;i<s.length;i+=t)e.push(s.slice(i,i+t));return e}async function mh(s){const t=bf(s,Tf),e=[];for(const o of t){const l=o.map(p=>p.lat.toFixed(6)).join(","),c=o.map(p=>p.lon.toFixed(6)).join(","),u=await fetch(`${Ef}?latitude=${l}&longitude=${c}`);if(!u.ok)throw new Error(`API altitude: HTTP ${u.status}`);const f=await u.json();e.push((f.elevation??[]).map(p=>p??0))}const i=e.flat();return s.map((o,l)=>({lat:o.lat,lon:o.lon,elevation:i[l]??0}))}function wf(s,t,e,i){const o=[],l=e/110.574,c=e/(111.32*Math.cos(s*Math.PI/180));for(let u=0;u<i;u++)for(let f=0;f<i;f++)o.push({lat:s+l/2-u*(l/(i-1)),lon:t-c/2+f*(c/(i-1))});return o}function ic(s,t,e,i){const o=(t-i)*111320*Math.cos(e*Math.PI/180),l=(s-e)*110574;return{dx:o,dy:l}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const el="170",Af=0,rc=1,Cf=2,_h=1,Pf=2,Wn=3,li=0,nn=1,Rn=2,si=0,or=1,sc=2,oc=3,ac=4,Rf=5,bi=100,Lf=101,If=102,Df=103,Uf=104,Nf=200,Of=201,Ff=202,Bf=203,la=204,ca=205,zf=206,kf=207,Hf=208,Vf=209,Gf=210,Wf=211,Xf=212,Zf=213,qf=214,ha=0,ua=1,fa=2,hr=3,da=4,pa=5,ma=6,_a=7,gh=0,Yf=1,$f=2,oi=0,Kf=1,jf=2,Jf=3,Qf=4,td=5,ed=6,nd=7,vh=300,ur=301,fr=302,ga=303,va=304,Qs=306,xa=1e3,Ci=1001,ya=1002,Sn=1003,id=1004,ps=1005,In=1006,Co=1007,Pi=1008,Yn=1009,xh=1010,yh=1011,Zr=1012,nl=1013,Ri=1014,Xn=1015,qr=1016,il=1017,rl=1018,dr=1020,Mh=35902,Sh=1021,Eh=1022,Mn=1023,Th=1024,bh=1025,ar=1026,pr=1027,wh=1028,sl=1029,Ah=1030,ol=1031,al=1033,ks=33776,Hs=33777,Vs=33778,Gs=33779,Ma=35840,Sa=35841,Ea=35842,Ta=35843,ba=36196,wa=37492,Aa=37496,Ca=37808,Pa=37809,Ra=37810,La=37811,Ia=37812,Da=37813,Ua=37814,Na=37815,Oa=37816,Fa=37817,Ba=37818,za=37819,ka=37820,Ha=37821,Ws=36492,Va=36494,Ga=36495,Ch=36283,Wa=36284,Xa=36285,Za=36286,rd=3200,sd=3201,Ph=0,od=1,ri="",hn="srgb",_r="srgb-linear",to="linear",_e="srgb",Hi=7680,lc=519,ad=512,ld=513,cd=514,Rh=515,hd=516,ud=517,fd=518,dd=519,qa=35044,cc="300 es",Zn=2e3,Zs=2001;class gr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const o=this._listeners[t];if(o!==void 0){const l=o.indexOf(e);l!==-1&&o.splice(l,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const o=i.slice(0);for(let l=0,c=o.length;l<c;l++)o[l].call(this,t);t.target=null}}}const He=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Po=Math.PI/180,Ya=180/Math.PI;function ai(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(He[s&255]+He[s>>8&255]+He[s>>16&255]+He[s>>24&255]+"-"+He[t&255]+He[t>>8&255]+"-"+He[t>>16&15|64]+He[t>>24&255]+"-"+He[e&63|128]+He[e>>8&255]+"-"+He[e>>16&255]+He[e>>24&255]+He[i&255]+He[i>>8&255]+He[i>>16&255]+He[i>>24&255]).toLowerCase()}function en(s,t,e){return Math.max(t,Math.min(e,s))}function pd(s,t){return(s%t+t)%t}function Ro(s,t,e){return(1-e)*s+e*t}function Ln(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ge(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class ie{constructor(t=0,e=0){ie.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6],this.y=o[1]*e+o[4]*i+o[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(en(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),o=Math.sin(e),l=this.x-t.x,c=this.y-t.y;return this.x=l*i-c*o+t.x,this.y=l*o+c*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class jt{constructor(t,e,i,o,l,c,u,f,p){jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,o,l,c,u,f,p)}set(t,e,i,o,l,c,u,f,p){const _=this.elements;return _[0]=t,_[1]=o,_[2]=u,_[3]=e,_[4]=l,_[5]=f,_[6]=i,_[7]=c,_[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,o=e.elements,l=this.elements,c=i[0],u=i[3],f=i[6],p=i[1],_=i[4],g=i[7],v=i[2],y=i[5],E=i[8],b=o[0],x=o[3],m=o[6],D=o[1],R=o[4],C=o[7],W=o[2],U=o[5],N=o[8];return l[0]=c*b+u*D+f*W,l[3]=c*x+u*R+f*U,l[6]=c*m+u*C+f*N,l[1]=p*b+_*D+g*W,l[4]=p*x+_*R+g*U,l[7]=p*m+_*C+g*N,l[2]=v*b+y*D+E*W,l[5]=v*x+y*R+E*U,l[8]=v*m+y*C+E*N,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],o=t[2],l=t[3],c=t[4],u=t[5],f=t[6],p=t[7],_=t[8];return e*c*_-e*u*p-i*l*_+i*u*f+o*l*p-o*c*f}invert(){const t=this.elements,e=t[0],i=t[1],o=t[2],l=t[3],c=t[4],u=t[5],f=t[6],p=t[7],_=t[8],g=_*c-u*p,v=u*f-_*l,y=p*l-c*f,E=e*g+i*v+o*y;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/E;return t[0]=g*b,t[1]=(o*p-_*i)*b,t[2]=(u*i-o*c)*b,t[3]=v*b,t[4]=(_*e-o*f)*b,t[5]=(o*l-u*e)*b,t[6]=y*b,t[7]=(i*f-p*e)*b,t[8]=(c*e-i*l)*b,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,o,l,c,u){const f=Math.cos(l),p=Math.sin(l);return this.set(i*f,i*p,-i*(f*c+p*u)+c+t,-o*p,o*f,-o*(-p*c+f*u)+u+e,0,0,1),this}scale(t,e){return this.premultiply(Lo.makeScale(t,e)),this}rotate(t){return this.premultiply(Lo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Lo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let o=0;o<9;o++)if(e[o]!==i[o])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Lo=new jt;function Lh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function qs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function md(){const s=qs("canvas");return s.style.display="block",s}const hc={};function Vr(s){s in hc||(hc[s]=!0,console.warn(s))}function _d(s,t,e){return new Promise(function(i,o){function l(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:o();break;case s.TIMEOUT_EXPIRED:setTimeout(l,e);break;default:i()}}setTimeout(l,e)})}function gd(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function vd(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const he={enabled:!0,workingColorSpace:_r,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===_e&&(s.r=qn(s.r),s.g=qn(s.g),s.b=qn(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===_e&&(s.r=lr(s.r),s.g=lr(s.g),s.b=lr(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ri?to:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function qn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function lr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const uc=[.64,.33,.3,.6,.15,.06],fc=[.2126,.7152,.0722],dc=[.3127,.329],pc=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mc=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);he.define({[_r]:{primaries:uc,whitePoint:dc,transfer:to,toXYZ:pc,fromXYZ:mc,luminanceCoefficients:fc,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:uc,whitePoint:dc,transfer:_e,toXYZ:pc,fromXYZ:mc,luminanceCoefficients:fc,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}});let Vi;class xd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Vi===void 0&&(Vi=qs("canvas")),Vi.width=t.width,Vi.height=t.height;const i=Vi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Vi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=qs("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const o=i.getImageData(0,0,t.width,t.height),l=o.data;for(let c=0;c<l.length;c++)l[c]=qn(l[c]/255)*255;return i.putImageData(o,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(qn(e[i]/255)*255):e[i]=qn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let yd=0;class Ih{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=ai(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let c=0,u=o.length;c<u;c++)o[c].isDataTexture?l.push(Io(o[c].image)):l.push(Io(o[c]))}else l=Io(o);i.url=l}return e||(t.images[this.uuid]=i),i}}function Io(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?xd.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Md=0;class $e extends gr{constructor(t=$e.DEFAULT_IMAGE,e=$e.DEFAULT_MAPPING,i=Ci,o=Ci,l=In,c=Pi,u=Mn,f=Yn,p=$e.DEFAULT_ANISOTROPY,_=ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=ai(),this.name="",this.source=new Ih(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=o,this.magFilter=l,this.minFilter=c,this.anisotropy=p,this.format=u,this.internalFormat=null,this.type=f,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xa:t.x=t.x-Math.floor(t.x);break;case Ci:t.x=t.x<0?0:1;break;case ya:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xa:t.y=t.y-Math.floor(t.y);break;case Ci:t.y=t.y<0?0:1;break;case ya:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=vh;$e.DEFAULT_ANISOTROPY=1;class Ae{constructor(t=0,e=0,i=0,o=1){Ae.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=o}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,o){return this.x=t,this.y=e,this.z=i,this.w=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,o=this.z,l=this.w,c=t.elements;return this.x=c[0]*e+c[4]*i+c[8]*o+c[12]*l,this.y=c[1]*e+c[5]*i+c[9]*o+c[13]*l,this.z=c[2]*e+c[6]*i+c[10]*o+c[14]*l,this.w=c[3]*e+c[7]*i+c[11]*o+c[15]*l,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,o,l;const f=t.elements,p=f[0],_=f[4],g=f[8],v=f[1],y=f[5],E=f[9],b=f[2],x=f[6],m=f[10];if(Math.abs(_-v)<.01&&Math.abs(g-b)<.01&&Math.abs(E-x)<.01){if(Math.abs(_+v)<.1&&Math.abs(g+b)<.1&&Math.abs(E+x)<.1&&Math.abs(p+y+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const R=(p+1)/2,C=(y+1)/2,W=(m+1)/2,U=(_+v)/4,N=(g+b)/4,B=(E+x)/4;return R>C&&R>W?R<.01?(i=0,o=.707106781,l=.707106781):(i=Math.sqrt(R),o=U/i,l=N/i):C>W?C<.01?(i=.707106781,o=0,l=.707106781):(o=Math.sqrt(C),i=U/o,l=B/o):W<.01?(i=.707106781,o=.707106781,l=0):(l=Math.sqrt(W),i=N/l,o=B/l),this.set(i,o,l,e),this}let D=Math.sqrt((x-E)*(x-E)+(g-b)*(g-b)+(v-_)*(v-_));return Math.abs(D)<.001&&(D=1),this.x=(x-E)/D,this.y=(g-b)/D,this.z=(v-_)/D,this.w=Math.acos((p+y+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Sd extends gr{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e);const o={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const l=new $e(o,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);l.flipY=!1,l.generateMipmaps=i.generateMipmaps,l.internalFormat=i.internalFormat,this.textures=[];const c=i.count;for(let u=0;u<c;u++)this.textures[u]=l.clone(),this.textures[u].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let o=0,l=this.textures.length;o<l;o++)this.textures[o].image.width=t,this.textures[o].image.height=e,this.textures[o].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,o=t.textures.length;i<o;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Ih(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Li extends Sd{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Dh extends $e{constructor(t=null,e=1,i=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:o},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ed extends $e{constructor(t=null,e=1,i=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:o},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Yr{constructor(t=0,e=0,i=0,o=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=o}static slerpFlat(t,e,i,o,l,c,u){let f=i[o+0],p=i[o+1],_=i[o+2],g=i[o+3];const v=l[c+0],y=l[c+1],E=l[c+2],b=l[c+3];if(u===0){t[e+0]=f,t[e+1]=p,t[e+2]=_,t[e+3]=g;return}if(u===1){t[e+0]=v,t[e+1]=y,t[e+2]=E,t[e+3]=b;return}if(g!==b||f!==v||p!==y||_!==E){let x=1-u;const m=f*v+p*y+_*E+g*b,D=m>=0?1:-1,R=1-m*m;if(R>Number.EPSILON){const W=Math.sqrt(R),U=Math.atan2(W,m*D);x=Math.sin(x*U)/W,u=Math.sin(u*U)/W}const C=u*D;if(f=f*x+v*C,p=p*x+y*C,_=_*x+E*C,g=g*x+b*C,x===1-u){const W=1/Math.sqrt(f*f+p*p+_*_+g*g);f*=W,p*=W,_*=W,g*=W}}t[e]=f,t[e+1]=p,t[e+2]=_,t[e+3]=g}static multiplyQuaternionsFlat(t,e,i,o,l,c){const u=i[o],f=i[o+1],p=i[o+2],_=i[o+3],g=l[c],v=l[c+1],y=l[c+2],E=l[c+3];return t[e]=u*E+_*g+f*y-p*v,t[e+1]=f*E+_*v+p*g-u*y,t[e+2]=p*E+_*y+u*v-f*g,t[e+3]=_*E-u*g-f*v-p*y,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,o){return this._x=t,this._y=e,this._z=i,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,o=t._y,l=t._z,c=t._order,u=Math.cos,f=Math.sin,p=u(i/2),_=u(o/2),g=u(l/2),v=f(i/2),y=f(o/2),E=f(l/2);switch(c){case"XYZ":this._x=v*_*g+p*y*E,this._y=p*y*g-v*_*E,this._z=p*_*E+v*y*g,this._w=p*_*g-v*y*E;break;case"YXZ":this._x=v*_*g+p*y*E,this._y=p*y*g-v*_*E,this._z=p*_*E-v*y*g,this._w=p*_*g+v*y*E;break;case"ZXY":this._x=v*_*g-p*y*E,this._y=p*y*g+v*_*E,this._z=p*_*E+v*y*g,this._w=p*_*g-v*y*E;break;case"ZYX":this._x=v*_*g-p*y*E,this._y=p*y*g+v*_*E,this._z=p*_*E-v*y*g,this._w=p*_*g+v*y*E;break;case"YZX":this._x=v*_*g+p*y*E,this._y=p*y*g+v*_*E,this._z=p*_*E-v*y*g,this._w=p*_*g-v*y*E;break;case"XZY":this._x=v*_*g-p*y*E,this._y=p*y*g-v*_*E,this._z=p*_*E+v*y*g,this._w=p*_*g+v*y*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+c)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,o=Math.sin(i);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],o=e[4],l=e[8],c=e[1],u=e[5],f=e[9],p=e[2],_=e[6],g=e[10],v=i+u+g;if(v>0){const y=.5/Math.sqrt(v+1);this._w=.25/y,this._x=(_-f)*y,this._y=(l-p)*y,this._z=(c-o)*y}else if(i>u&&i>g){const y=2*Math.sqrt(1+i-u-g);this._w=(_-f)/y,this._x=.25*y,this._y=(o+c)/y,this._z=(l+p)/y}else if(u>g){const y=2*Math.sqrt(1+u-i-g);this._w=(l-p)/y,this._x=(o+c)/y,this._y=.25*y,this._z=(f+_)/y}else{const y=2*Math.sqrt(1+g-i-u);this._w=(c-o)/y,this._x=(l+p)/y,this._y=(f+_)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(en(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const o=Math.min(1,e/i);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,o=t._y,l=t._z,c=t._w,u=e._x,f=e._y,p=e._z,_=e._w;return this._x=i*_+c*u+o*p-l*f,this._y=o*_+c*f+l*u-i*p,this._z=l*_+c*p+i*f-o*u,this._w=c*_-i*u-o*f-l*p,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,o=this._y,l=this._z,c=this._w;let u=c*t._w+i*t._x+o*t._y+l*t._z;if(u<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,u=-u):this.copy(t),u>=1)return this._w=c,this._x=i,this._y=o,this._z=l,this;const f=1-u*u;if(f<=Number.EPSILON){const y=1-e;return this._w=y*c+e*this._w,this._x=y*i+e*this._x,this._y=y*o+e*this._y,this._z=y*l+e*this._z,this.normalize(),this}const p=Math.sqrt(f),_=Math.atan2(p,u),g=Math.sin((1-e)*_)/p,v=Math.sin(e*_)/p;return this._w=c*g+this._w*v,this._x=i*g+this._x*v,this._y=o*g+this._y*v,this._z=l*g+this._z*v,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),o=Math.sqrt(1-i),l=Math.sqrt(i);return this.set(o*Math.sin(t),o*Math.cos(t),l*Math.sin(e),l*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Z{constructor(t=0,e=0,i=0){Z.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_c.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_c.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,o=this.z,l=t.elements;return this.x=l[0]*e+l[3]*i+l[6]*o,this.y=l[1]*e+l[4]*i+l[7]*o,this.z=l[2]*e+l[5]*i+l[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,o=this.z,l=t.elements,c=1/(l[3]*e+l[7]*i+l[11]*o+l[15]);return this.x=(l[0]*e+l[4]*i+l[8]*o+l[12])*c,this.y=(l[1]*e+l[5]*i+l[9]*o+l[13])*c,this.z=(l[2]*e+l[6]*i+l[10]*o+l[14])*c,this}applyQuaternion(t){const e=this.x,i=this.y,o=this.z,l=t.x,c=t.y,u=t.z,f=t.w,p=2*(c*o-u*i),_=2*(u*e-l*o),g=2*(l*i-c*e);return this.x=e+f*p+c*g-u*_,this.y=i+f*_+u*p-l*g,this.z=o+f*g+l*_-c*p,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,o=this.z,l=t.elements;return this.x=l[0]*e+l[4]*i+l[8]*o,this.y=l[1]*e+l[5]*i+l[9]*o,this.z=l[2]*e+l[6]*i+l[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,o=t.y,l=t.z,c=e.x,u=e.y,f=e.z;return this.x=o*f-l*u,this.y=l*c-i*f,this.z=i*u-o*c,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Do.copy(this).projectOnVector(t),this.sub(Do)}reflect(t){return this.sub(Do.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(en(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,o=this.z-t.z;return e*e+i*i+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const o=Math.sin(e)*t;return this.x=o*Math.sin(i),this.y=Math.cos(e)*t,this.z=o*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=o,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Do=new Z,_c=new Yr;class $r{constructor(t=new Z(1/0,1/0,1/0),e=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const l=i.getAttribute("position");if(e===!0&&l!==void 0&&t.isInstancedMesh!==!0)for(let c=0,u=l.count;c<u;c++)t.isMesh===!0?t.getVertexPosition(c,vn):vn.fromBufferAttribute(l,c),vn.applyMatrix4(t.matrixWorld),this.expandByPoint(vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ms.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ms.copy(i.boundingBox)),ms.applyMatrix4(t.matrixWorld),this.union(ms)}const o=t.children;for(let l=0,c=o.length;l<c;l++)this.expandByObject(o[l],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,vn),vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Dr),_s.subVectors(this.max,Dr),Gi.subVectors(t.a,Dr),Wi.subVectors(t.b,Dr),Xi.subVectors(t.c,Dr),Jn.subVectors(Wi,Gi),Qn.subVectors(Xi,Wi),_i.subVectors(Gi,Xi);let e=[0,-Jn.z,Jn.y,0,-Qn.z,Qn.y,0,-_i.z,_i.y,Jn.z,0,-Jn.x,Qn.z,0,-Qn.x,_i.z,0,-_i.x,-Jn.y,Jn.x,0,-Qn.y,Qn.x,0,-_i.y,_i.x,0];return!Uo(e,Gi,Wi,Xi,_s)||(e=[1,0,0,0,1,0,0,0,1],!Uo(e,Gi,Wi,Xi,_s))?!1:(gs.crossVectors(Jn,Qn),e=[gs.x,gs.y,gs.z],Uo(e,Gi,Wi,Xi,_s))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const zn=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],vn=new Z,ms=new $r,Gi=new Z,Wi=new Z,Xi=new Z,Jn=new Z,Qn=new Z,_i=new Z,Dr=new Z,_s=new Z,gs=new Z,gi=new Z;function Uo(s,t,e,i,o){for(let l=0,c=s.length-3;l<=c;l+=3){gi.fromArray(s,l);const u=o.x*Math.abs(gi.x)+o.y*Math.abs(gi.y)+o.z*Math.abs(gi.z),f=t.dot(gi),p=e.dot(gi),_=i.dot(gi);if(Math.max(-Math.max(f,p,_),Math.min(f,p,_))>u)return!1}return!0}const Td=new $r,Ur=new Z,No=new Z;class ll{constructor(t=new Z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Td.setFromPoints(t).getCenter(i);let o=0;for(let l=0,c=t.length;l<c;l++)o=Math.max(o,i.distanceToSquared(t[l]));return this.radius=Math.sqrt(o),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ur.subVectors(t,this.center);const e=Ur.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),o=(i-this.radius)*.5;this.center.addScaledVector(Ur,o/i),this.radius+=o}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(No.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ur.copy(t.center).add(No)),this.expandByPoint(Ur.copy(t.center).sub(No))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const kn=new Z,Oo=new Z,vs=new Z,ti=new Z,Fo=new Z,xs=new Z,Bo=new Z;class bd{constructor(t=new Z,e=new Z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(kn.copy(this.origin).addScaledVector(this.direction,e),kn.distanceToSquared(t))}distanceSqToSegment(t,e,i,o){Oo.copy(t).add(e).multiplyScalar(.5),vs.copy(e).sub(t).normalize(),ti.copy(this.origin).sub(Oo);const l=t.distanceTo(e)*.5,c=-this.direction.dot(vs),u=ti.dot(this.direction),f=-ti.dot(vs),p=ti.lengthSq(),_=Math.abs(1-c*c);let g,v,y,E;if(_>0)if(g=c*f-u,v=c*u-f,E=l*_,g>=0)if(v>=-E)if(v<=E){const b=1/_;g*=b,v*=b,y=g*(g+c*v+2*u)+v*(c*g+v+2*f)+p}else v=l,g=Math.max(0,-(c*v+u)),y=-g*g+v*(v+2*f)+p;else v=-l,g=Math.max(0,-(c*v+u)),y=-g*g+v*(v+2*f)+p;else v<=-E?(g=Math.max(0,-(-c*l+u)),v=g>0?-l:Math.min(Math.max(-l,-f),l),y=-g*g+v*(v+2*f)+p):v<=E?(g=0,v=Math.min(Math.max(-l,-f),l),y=v*(v+2*f)+p):(g=Math.max(0,-(c*l+u)),v=g>0?l:Math.min(Math.max(-l,-f),l),y=-g*g+v*(v+2*f)+p);else v=c>0?-l:l,g=Math.max(0,-(c*v+u)),y=-g*g+v*(v+2*f)+p;return i&&i.copy(this.origin).addScaledVector(this.direction,g),o&&o.copy(Oo).addScaledVector(vs,v),y}intersectSphere(t,e){kn.subVectors(t.center,this.origin);const i=kn.dot(this.direction),o=kn.dot(kn)-i*i,l=t.radius*t.radius;if(o>l)return null;const c=Math.sqrt(l-o),u=i-c,f=i+c;return f<0?null:u<0?this.at(f,e):this.at(u,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,o,l,c,u,f;const p=1/this.direction.x,_=1/this.direction.y,g=1/this.direction.z,v=this.origin;return p>=0?(i=(t.min.x-v.x)*p,o=(t.max.x-v.x)*p):(i=(t.max.x-v.x)*p,o=(t.min.x-v.x)*p),_>=0?(l=(t.min.y-v.y)*_,c=(t.max.y-v.y)*_):(l=(t.max.y-v.y)*_,c=(t.min.y-v.y)*_),i>c||l>o||((l>i||isNaN(i))&&(i=l),(c<o||isNaN(o))&&(o=c),g>=0?(u=(t.min.z-v.z)*g,f=(t.max.z-v.z)*g):(u=(t.max.z-v.z)*g,f=(t.min.z-v.z)*g),i>f||u>o)||((u>i||i!==i)&&(i=u),(f<o||o!==o)&&(o=f),o<0)?null:this.at(i>=0?i:o,e)}intersectsBox(t){return this.intersectBox(t,kn)!==null}intersectTriangle(t,e,i,o,l){Fo.subVectors(e,t),xs.subVectors(i,t),Bo.crossVectors(Fo,xs);let c=this.direction.dot(Bo),u;if(c>0){if(o)return null;u=1}else if(c<0)u=-1,c=-c;else return null;ti.subVectors(this.origin,t);const f=u*this.direction.dot(xs.crossVectors(ti,xs));if(f<0)return null;const p=u*this.direction.dot(Fo.cross(ti));if(p<0||f+p>c)return null;const _=-u*ti.dot(Bo);return _<0?null:this.at(_/c,l)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class we{constructor(t,e,i,o,l,c,u,f,p,_,g,v,y,E,b,x){we.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,o,l,c,u,f,p,_,g,v,y,E,b,x)}set(t,e,i,o,l,c,u,f,p,_,g,v,y,E,b,x){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=o,m[1]=l,m[5]=c,m[9]=u,m[13]=f,m[2]=p,m[6]=_,m[10]=g,m[14]=v,m[3]=y,m[7]=E,m[11]=b,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new we().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,o=1/Zi.setFromMatrixColumn(t,0).length(),l=1/Zi.setFromMatrixColumn(t,1).length(),c=1/Zi.setFromMatrixColumn(t,2).length();return e[0]=i[0]*o,e[1]=i[1]*o,e[2]=i[2]*o,e[3]=0,e[4]=i[4]*l,e[5]=i[5]*l,e[6]=i[6]*l,e[7]=0,e[8]=i[8]*c,e[9]=i[9]*c,e[10]=i[10]*c,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,o=t.y,l=t.z,c=Math.cos(i),u=Math.sin(i),f=Math.cos(o),p=Math.sin(o),_=Math.cos(l),g=Math.sin(l);if(t.order==="XYZ"){const v=c*_,y=c*g,E=u*_,b=u*g;e[0]=f*_,e[4]=-f*g,e[8]=p,e[1]=y+E*p,e[5]=v-b*p,e[9]=-u*f,e[2]=b-v*p,e[6]=E+y*p,e[10]=c*f}else if(t.order==="YXZ"){const v=f*_,y=f*g,E=p*_,b=p*g;e[0]=v+b*u,e[4]=E*u-y,e[8]=c*p,e[1]=c*g,e[5]=c*_,e[9]=-u,e[2]=y*u-E,e[6]=b+v*u,e[10]=c*f}else if(t.order==="ZXY"){const v=f*_,y=f*g,E=p*_,b=p*g;e[0]=v-b*u,e[4]=-c*g,e[8]=E+y*u,e[1]=y+E*u,e[5]=c*_,e[9]=b-v*u,e[2]=-c*p,e[6]=u,e[10]=c*f}else if(t.order==="ZYX"){const v=c*_,y=c*g,E=u*_,b=u*g;e[0]=f*_,e[4]=E*p-y,e[8]=v*p+b,e[1]=f*g,e[5]=b*p+v,e[9]=y*p-E,e[2]=-p,e[6]=u*f,e[10]=c*f}else if(t.order==="YZX"){const v=c*f,y=c*p,E=u*f,b=u*p;e[0]=f*_,e[4]=b-v*g,e[8]=E*g+y,e[1]=g,e[5]=c*_,e[9]=-u*_,e[2]=-p*_,e[6]=y*g+E,e[10]=v-b*g}else if(t.order==="XZY"){const v=c*f,y=c*p,E=u*f,b=u*p;e[0]=f*_,e[4]=-g,e[8]=p*_,e[1]=v*g+b,e[5]=c*_,e[9]=y*g-E,e[2]=E*g-y,e[6]=u*_,e[10]=b*g+v}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wd,t,Ad)}lookAt(t,e,i){const o=this.elements;return sn.subVectors(t,e),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),ei.crossVectors(i,sn),ei.lengthSq()===0&&(Math.abs(i.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),ei.crossVectors(i,sn)),ei.normalize(),ys.crossVectors(sn,ei),o[0]=ei.x,o[4]=ys.x,o[8]=sn.x,o[1]=ei.y,o[5]=ys.y,o[9]=sn.y,o[2]=ei.z,o[6]=ys.z,o[10]=sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,o=e.elements,l=this.elements,c=i[0],u=i[4],f=i[8],p=i[12],_=i[1],g=i[5],v=i[9],y=i[13],E=i[2],b=i[6],x=i[10],m=i[14],D=i[3],R=i[7],C=i[11],W=i[15],U=o[0],N=o[4],B=o[8],A=o[12],w=o[1],O=o[5],K=o[9],j=o[13],et=o[2],at=o[6],tt=o[10],ct=o[14],V=o[3],yt=o[7],rt=o[11],_t=o[15];return l[0]=c*U+u*w+f*et+p*V,l[4]=c*N+u*O+f*at+p*yt,l[8]=c*B+u*K+f*tt+p*rt,l[12]=c*A+u*j+f*ct+p*_t,l[1]=_*U+g*w+v*et+y*V,l[5]=_*N+g*O+v*at+y*yt,l[9]=_*B+g*K+v*tt+y*rt,l[13]=_*A+g*j+v*ct+y*_t,l[2]=E*U+b*w+x*et+m*V,l[6]=E*N+b*O+x*at+m*yt,l[10]=E*B+b*K+x*tt+m*rt,l[14]=E*A+b*j+x*ct+m*_t,l[3]=D*U+R*w+C*et+W*V,l[7]=D*N+R*O+C*at+W*yt,l[11]=D*B+R*K+C*tt+W*rt,l[15]=D*A+R*j+C*ct+W*_t,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],o=t[8],l=t[12],c=t[1],u=t[5],f=t[9],p=t[13],_=t[2],g=t[6],v=t[10],y=t[14],E=t[3],b=t[7],x=t[11],m=t[15];return E*(+l*f*g-o*p*g-l*u*v+i*p*v+o*u*y-i*f*y)+b*(+e*f*y-e*p*v+l*c*v-o*c*y+o*p*_-l*f*_)+x*(+e*p*g-e*u*y-l*c*g+i*c*y+l*u*_-i*p*_)+m*(-o*u*_-e*f*g+e*u*v+o*c*g-i*c*v+i*f*_)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const o=this.elements;return t.isVector3?(o[12]=t.x,o[13]=t.y,o[14]=t.z):(o[12]=t,o[13]=e,o[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],o=t[2],l=t[3],c=t[4],u=t[5],f=t[6],p=t[7],_=t[8],g=t[9],v=t[10],y=t[11],E=t[12],b=t[13],x=t[14],m=t[15],D=g*x*p-b*v*p+b*f*y-u*x*y-g*f*m+u*v*m,R=E*v*p-_*x*p-E*f*y+c*x*y+_*f*m-c*v*m,C=_*b*p-E*g*p+E*u*y-c*b*y-_*u*m+c*g*m,W=E*g*f-_*b*f-E*u*v+c*b*v+_*u*x-c*g*x,U=e*D+i*R+o*C+l*W;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const N=1/U;return t[0]=D*N,t[1]=(b*v*l-g*x*l-b*o*y+i*x*y+g*o*m-i*v*m)*N,t[2]=(u*x*l-b*f*l+b*o*p-i*x*p-u*o*m+i*f*m)*N,t[3]=(g*f*l-u*v*l-g*o*p+i*v*p+u*o*y-i*f*y)*N,t[4]=R*N,t[5]=(_*x*l-E*v*l+E*o*y-e*x*y-_*o*m+e*v*m)*N,t[6]=(E*f*l-c*x*l-E*o*p+e*x*p+c*o*m-e*f*m)*N,t[7]=(c*v*l-_*f*l+_*o*p-e*v*p-c*o*y+e*f*y)*N,t[8]=C*N,t[9]=(E*g*l-_*b*l-E*i*y+e*b*y+_*i*m-e*g*m)*N,t[10]=(c*b*l-E*u*l+E*i*p-e*b*p-c*i*m+e*u*m)*N,t[11]=(_*u*l-c*g*l-_*i*p+e*g*p+c*i*y-e*u*y)*N,t[12]=W*N,t[13]=(_*b*o-E*g*o+E*i*v-e*b*v-_*i*x+e*g*x)*N,t[14]=(E*u*o-c*b*o-E*i*f+e*b*f+c*i*x-e*u*x)*N,t[15]=(c*g*o-_*u*o+_*i*f-e*g*f-c*i*v+e*u*v)*N,this}scale(t){const e=this.elements,i=t.x,o=t.y,l=t.z;return e[0]*=i,e[4]*=o,e[8]*=l,e[1]*=i,e[5]*=o,e[9]*=l,e[2]*=i,e[6]*=o,e[10]*=l,e[3]*=i,e[7]*=o,e[11]*=l,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],o=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,o))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),o=Math.sin(e),l=1-i,c=t.x,u=t.y,f=t.z,p=l*c,_=l*u;return this.set(p*c+i,p*u-o*f,p*f+o*u,0,p*u+o*f,_*u+i,_*f-o*c,0,p*f-o*u,_*f+o*c,l*f*f+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,o,l,c){return this.set(1,i,l,0,t,1,c,0,e,o,1,0,0,0,0,1),this}compose(t,e,i){const o=this.elements,l=e._x,c=e._y,u=e._z,f=e._w,p=l+l,_=c+c,g=u+u,v=l*p,y=l*_,E=l*g,b=c*_,x=c*g,m=u*g,D=f*p,R=f*_,C=f*g,W=i.x,U=i.y,N=i.z;return o[0]=(1-(b+m))*W,o[1]=(y+C)*W,o[2]=(E-R)*W,o[3]=0,o[4]=(y-C)*U,o[5]=(1-(v+m))*U,o[6]=(x+D)*U,o[7]=0,o[8]=(E+R)*N,o[9]=(x-D)*N,o[10]=(1-(v+b))*N,o[11]=0,o[12]=t.x,o[13]=t.y,o[14]=t.z,o[15]=1,this}decompose(t,e,i){const o=this.elements;let l=Zi.set(o[0],o[1],o[2]).length();const c=Zi.set(o[4],o[5],o[6]).length(),u=Zi.set(o[8],o[9],o[10]).length();this.determinant()<0&&(l=-l),t.x=o[12],t.y=o[13],t.z=o[14],xn.copy(this);const p=1/l,_=1/c,g=1/u;return xn.elements[0]*=p,xn.elements[1]*=p,xn.elements[2]*=p,xn.elements[4]*=_,xn.elements[5]*=_,xn.elements[6]*=_,xn.elements[8]*=g,xn.elements[9]*=g,xn.elements[10]*=g,e.setFromRotationMatrix(xn),i.x=l,i.y=c,i.z=u,this}makePerspective(t,e,i,o,l,c,u=Zn){const f=this.elements,p=2*l/(e-t),_=2*l/(i-o),g=(e+t)/(e-t),v=(i+o)/(i-o);let y,E;if(u===Zn)y=-(c+l)/(c-l),E=-2*c*l/(c-l);else if(u===Zs)y=-c/(c-l),E=-c*l/(c-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+u);return f[0]=p,f[4]=0,f[8]=g,f[12]=0,f[1]=0,f[5]=_,f[9]=v,f[13]=0,f[2]=0,f[6]=0,f[10]=y,f[14]=E,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(t,e,i,o,l,c,u=Zn){const f=this.elements,p=1/(e-t),_=1/(i-o),g=1/(c-l),v=(e+t)*p,y=(i+o)*_;let E,b;if(u===Zn)E=(c+l)*g,b=-2*g;else if(u===Zs)E=l*g,b=-1*g;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+u);return f[0]=2*p,f[4]=0,f[8]=0,f[12]=-v,f[1]=0,f[5]=2*_,f[9]=0,f[13]=-y,f[2]=0,f[6]=0,f[10]=b,f[14]=-E,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let o=0;o<16;o++)if(e[o]!==i[o])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Zi=new Z,xn=new we,wd=new Z(0,0,0),Ad=new Z(1,1,1),ei=new Z,ys=new Z,sn=new Z,gc=new we,vc=new Yr;class Dn{constructor(t=0,e=0,i=0,o=Dn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=o}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,o=this._order){return this._x=t,this._y=e,this._z=i,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const o=t.elements,l=o[0],c=o[4],u=o[8],f=o[1],p=o[5],_=o[9],g=o[2],v=o[6],y=o[10];switch(e){case"XYZ":this._y=Math.asin(en(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-_,y),this._z=Math.atan2(-c,l)):(this._x=Math.atan2(v,p),this._z=0);break;case"YXZ":this._x=Math.asin(-en(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(u,y),this._z=Math.atan2(f,p)):(this._y=Math.atan2(-g,l),this._z=0);break;case"ZXY":this._x=Math.asin(en(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-g,y),this._z=Math.atan2(-c,p)):(this._y=0,this._z=Math.atan2(f,l));break;case"ZYX":this._y=Math.asin(-en(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(v,y),this._z=Math.atan2(f,l)):(this._x=0,this._z=Math.atan2(-c,p));break;case"YZX":this._z=Math.asin(en(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-_,p),this._y=Math.atan2(-g,l)):(this._x=0,this._y=Math.atan2(u,y));break;case"XZY":this._z=Math.asin(-en(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(v,p),this._y=Math.atan2(u,l)):(this._x=Math.atan2(-_,y),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return gc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return vc.setFromEuler(this),this.setFromQuaternion(vc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Dn.DEFAULT_ORDER="XYZ";class Uh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Cd=0;const xc=new Z,qi=new Yr,Hn=new we,Ms=new Z,Nr=new Z,Pd=new Z,Rd=new Yr,yc=new Z(1,0,0),Mc=new Z(0,1,0),Sc=new Z(0,0,1),Ec={type:"added"},Ld={type:"removed"},Yi={type:"childadded",child:null},zo={type:"childremoved",child:null};class Be extends gr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Be.DEFAULT_UP.clone();const t=new Z,e=new Dn,i=new Yr,o=new Z(1,1,1);function l(){i.setFromEuler(e,!1)}function c(){e.setFromQuaternion(i,void 0,!1)}e._onChange(l),i._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new we},normalMatrix:{value:new jt}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=Be.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Uh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qi.setFromAxisAngle(t,e),this.quaternion.multiply(qi),this}rotateOnWorldAxis(t,e){return qi.setFromAxisAngle(t,e),this.quaternion.premultiply(qi),this}rotateX(t){return this.rotateOnAxis(yc,t)}rotateY(t){return this.rotateOnAxis(Mc,t)}rotateZ(t){return this.rotateOnAxis(Sc,t)}translateOnAxis(t,e){return xc.copy(t).applyQuaternion(this.quaternion),this.position.add(xc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yc,t)}translateY(t){return this.translateOnAxis(Mc,t)}translateZ(t){return this.translateOnAxis(Sc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ms.copy(t):Ms.set(t,e,i);const o=this.parent;this.updateWorldMatrix(!0,!1),Nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(Nr,Ms,this.up):Hn.lookAt(Ms,Nr,this.up),this.quaternion.setFromRotationMatrix(Hn),o&&(Hn.extractRotation(o.matrixWorld),qi.setFromRotationMatrix(Hn),this.quaternion.premultiply(qi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ec),Yi.child=t,this.dispatchEvent(Yi),Yi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ld),zo.child=t,this.dispatchEvent(zo),zo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ec),Yi.child=t,this.dispatchEvent(Yi),Yi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,o=this.children.length;i<o;i++){const c=this.children[i].getObjectByProperty(t,e);if(c!==void 0)return c}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const o=this.children;for(let l=0,c=o.length;l<c;l++)o[l].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,t,Pd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,Rd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,o=e.length;i<o;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,o=e.length;i<o;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,o=e.length;i<o;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const o=this.children;for(let l=0,c=o.length;l<c;l++)o[l].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(u=>({boxInitialized:u.boxInitialized,boxMin:u.box.min.toArray(),boxMax:u.box.max.toArray(),sphereInitialized:u.sphereInitialized,sphereRadius:u.sphere.radius,sphereCenter:u.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function l(u,f){return u[f.uuid]===void 0&&(u[f.uuid]=f.toJSON(t)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(t.geometries,this.geometry);const u=this.geometry.parameters;if(u!==void 0&&u.shapes!==void 0){const f=u.shapes;if(Array.isArray(f))for(let p=0,_=f.length;p<_;p++){const g=f[p];l(t.shapes,g)}else l(t.shapes,f)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(t.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const u=[];for(let f=0,p=this.material.length;f<p;f++)u.push(l(t.materials,this.material[f]));o.material=u}else o.material=l(t.materials,this.material);if(this.children.length>0){o.children=[];for(let u=0;u<this.children.length;u++)o.children.push(this.children[u].toJSON(t).object)}if(this.animations.length>0){o.animations=[];for(let u=0;u<this.animations.length;u++){const f=this.animations[u];o.animations.push(l(t.animations,f))}}if(e){const u=c(t.geometries),f=c(t.materials),p=c(t.textures),_=c(t.images),g=c(t.shapes),v=c(t.skeletons),y=c(t.animations),E=c(t.nodes);u.length>0&&(i.geometries=u),f.length>0&&(i.materials=f),p.length>0&&(i.textures=p),_.length>0&&(i.images=_),g.length>0&&(i.shapes=g),v.length>0&&(i.skeletons=v),y.length>0&&(i.animations=y),E.length>0&&(i.nodes=E)}return i.object=o,i;function c(u){const f=[];for(const p in u){const _=u[p];delete _.metadata,f.push(_)}return f}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const o=t.children[i];this.add(o.clone())}return this}}Be.DEFAULT_UP=new Z(0,1,0);Be.DEFAULT_MATRIX_AUTO_UPDATE=!0;Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const yn=new Z,Vn=new Z,ko=new Z,Gn=new Z,$i=new Z,Ki=new Z,Tc=new Z,Ho=new Z,Vo=new Z,Go=new Z,Wo=new Ae,Xo=new Ae,Zo=new Ae;class fn{constructor(t=new Z,e=new Z,i=new Z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,o){o.subVectors(i,e),yn.subVectors(t,e),o.cross(yn);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(t,e,i,o,l){yn.subVectors(o,e),Vn.subVectors(i,e),ko.subVectors(t,e);const c=yn.dot(yn),u=yn.dot(Vn),f=yn.dot(ko),p=Vn.dot(Vn),_=Vn.dot(ko),g=c*p-u*u;if(g===0)return l.set(0,0,0),null;const v=1/g,y=(p*f-u*_)*v,E=(c*_-u*f)*v;return l.set(1-y-E,E,y)}static containsPoint(t,e,i,o){return this.getBarycoord(t,e,i,o,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(t,e,i,o,l,c,u,f){return this.getBarycoord(t,e,i,o,Gn)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(l,Gn.x),f.addScaledVector(c,Gn.y),f.addScaledVector(u,Gn.z),f)}static getInterpolatedAttribute(t,e,i,o,l,c){return Wo.setScalar(0),Xo.setScalar(0),Zo.setScalar(0),Wo.fromBufferAttribute(t,e),Xo.fromBufferAttribute(t,i),Zo.fromBufferAttribute(t,o),c.setScalar(0),c.addScaledVector(Wo,l.x),c.addScaledVector(Xo,l.y),c.addScaledVector(Zo,l.z),c}static isFrontFacing(t,e,i,o){return yn.subVectors(i,e),Vn.subVectors(t,e),yn.cross(Vn).dot(o)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,o){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[o]),this}setFromAttributeAndIndices(t,e,i,o){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,o),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yn.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),yn.cross(Vn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return fn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return fn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,o,l){return fn.getInterpolation(t,this.a,this.b,this.c,e,i,o,l)}containsPoint(t){return fn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return fn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,o=this.b,l=this.c;let c,u;$i.subVectors(o,i),Ki.subVectors(l,i),Ho.subVectors(t,i);const f=$i.dot(Ho),p=Ki.dot(Ho);if(f<=0&&p<=0)return e.copy(i);Vo.subVectors(t,o);const _=$i.dot(Vo),g=Ki.dot(Vo);if(_>=0&&g<=_)return e.copy(o);const v=f*g-_*p;if(v<=0&&f>=0&&_<=0)return c=f/(f-_),e.copy(i).addScaledVector($i,c);Go.subVectors(t,l);const y=$i.dot(Go),E=Ki.dot(Go);if(E>=0&&y<=E)return e.copy(l);const b=y*p-f*E;if(b<=0&&p>=0&&E<=0)return u=p/(p-E),e.copy(i).addScaledVector(Ki,u);const x=_*E-y*g;if(x<=0&&g-_>=0&&y-E>=0)return Tc.subVectors(l,o),u=(g-_)/(g-_+(y-E)),e.copy(o).addScaledVector(Tc,u);const m=1/(x+b+v);return c=b*m,u=v*m,e.copy(i).addScaledVector($i,c).addScaledVector(Ki,u)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Nh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},Ss={h:0,s:0,l:0};function qo(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class le{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const o=t;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.toWorkingColorSpace(this,e),this}setRGB(t,e,i,o=he.workingColorSpace){return this.r=t,this.g=e,this.b=i,he.toWorkingColorSpace(this,o),this}setHSL(t,e,i,o=he.workingColorSpace){if(t=pd(t,1),e=en(e,0,1),i=en(i,0,1),e===0)this.r=this.g=this.b=i;else{const l=i<=.5?i*(1+e):i+e-i*e,c=2*i-l;this.r=qo(c,l,t+1/3),this.g=qo(c,l,t),this.b=qo(c,l,t-1/3)}return he.toWorkingColorSpace(this,o),this}setStyle(t,e=hn){function i(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(t)){let l;const c=o[1],u=o[2];switch(c){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return i(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,e);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return i(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,e);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return i(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(t)){const l=o[1],c=l.length;if(c===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,e);if(c===6)return this.setHex(parseInt(l,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=hn){const i=Nh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qn(t.r),this.g=qn(t.g),this.b=qn(t.b),this}copyLinearToSRGB(t){return this.r=lr(t.r),this.g=lr(t.g),this.b=lr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hn){return he.fromWorkingColorSpace(Ve.copy(this),t),Math.round(en(Ve.r*255,0,255))*65536+Math.round(en(Ve.g*255,0,255))*256+Math.round(en(Ve.b*255,0,255))}getHexString(t=hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.fromWorkingColorSpace(Ve.copy(this),e);const i=Ve.r,o=Ve.g,l=Ve.b,c=Math.max(i,o,l),u=Math.min(i,o,l);let f,p;const _=(u+c)/2;if(u===c)f=0,p=0;else{const g=c-u;switch(p=_<=.5?g/(c+u):g/(2-c-u),c){case i:f=(o-l)/g+(o<l?6:0);break;case o:f=(l-i)/g+2;break;case l:f=(i-o)/g+4;break}f/=6}return t.h=f,t.s=p,t.l=_,t}getRGB(t,e=he.workingColorSpace){return he.fromWorkingColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=hn){he.fromWorkingColorSpace(Ve.copy(this),t);const e=Ve.r,i=Ve.g,o=Ve.b;return t!==hn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(o*255)})`}offsetHSL(t,e,i){return this.getHSL(ni),this.setHSL(ni.h+t,ni.s+e,ni.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ni),t.getHSL(Ss);const i=Ro(ni.h,Ss.h,e),o=Ro(ni.s,Ss.s,e),l=Ro(ni.l,Ss.l,e);return this.setHSL(i,o,l),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,o=this.b,l=t.elements;return this.r=l[0]*e+l[3]*i+l[6]*o,this.g=l[1]*e+l[4]*i+l[7]*o,this.b=l[2]*e+l[5]*i+l[8]*o,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ve=new le;le.NAMES=Nh;let Id=0;class vr extends gr{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=ai(),this.name="",this.blending=or,this.side=li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=la,this.blendDst=ca,this.blendEquation=bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new le(0,0,0),this.blendAlpha=0,this.depthFunc=hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hi,this.stencilZFail=Hi,this.stencilZPass=Hi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const o=this[e];if(o===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(i):o&&o.isVector3&&i&&i.isVector3?o.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==or&&(i.blending=this.blending),this.side!==li&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==la&&(i.blendSrc=this.blendSrc),this.blendDst!==ca&&(i.blendDst=this.blendDst),this.blendEquation!==bi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==hr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==lc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Hi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Hi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function o(l){const c=[];for(const u in l){const f=l[u];delete f.metadata,c.push(f)}return c}if(e){const l=o(t.textures),c=o(t.images);l.length>0&&(i.textures=l),c.length>0&&(i.images=c)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const o=e.length;i=new Array(o);for(let l=0;l!==o;++l)i[l]=e[l].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ys extends vr{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=gh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Re=new Z,Es=new ie;class En{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=qa,this.updateRanges=[],this.gpuType=Xn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[t+o]=e.array[i+o];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Es.fromBufferAttribute(this,e),Es.applyMatrix3(t),this.setXY(e,Es.x,Es.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ln(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ge(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ln(e,this.array)),e}setX(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ln(e,this.array)),e}setY(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ln(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ln(e,this.array)),e}setW(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),i=ge(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,o){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),i=ge(i,this.array),o=ge(o,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=o,this}setXYZW(t,e,i,o,l){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),i=ge(i,this.array),o=ge(o,this.array),l=ge(l,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=o,this.array[t+3]=l,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==qa&&(t.usage=this.usage),t}}class Oh extends En{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Fh extends En{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Ke extends En{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Dd=0;const cn=new we,Yo=new Be,ji=new Z,on=new $r,Or=new $r,Fe=new Z;class Tn extends gr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Lh(t)?Fh:Oh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const l=new jt().getNormalMatrix(t);i.applyNormalMatrix(l),i.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return cn.makeRotationFromQuaternion(t),this.applyMatrix4(cn),this}rotateX(t){return cn.makeRotationX(t),this.applyMatrix4(cn),this}rotateY(t){return cn.makeRotationY(t),this.applyMatrix4(cn),this}rotateZ(t){return cn.makeRotationZ(t),this.applyMatrix4(cn),this}translate(t,e,i){return cn.makeTranslation(t,e,i),this.applyMatrix4(cn),this}scale(t,e,i){return cn.makeScale(t,e,i),this.applyMatrix4(cn),this}lookAt(t){return Yo.lookAt(t),Yo.updateMatrix(),this.applyMatrix4(Yo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ji).negate(),this.translate(ji.x,ji.y,ji.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];i.push(c.x,c.y,c.z||0)}this.setAttribute("position",new Ke(i,3))}else{for(let i=0,o=e.count;i<o;i++){const l=t[i];e.setXYZ(i,l.x,l.y,l.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $r);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,o=e.length;i<o;i++){const l=e[i];on.setFromBufferAttribute(l),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ll);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){const i=this.boundingSphere.center;if(on.setFromBufferAttribute(t),e)for(let l=0,c=e.length;l<c;l++){const u=e[l];Or.setFromBufferAttribute(u),this.morphTargetsRelative?(Fe.addVectors(on.min,Or.min),on.expandByPoint(Fe),Fe.addVectors(on.max,Or.max),on.expandByPoint(Fe)):(on.expandByPoint(Or.min),on.expandByPoint(Or.max))}on.getCenter(i);let o=0;for(let l=0,c=t.count;l<c;l++)Fe.fromBufferAttribute(t,l),o=Math.max(o,i.distanceToSquared(Fe));if(e)for(let l=0,c=e.length;l<c;l++){const u=e[l],f=this.morphTargetsRelative;for(let p=0,_=u.count;p<_;p++)Fe.fromBufferAttribute(u,p),f&&(ji.fromBufferAttribute(t,p),Fe.add(ji)),o=Math.max(o,i.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,o=e.normal,l=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new En(new Float32Array(4*i.count),4));const c=this.getAttribute("tangent"),u=[],f=[];for(let B=0;B<i.count;B++)u[B]=new Z,f[B]=new Z;const p=new Z,_=new Z,g=new Z,v=new ie,y=new ie,E=new ie,b=new Z,x=new Z;function m(B,A,w){p.fromBufferAttribute(i,B),_.fromBufferAttribute(i,A),g.fromBufferAttribute(i,w),v.fromBufferAttribute(l,B),y.fromBufferAttribute(l,A),E.fromBufferAttribute(l,w),_.sub(p),g.sub(p),y.sub(v),E.sub(v);const O=1/(y.x*E.y-E.x*y.y);isFinite(O)&&(b.copy(_).multiplyScalar(E.y).addScaledVector(g,-y.y).multiplyScalar(O),x.copy(g).multiplyScalar(y.x).addScaledVector(_,-E.x).multiplyScalar(O),u[B].add(b),u[A].add(b),u[w].add(b),f[B].add(x),f[A].add(x),f[w].add(x))}let D=this.groups;D.length===0&&(D=[{start:0,count:t.count}]);for(let B=0,A=D.length;B<A;++B){const w=D[B],O=w.start,K=w.count;for(let j=O,et=O+K;j<et;j+=3)m(t.getX(j+0),t.getX(j+1),t.getX(j+2))}const R=new Z,C=new Z,W=new Z,U=new Z;function N(B){W.fromBufferAttribute(o,B),U.copy(W);const A=u[B];R.copy(A),R.sub(W.multiplyScalar(W.dot(A))).normalize(),C.crossVectors(U,A);const O=C.dot(f[B])<0?-1:1;c.setXYZW(B,R.x,R.y,R.z,O)}for(let B=0,A=D.length;B<A;++B){const w=D[B],O=w.start,K=w.count;for(let j=O,et=O+K;j<et;j+=3)N(t.getX(j+0)),N(t.getX(j+1)),N(t.getX(j+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new En(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let v=0,y=i.count;v<y;v++)i.setXYZ(v,0,0,0);const o=new Z,l=new Z,c=new Z,u=new Z,f=new Z,p=new Z,_=new Z,g=new Z;if(t)for(let v=0,y=t.count;v<y;v+=3){const E=t.getX(v+0),b=t.getX(v+1),x=t.getX(v+2);o.fromBufferAttribute(e,E),l.fromBufferAttribute(e,b),c.fromBufferAttribute(e,x),_.subVectors(c,l),g.subVectors(o,l),_.cross(g),u.fromBufferAttribute(i,E),f.fromBufferAttribute(i,b),p.fromBufferAttribute(i,x),u.add(_),f.add(_),p.add(_),i.setXYZ(E,u.x,u.y,u.z),i.setXYZ(b,f.x,f.y,f.z),i.setXYZ(x,p.x,p.y,p.z)}else for(let v=0,y=e.count;v<y;v+=3)o.fromBufferAttribute(e,v+0),l.fromBufferAttribute(e,v+1),c.fromBufferAttribute(e,v+2),_.subVectors(c,l),g.subVectors(o,l),_.cross(g),i.setXYZ(v+0,_.x,_.y,_.z),i.setXYZ(v+1,_.x,_.y,_.z),i.setXYZ(v+2,_.x,_.y,_.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(u,f){const p=u.array,_=u.itemSize,g=u.normalized,v=new p.constructor(f.length*_);let y=0,E=0;for(let b=0,x=f.length;b<x;b++){u.isInterleavedBufferAttribute?y=f[b]*u.data.stride+u.offset:y=f[b]*_;for(let m=0;m<_;m++)v[E++]=p[y++]}return new En(v,_,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Tn,i=this.index.array,o=this.attributes;for(const u in o){const f=o[u],p=t(f,i);e.setAttribute(u,p)}const l=this.morphAttributes;for(const u in l){const f=[],p=l[u];for(let _=0,g=p.length;_<g;_++){const v=p[_],y=t(v,i);f.push(y)}e.morphAttributes[u]=f}e.morphTargetsRelative=this.morphTargetsRelative;const c=this.groups;for(let u=0,f=c.length;u<f;u++){const p=c[u];e.addGroup(p.start,p.count,p.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const f=this.parameters;for(const p in f)f[p]!==void 0&&(t[p]=f[p]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const f in i){const p=i[f];t.data.attributes[f]=p.toJSON(t.data)}const o={};let l=!1;for(const f in this.morphAttributes){const p=this.morphAttributes[f],_=[];for(let g=0,v=p.length;g<v;g++){const y=p[g];_.push(y.toJSON(t.data))}_.length>0&&(o[f]=_,l=!0)}l&&(t.data.morphAttributes=o,t.data.morphTargetsRelative=this.morphTargetsRelative);const c=this.groups;c.length>0&&(t.data.groups=JSON.parse(JSON.stringify(c)));const u=this.boundingSphere;return u!==null&&(t.data.boundingSphere={center:u.center.toArray(),radius:u.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const o=t.attributes;for(const p in o){const _=o[p];this.setAttribute(p,_.clone(e))}const l=t.morphAttributes;for(const p in l){const _=[],g=l[p];for(let v=0,y=g.length;v<y;v++)_.push(g[v].clone(e));this.morphAttributes[p]=_}this.morphTargetsRelative=t.morphTargetsRelative;const c=t.groups;for(let p=0,_=c.length;p<_;p++){const g=c[p];this.addGroup(g.start,g.count,g.materialIndex)}const u=t.boundingBox;u!==null&&(this.boundingBox=u.clone());const f=t.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const bc=new we,vi=new bd,Ts=new ll,wc=new Z,bs=new Z,ws=new Z,As=new Z,$o=new Z,Cs=new Z,Ac=new Z,Ps=new Z;class dn extends Be{constructor(t=new Tn,e=new Ys){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const o=e[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,c=o.length;l<c;l++){const u=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=l}}}}getVertexPosition(t,e){const i=this.geometry,o=i.attributes.position,l=i.morphAttributes.position,c=i.morphTargetsRelative;e.fromBufferAttribute(o,t);const u=this.morphTargetInfluences;if(l&&u){Cs.set(0,0,0);for(let f=0,p=l.length;f<p;f++){const _=u[f],g=l[f];_!==0&&($o.fromBufferAttribute(g,t),c?Cs.addScaledVector($o,_):Cs.addScaledVector($o.sub(e),_))}e.add(Cs)}return e}raycast(t,e){const i=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ts.copy(i.boundingSphere),Ts.applyMatrix4(l),vi.copy(t.ray).recast(t.near),!(Ts.containsPoint(vi.origin)===!1&&(vi.intersectSphere(Ts,wc)===null||vi.origin.distanceToSquared(wc)>(t.far-t.near)**2))&&(bc.copy(l).invert(),vi.copy(t.ray).applyMatrix4(bc),!(i.boundingBox!==null&&vi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,vi)))}_computeIntersections(t,e,i){let o;const l=this.geometry,c=this.material,u=l.index,f=l.attributes.position,p=l.attributes.uv,_=l.attributes.uv1,g=l.attributes.normal,v=l.groups,y=l.drawRange;if(u!==null)if(Array.isArray(c))for(let E=0,b=v.length;E<b;E++){const x=v[E],m=c[x.materialIndex],D=Math.max(x.start,y.start),R=Math.min(u.count,Math.min(x.start+x.count,y.start+y.count));for(let C=D,W=R;C<W;C+=3){const U=u.getX(C),N=u.getX(C+1),B=u.getX(C+2);o=Rs(this,m,t,i,p,_,g,U,N,B),o&&(o.faceIndex=Math.floor(C/3),o.face.materialIndex=x.materialIndex,e.push(o))}}else{const E=Math.max(0,y.start),b=Math.min(u.count,y.start+y.count);for(let x=E,m=b;x<m;x+=3){const D=u.getX(x),R=u.getX(x+1),C=u.getX(x+2);o=Rs(this,c,t,i,p,_,g,D,R,C),o&&(o.faceIndex=Math.floor(x/3),e.push(o))}}else if(f!==void 0)if(Array.isArray(c))for(let E=0,b=v.length;E<b;E++){const x=v[E],m=c[x.materialIndex],D=Math.max(x.start,y.start),R=Math.min(f.count,Math.min(x.start+x.count,y.start+y.count));for(let C=D,W=R;C<W;C+=3){const U=C,N=C+1,B=C+2;o=Rs(this,m,t,i,p,_,g,U,N,B),o&&(o.faceIndex=Math.floor(C/3),o.face.materialIndex=x.materialIndex,e.push(o))}}else{const E=Math.max(0,y.start),b=Math.min(f.count,y.start+y.count);for(let x=E,m=b;x<m;x+=3){const D=x,R=x+1,C=x+2;o=Rs(this,c,t,i,p,_,g,D,R,C),o&&(o.faceIndex=Math.floor(x/3),e.push(o))}}}}function Ud(s,t,e,i,o,l,c,u){let f;if(t.side===nn?f=i.intersectTriangle(c,l,o,!0,u):f=i.intersectTriangle(o,l,c,t.side===li,u),f===null)return null;Ps.copy(u),Ps.applyMatrix4(s.matrixWorld);const p=e.ray.origin.distanceTo(Ps);return p<e.near||p>e.far?null:{distance:p,point:Ps.clone(),object:s}}function Rs(s,t,e,i,o,l,c,u,f,p){s.getVertexPosition(u,bs),s.getVertexPosition(f,ws),s.getVertexPosition(p,As);const _=Ud(s,t,e,i,bs,ws,As,Ac);if(_){const g=new Z;fn.getBarycoord(Ac,bs,ws,As,g),o&&(_.uv=fn.getInterpolatedAttribute(o,u,f,p,g,new ie)),l&&(_.uv1=fn.getInterpolatedAttribute(l,u,f,p,g,new ie)),c&&(_.normal=fn.getInterpolatedAttribute(c,u,f,p,g,new Z),_.normal.dot(i.direction)>0&&_.normal.multiplyScalar(-1));const v={a:u,b:f,c:p,normal:new Z,materialIndex:0};fn.getNormal(bs,ws,As,v.normal),_.face=v,_.barycoord=g}return _}class Kr extends Tn{constructor(t=1,e=1,i=1,o=1,l=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:o,heightSegments:l,depthSegments:c};const u=this;o=Math.floor(o),l=Math.floor(l),c=Math.floor(c);const f=[],p=[],_=[],g=[];let v=0,y=0;E("z","y","x",-1,-1,i,e,t,c,l,0),E("z","y","x",1,-1,i,e,-t,c,l,1),E("x","z","y",1,1,t,i,e,o,c,2),E("x","z","y",1,-1,t,i,-e,o,c,3),E("x","y","z",1,-1,t,e,i,o,l,4),E("x","y","z",-1,-1,t,e,-i,o,l,5),this.setIndex(f),this.setAttribute("position",new Ke(p,3)),this.setAttribute("normal",new Ke(_,3)),this.setAttribute("uv",new Ke(g,2));function E(b,x,m,D,R,C,W,U,N,B,A){const w=C/N,O=W/B,K=C/2,j=W/2,et=U/2,at=N+1,tt=B+1;let ct=0,V=0;const yt=new Z;for(let rt=0;rt<tt;rt++){const _t=rt*O-j;for(let zt=0;zt<at;zt++){const Yt=zt*w-K;yt[b]=Yt*D,yt[x]=_t*R,yt[m]=et,p.push(yt.x,yt.y,yt.z),yt[b]=0,yt[x]=0,yt[m]=U>0?1:-1,_.push(yt.x,yt.y,yt.z),g.push(zt/N),g.push(1-rt/B),ct+=1}}for(let rt=0;rt<B;rt++)for(let _t=0;_t<N;_t++){const zt=v+_t+at*rt,Yt=v+_t+at*(rt+1),J=v+(_t+1)+at*(rt+1),it=v+(_t+1)+at*rt;f.push(zt,Yt,it),f.push(Yt,J,it),V+=6}u.addGroup(y,V,A),y+=V,v+=ct}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kr(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function mr(s){const t={};for(const e in s){t[e]={};for(const i in s[e]){const o=s[e][i];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=o.clone():Array.isArray(o)?t[e][i]=o.slice():t[e][i]=o}}return t}function Ye(s){const t={};for(let e=0;e<s.length;e++){const i=mr(s[e]);for(const o in i)t[o]=i[o]}return t}function Nd(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Bh(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}const Od={clone:mr,merge:Ye};var Fd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ci extends vr{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fd,this.fragmentShader=Bd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=mr(t.uniforms),this.uniformsGroups=Nd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const o in this.uniforms){const c=this.uniforms[o].value;c&&c.isTexture?e.uniforms[o]={type:"t",value:c.toJSON(t).uuid}:c&&c.isColor?e.uniforms[o]={type:"c",value:c.getHex()}:c&&c.isVector2?e.uniforms[o]={type:"v2",value:c.toArray()}:c&&c.isVector3?e.uniforms[o]={type:"v3",value:c.toArray()}:c&&c.isVector4?e.uniforms[o]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?e.uniforms[o]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?e.uniforms[o]={type:"m4",value:c.toArray()}:e.uniforms[o]={value:c}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const o in this.extensions)this.extensions[o]===!0&&(i[o]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class zh extends Be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=Zn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ii=new Z,Cc=new ie,Pc=new ie;class un extends zh{constructor(t=50,e=1,i=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=o,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ya*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Po*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ya*2*Math.atan(Math.tan(Po*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ii.x,ii.y).multiplyScalar(-t/ii.z),ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ii.x,ii.y).multiplyScalar(-t/ii.z)}getViewSize(t,e){return this.getViewBounds(t,Cc,Pc),e.subVectors(Pc,Cc)}setViewOffset(t,e,i,o,l,c){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=o,this.view.width=l,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Po*.5*this.fov)/this.zoom,i=2*e,o=this.aspect*i,l=-.5*o;const c=this.view;if(this.view!==null&&this.view.enabled){const f=c.fullWidth,p=c.fullHeight;l+=c.offsetX*o/f,e-=c.offsetY*i/p,o*=c.width/f,i*=c.height/p}const u=this.filmOffset;u!==0&&(l+=t*u/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ji=-90,Qi=1;class zd extends Be{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new un(Ji,Qi,t,e);o.layers=this.layers,this.add(o);const l=new un(Ji,Qi,t,e);l.layers=this.layers,this.add(l);const c=new un(Ji,Qi,t,e);c.layers=this.layers,this.add(c);const u=new un(Ji,Qi,t,e);u.layers=this.layers,this.add(u);const f=new un(Ji,Qi,t,e);f.layers=this.layers,this.add(f);const p=new un(Ji,Qi,t,e);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,o,l,c,u,f]=e;for(const p of e)this.remove(p);if(t===Zn)i.up.set(0,1,0),i.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),u.up.set(0,1,0),u.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(t===Zs)i.up.set(0,-1,0),i.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),u.up.set(0,-1,0),u.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const p of e)this.add(p),p.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:o}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[l,c,u,f,p,_]=this.children,g=t.getRenderTarget(),v=t.getActiveCubeFace(),y=t.getActiveMipmapLevel(),E=t.xr.enabled;t.xr.enabled=!1;const b=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,o),t.render(e,l),t.setRenderTarget(i,1,o),t.render(e,c),t.setRenderTarget(i,2,o),t.render(e,u),t.setRenderTarget(i,3,o),t.render(e,f),t.setRenderTarget(i,4,o),t.render(e,p),i.texture.generateMipmaps=b,t.setRenderTarget(i,5,o),t.render(e,_),t.setRenderTarget(g,v,y),t.xr.enabled=E,i.texture.needsPMREMUpdate=!0}}class kh extends $e{constructor(t,e,i,o,l,c,u,f,p,_){t=t!==void 0?t:[],e=e!==void 0?e:ur,super(t,e,i,o,l,c,u,f,p,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class kd extends Li{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},o=[i,i,i,i,i,i];this.texture=new kh(o,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:In}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},o=new Kr(5,5,5),l=new ci({name:"CubemapFromEquirect",uniforms:mr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:nn,blending:si});l.uniforms.tEquirect.value=e;const c=new dn(o,l),u=e.minFilter;return e.minFilter===Pi&&(e.minFilter=In),new zd(1,10,this).update(t,c),e.minFilter=u,c.geometry.dispose(),c.material.dispose(),this}clear(t,e,i,o){const l=t.getRenderTarget();for(let c=0;c<6;c++)t.setRenderTarget(this,c),t.clear(e,i,o);t.setRenderTarget(l)}}const Ko=new Z,Hd=new Z,Vd=new jt;class Ei{constructor(t=new Z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,o){return this.normal.set(t,e,i),this.constant=o,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const o=Ko.subVectors(i,e).cross(Hd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(o,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Ko),o=this.normal.dot(i);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const l=-(t.start.dot(this.normal)+this.constant)/o;return l<0||l>1?null:e.copy(t.start).addScaledVector(i,l)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Vd.getNormalMatrix(t),o=this.coplanarPoint(Ko).applyMatrix4(t),l=this.normal.applyMatrix3(i).normalize();return this.constant=-o.dot(l),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const xi=new ll,Ls=new Z;class cl{constructor(t=new Ei,e=new Ei,i=new Ei,o=new Ei,l=new Ei,c=new Ei){this.planes=[t,e,i,o,l,c]}set(t,e,i,o,l,c){const u=this.planes;return u[0].copy(t),u[1].copy(e),u[2].copy(i),u[3].copy(o),u[4].copy(l),u[5].copy(c),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Zn){const i=this.planes,o=t.elements,l=o[0],c=o[1],u=o[2],f=o[3],p=o[4],_=o[5],g=o[6],v=o[7],y=o[8],E=o[9],b=o[10],x=o[11],m=o[12],D=o[13],R=o[14],C=o[15];if(i[0].setComponents(f-l,v-p,x-y,C-m).normalize(),i[1].setComponents(f+l,v+p,x+y,C+m).normalize(),i[2].setComponents(f+c,v+_,x+E,C+D).normalize(),i[3].setComponents(f-c,v-_,x-E,C-D).normalize(),i[4].setComponents(f-u,v-g,x-b,C-R).normalize(),e===Zn)i[5].setComponents(f+u,v+g,x+b,C+R).normalize();else if(e===Zs)i[5].setComponents(u,g,b,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xi)}intersectsSprite(t){return xi.center.set(0,0,0),xi.radius=.7071067811865476,xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(xi)}intersectsSphere(t){const e=this.planes,i=t.center,o=-t.radius;for(let l=0;l<6;l++)if(e[l].distanceToPoint(i)<o)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const o=e[i];if(Ls.x=o.normal.x>0?t.max.x:t.min.x,Ls.y=o.normal.y>0?t.max.y:t.min.y,Ls.z=o.normal.z>0?t.max.z:t.min.z,o.distanceToPoint(Ls)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Hh(){let s=null,t=!1,e=null,i=null;function o(l,c){e(l,c),i=s.requestAnimationFrame(o)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(o),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(l){e=l},setContext:function(l){s=l}}}function Gd(s){const t=new WeakMap;function e(u,f){const p=u.array,_=u.usage,g=p.byteLength,v=s.createBuffer();s.bindBuffer(f,v),s.bufferData(f,p,_),u.onUploadCallback();let y;if(p instanceof Float32Array)y=s.FLOAT;else if(p instanceof Uint16Array)u.isFloat16BufferAttribute?y=s.HALF_FLOAT:y=s.UNSIGNED_SHORT;else if(p instanceof Int16Array)y=s.SHORT;else if(p instanceof Uint32Array)y=s.UNSIGNED_INT;else if(p instanceof Int32Array)y=s.INT;else if(p instanceof Int8Array)y=s.BYTE;else if(p instanceof Uint8Array)y=s.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)y=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:v,type:y,bytesPerElement:p.BYTES_PER_ELEMENT,version:u.version,size:g}}function i(u,f,p){const _=f.array,g=f.updateRanges;if(s.bindBuffer(p,u),g.length===0)s.bufferSubData(p,0,_);else{g.sort((y,E)=>y.start-E.start);let v=0;for(let y=1;y<g.length;y++){const E=g[v],b=g[y];b.start<=E.start+E.count+1?E.count=Math.max(E.count,b.start+b.count-E.start):(++v,g[v]=b)}g.length=v+1;for(let y=0,E=g.length;y<E;y++){const b=g[y];s.bufferSubData(p,b.start*_.BYTES_PER_ELEMENT,_,b.start,b.count)}f.clearUpdateRanges()}f.onUploadCallback()}function o(u){return u.isInterleavedBufferAttribute&&(u=u.data),t.get(u)}function l(u){u.isInterleavedBufferAttribute&&(u=u.data);const f=t.get(u);f&&(s.deleteBuffer(f.buffer),t.delete(u))}function c(u,f){if(u.isInterleavedBufferAttribute&&(u=u.data),u.isGLBufferAttribute){const _=t.get(u);(!_||_.version<u.version)&&t.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}const p=t.get(u);if(p===void 0)t.set(u,e(u,f));else if(p.version<u.version){if(p.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(p.buffer,u,f),p.version=u.version}}return{get:o,remove:l,update:c}}class eo extends Tn{constructor(t=1,e=1,i=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:o};const l=t/2,c=e/2,u=Math.floor(i),f=Math.floor(o),p=u+1,_=f+1,g=t/u,v=e/f,y=[],E=[],b=[],x=[];for(let m=0;m<_;m++){const D=m*v-c;for(let R=0;R<p;R++){const C=R*g-l;E.push(C,-D,0),b.push(0,0,1),x.push(R/u),x.push(1-m/f)}}for(let m=0;m<f;m++)for(let D=0;D<u;D++){const R=D+p*m,C=D+p*(m+1),W=D+1+p*(m+1),U=D+1+p*m;y.push(R,C,U),y.push(C,W,U)}this.setIndex(y),this.setAttribute("position",new Ke(E,3)),this.setAttribute("normal",new Ke(b,3)),this.setAttribute("uv",new Ke(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new eo(t.width,t.height,t.widthSegments,t.heightSegments)}}var Wd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xd=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Zd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$d=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,jd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jd=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Qd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ep=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,np=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,ip=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,rp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,up=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,fp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,dp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,pp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,mp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,_p=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Ep=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Tp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,bp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ap=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ip=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Up=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Np=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Op=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Fp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Vp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Gp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Wp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Xp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$p=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Qp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,em=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,im=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,om=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,am=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,lm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,um=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,fm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,dm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_m=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,xm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ym=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Em=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,wm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Am=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Cm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Pm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Lm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Im=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Dm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Um=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Nm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Om=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Bm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Vm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Gm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ym=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$m=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Km=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,jm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Jm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,t_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,n_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,i_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,r_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,s_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,o_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,a_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,l_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,c_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,h_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,u_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,f_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,d_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,p_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,m_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,__=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,g_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,v_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,x_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,y_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,M_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,S_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Jt={alphahash_fragment:Wd,alphahash_pars_fragment:Xd,alphamap_fragment:Zd,alphamap_pars_fragment:qd,alphatest_fragment:Yd,alphatest_pars_fragment:$d,aomap_fragment:Kd,aomap_pars_fragment:jd,batching_pars_vertex:Jd,batching_vertex:Qd,begin_vertex:tp,beginnormal_vertex:ep,bsdfs:np,iridescence_fragment:ip,bumpmap_pars_fragment:rp,clipping_planes_fragment:sp,clipping_planes_pars_fragment:op,clipping_planes_pars_vertex:ap,clipping_planes_vertex:lp,color_fragment:cp,color_pars_fragment:hp,color_pars_vertex:up,color_vertex:fp,common:dp,cube_uv_reflection_fragment:pp,defaultnormal_vertex:mp,displacementmap_pars_vertex:_p,displacementmap_vertex:gp,emissivemap_fragment:vp,emissivemap_pars_fragment:xp,colorspace_fragment:yp,colorspace_pars_fragment:Mp,envmap_fragment:Sp,envmap_common_pars_fragment:Ep,envmap_pars_fragment:Tp,envmap_pars_vertex:bp,envmap_physical_pars_fragment:Op,envmap_vertex:wp,fog_vertex:Ap,fog_pars_vertex:Cp,fog_fragment:Pp,fog_pars_fragment:Rp,gradientmap_pars_fragment:Lp,lightmap_pars_fragment:Ip,lights_lambert_fragment:Dp,lights_lambert_pars_fragment:Up,lights_pars_begin:Np,lights_toon_fragment:Fp,lights_toon_pars_fragment:Bp,lights_phong_fragment:zp,lights_phong_pars_fragment:kp,lights_physical_fragment:Hp,lights_physical_pars_fragment:Vp,lights_fragment_begin:Gp,lights_fragment_maps:Wp,lights_fragment_end:Xp,logdepthbuf_fragment:Zp,logdepthbuf_pars_fragment:qp,logdepthbuf_pars_vertex:Yp,logdepthbuf_vertex:$p,map_fragment:Kp,map_pars_fragment:jp,map_particle_fragment:Jp,map_particle_pars_fragment:Qp,metalnessmap_fragment:tm,metalnessmap_pars_fragment:em,morphinstance_vertex:nm,morphcolor_vertex:im,morphnormal_vertex:rm,morphtarget_pars_vertex:sm,morphtarget_vertex:om,normal_fragment_begin:am,normal_fragment_maps:lm,normal_pars_fragment:cm,normal_pars_vertex:hm,normal_vertex:um,normalmap_pars_fragment:fm,clearcoat_normal_fragment_begin:dm,clearcoat_normal_fragment_maps:pm,clearcoat_pars_fragment:mm,iridescence_pars_fragment:_m,opaque_fragment:gm,packing:vm,premultiplied_alpha_fragment:xm,project_vertex:ym,dithering_fragment:Mm,dithering_pars_fragment:Sm,roughnessmap_fragment:Em,roughnessmap_pars_fragment:Tm,shadowmap_pars_fragment:bm,shadowmap_pars_vertex:wm,shadowmap_vertex:Am,shadowmask_pars_fragment:Cm,skinbase_vertex:Pm,skinning_pars_vertex:Rm,skinning_vertex:Lm,skinnormal_vertex:Im,specularmap_fragment:Dm,specularmap_pars_fragment:Um,tonemapping_fragment:Nm,tonemapping_pars_fragment:Om,transmission_fragment:Fm,transmission_pars_fragment:Bm,uv_pars_fragment:zm,uv_pars_vertex:km,uv_vertex:Hm,worldpos_vertex:Vm,background_vert:Gm,background_frag:Wm,backgroundCube_vert:Xm,backgroundCube_frag:Zm,cube_vert:qm,cube_frag:Ym,depth_vert:$m,depth_frag:Km,distanceRGBA_vert:jm,distanceRGBA_frag:Jm,equirect_vert:Qm,equirect_frag:t_,linedashed_vert:e_,linedashed_frag:n_,meshbasic_vert:i_,meshbasic_frag:r_,meshlambert_vert:s_,meshlambert_frag:o_,meshmatcap_vert:a_,meshmatcap_frag:l_,meshnormal_vert:c_,meshnormal_frag:h_,meshphong_vert:u_,meshphong_frag:f_,meshphysical_vert:d_,meshphysical_frag:p_,meshtoon_vert:m_,meshtoon_frag:__,points_vert:g_,points_frag:v_,shadow_vert:x_,shadow_frag:y_,sprite_vert:M_,sprite_frag:S_},xt={common:{diffuse:{value:new le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new le(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},Pn={basic:{uniforms:Ye([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:Ye([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new le(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:Ye([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new le(0)},specular:{value:new le(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:Ye([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:Ye([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new le(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:Ye([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:Ye([xt.points,xt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:Ye([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:Ye([xt.common,xt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:Ye([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:Ye([xt.sprite,xt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:Ye([xt.common,xt.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:Ye([xt.lights,xt.fog,{color:{value:new le(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Pn.physical={uniforms:Ye([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new le(0)},specularColor:{value:new le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};const Is={r:0,b:0,g:0},yi=new Dn,E_=new we;function T_(s,t,e,i,o,l,c){const u=new le(0);let f=l===!0?0:1,p,_,g=null,v=0,y=null;function E(D){let R=D.isScene===!0?D.background:null;return R&&R.isTexture&&(R=(D.backgroundBlurriness>0?e:t).get(R)),R}function b(D){let R=!1;const C=E(D);C===null?m(u,f):C&&C.isColor&&(m(C,1),R=!0);const W=s.xr.getEnvironmentBlendMode();W==="additive"?i.buffers.color.setClear(0,0,0,1,c):W==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,c),(s.autoClear||R)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(D,R){const C=E(R);C&&(C.isCubeTexture||C.mapping===Qs)?(_===void 0&&(_=new dn(new Kr(1,1,1),new ci({name:"BackgroundCubeMaterial",uniforms:mr(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(W,U,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(_)),yi.copy(R.backgroundRotation),yi.x*=-1,yi.y*=-1,yi.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(yi.y*=-1,yi.z*=-1),_.material.uniforms.envMap.value=C,_.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,_.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(E_.makeRotationFromEuler(yi)),_.material.toneMapped=he.getTransfer(C.colorSpace)!==_e,(g!==C||v!==C.version||y!==s.toneMapping)&&(_.material.needsUpdate=!0,g=C,v=C.version,y=s.toneMapping),_.layers.enableAll(),D.unshift(_,_.geometry,_.material,0,0,null)):C&&C.isTexture&&(p===void 0&&(p=new dn(new eo(2,2),new ci({name:"BackgroundMaterial",uniforms:mr(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(p)),p.material.uniforms.t2D.value=C,p.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,p.material.toneMapped=he.getTransfer(C.colorSpace)!==_e,C.matrixAutoUpdate===!0&&C.updateMatrix(),p.material.uniforms.uvTransform.value.copy(C.matrix),(g!==C||v!==C.version||y!==s.toneMapping)&&(p.material.needsUpdate=!0,g=C,v=C.version,y=s.toneMapping),p.layers.enableAll(),D.unshift(p,p.geometry,p.material,0,0,null))}function m(D,R){D.getRGB(Is,Bh(s)),i.buffers.color.setClear(Is.r,Is.g,Is.b,R,c)}return{getClearColor:function(){return u},setClearColor:function(D,R=1){u.set(D),f=R,m(u,f)},getClearAlpha:function(){return f},setClearAlpha:function(D){f=D,m(u,f)},render:b,addToRenderList:x}}function b_(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},o=v(null);let l=o,c=!1;function u(w,O,K,j,et){let at=!1;const tt=g(j,K,O);l!==tt&&(l=tt,p(l.object)),at=y(w,j,K,et),at&&E(w,j,K,et),et!==null&&t.update(et,s.ELEMENT_ARRAY_BUFFER),(at||c)&&(c=!1,C(w,O,K,j),et!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(et).buffer))}function f(){return s.createVertexArray()}function p(w){return s.bindVertexArray(w)}function _(w){return s.deleteVertexArray(w)}function g(w,O,K){const j=K.wireframe===!0;let et=i[w.id];et===void 0&&(et={},i[w.id]=et);let at=et[O.id];at===void 0&&(at={},et[O.id]=at);let tt=at[j];return tt===void 0&&(tt=v(f()),at[j]=tt),tt}function v(w){const O=[],K=[],j=[];for(let et=0;et<e;et++)O[et]=0,K[et]=0,j[et]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:K,attributeDivisors:j,object:w,attributes:{},index:null}}function y(w,O,K,j){const et=l.attributes,at=O.attributes;let tt=0;const ct=K.getAttributes();for(const V in ct)if(ct[V].location>=0){const rt=et[V];let _t=at[V];if(_t===void 0&&(V==="instanceMatrix"&&w.instanceMatrix&&(_t=w.instanceMatrix),V==="instanceColor"&&w.instanceColor&&(_t=w.instanceColor)),rt===void 0||rt.attribute!==_t||_t&&rt.data!==_t.data)return!0;tt++}return l.attributesNum!==tt||l.index!==j}function E(w,O,K,j){const et={},at=O.attributes;let tt=0;const ct=K.getAttributes();for(const V in ct)if(ct[V].location>=0){let rt=at[V];rt===void 0&&(V==="instanceMatrix"&&w.instanceMatrix&&(rt=w.instanceMatrix),V==="instanceColor"&&w.instanceColor&&(rt=w.instanceColor));const _t={};_t.attribute=rt,rt&&rt.data&&(_t.data=rt.data),et[V]=_t,tt++}l.attributes=et,l.attributesNum=tt,l.index=j}function b(){const w=l.newAttributes;for(let O=0,K=w.length;O<K;O++)w[O]=0}function x(w){m(w,0)}function m(w,O){const K=l.newAttributes,j=l.enabledAttributes,et=l.attributeDivisors;K[w]=1,j[w]===0&&(s.enableVertexAttribArray(w),j[w]=1),et[w]!==O&&(s.vertexAttribDivisor(w,O),et[w]=O)}function D(){const w=l.newAttributes,O=l.enabledAttributes;for(let K=0,j=O.length;K<j;K++)O[K]!==w[K]&&(s.disableVertexAttribArray(K),O[K]=0)}function R(w,O,K,j,et,at,tt){tt===!0?s.vertexAttribIPointer(w,O,K,et,at):s.vertexAttribPointer(w,O,K,j,et,at)}function C(w,O,K,j){b();const et=j.attributes,at=K.getAttributes(),tt=O.defaultAttributeValues;for(const ct in at){const V=at[ct];if(V.location>=0){let yt=et[ct];if(yt===void 0&&(ct==="instanceMatrix"&&w.instanceMatrix&&(yt=w.instanceMatrix),ct==="instanceColor"&&w.instanceColor&&(yt=w.instanceColor)),yt!==void 0){const rt=yt.normalized,_t=yt.itemSize,zt=t.get(yt);if(zt===void 0)continue;const Yt=zt.buffer,J=zt.type,it=zt.bytesPerElement,ut=J===s.INT||J===s.UNSIGNED_INT||yt.gpuType===nl;if(yt.isInterleavedBufferAttribute){const pt=yt.data,Nt=pt.stride,Xt=yt.offset;if(pt.isInstancedInterleavedBuffer){for(let Kt=0;Kt<V.locationSize;Kt++)m(V.location+Kt,pt.meshPerAttribute);w.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Kt=0;Kt<V.locationSize;Kt++)x(V.location+Kt);s.bindBuffer(s.ARRAY_BUFFER,Yt);for(let Kt=0;Kt<V.locationSize;Kt++)R(V.location+Kt,_t/V.locationSize,J,rt,Nt*it,(Xt+_t/V.locationSize*Kt)*it,ut)}else{if(yt.isInstancedBufferAttribute){for(let pt=0;pt<V.locationSize;pt++)m(V.location+pt,yt.meshPerAttribute);w.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let pt=0;pt<V.locationSize;pt++)x(V.location+pt);s.bindBuffer(s.ARRAY_BUFFER,Yt);for(let pt=0;pt<V.locationSize;pt++)R(V.location+pt,_t/V.locationSize,J,rt,_t*it,_t/V.locationSize*pt*it,ut)}}else if(tt!==void 0){const rt=tt[ct];if(rt!==void 0)switch(rt.length){case 2:s.vertexAttrib2fv(V.location,rt);break;case 3:s.vertexAttrib3fv(V.location,rt);break;case 4:s.vertexAttrib4fv(V.location,rt);break;default:s.vertexAttrib1fv(V.location,rt)}}}}D()}function W(){B();for(const w in i){const O=i[w];for(const K in O){const j=O[K];for(const et in j)_(j[et].object),delete j[et];delete O[K]}delete i[w]}}function U(w){if(i[w.id]===void 0)return;const O=i[w.id];for(const K in O){const j=O[K];for(const et in j)_(j[et].object),delete j[et];delete O[K]}delete i[w.id]}function N(w){for(const O in i){const K=i[O];if(K[w.id]===void 0)continue;const j=K[w.id];for(const et in j)_(j[et].object),delete j[et];delete K[w.id]}}function B(){A(),c=!0,l!==o&&(l=o,p(l.object))}function A(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:u,reset:B,resetDefaultState:A,dispose:W,releaseStatesOfGeometry:U,releaseStatesOfProgram:N,initAttributes:b,enableAttribute:x,disableUnusedAttributes:D}}function w_(s,t,e){let i;function o(p){i=p}function l(p,_){s.drawArrays(i,p,_),e.update(_,i,1)}function c(p,_,g){g!==0&&(s.drawArraysInstanced(i,p,_,g),e.update(_,i,g))}function u(p,_,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,p,0,_,0,g);let y=0;for(let E=0;E<g;E++)y+=_[E];e.update(y,i,1)}function f(p,_,g,v){if(g===0)return;const y=t.get("WEBGL_multi_draw");if(y===null)for(let E=0;E<p.length;E++)c(p[E],_[E],v[E]);else{y.multiDrawArraysInstancedWEBGL(i,p,0,_,0,v,0,g);let E=0;for(let b=0;b<g;b++)E+=_[b]*v[b];e.update(E,i,1)}}this.setMode=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function A_(s,t,e,i){let o;function l(){if(o!==void 0)return o;if(t.has("EXT_texture_filter_anisotropic")===!0){const N=t.get("EXT_texture_filter_anisotropic");o=s.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function c(N){return!(N!==Mn&&i.convert(N)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function u(N){const B=N===qr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(N!==Yn&&i.convert(N)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==Xn&&!B)}function f(N){if(N==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=e.precision!==void 0?e.precision:"highp";const _=f(p);_!==p&&(console.warn("THREE.WebGLRenderer:",p,"not supported, using",_,"instead."),p=_);const g=e.logarithmicDepthBuffer===!0,v=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),y=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),E=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=s.getParameter(s.MAX_TEXTURE_SIZE),x=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),D=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),R=s.getParameter(s.MAX_VARYING_VECTORS),C=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),W=E>0,U=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:f,textureFormatReadable:c,textureTypeReadable:u,precision:p,logarithmicDepthBuffer:g,reverseDepthBuffer:v,maxTextures:y,maxVertexTextures:E,maxTextureSize:b,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:D,maxVaryings:R,maxFragmentUniforms:C,vertexTextures:W,maxSamples:U}}function C_(s){const t=this;let e=null,i=0,o=!1,l=!1;const c=new Ei,u=new jt,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(g,v){const y=g.length!==0||v||i!==0||o;return o=v,i=g.length,y},this.beginShadows=function(){l=!0,_(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(g,v){e=_(g,v,0)},this.setState=function(g,v,y){const E=g.clippingPlanes,b=g.clipIntersection,x=g.clipShadows,m=s.get(g);if(!o||E===null||E.length===0||l&&!x)l?_(null):p();else{const D=l?0:i,R=D*4;let C=m.clippingState||null;f.value=C,C=_(E,v,R,y);for(let W=0;W!==R;++W)C[W]=e[W];m.clippingState=C,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=D}};function p(){f.value!==e&&(f.value=e,f.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function _(g,v,y,E){const b=g!==null?g.length:0;let x=null;if(b!==0){if(x=f.value,E!==!0||x===null){const m=y+b*4,D=v.matrixWorldInverse;u.getNormalMatrix(D),(x===null||x.length<m)&&(x=new Float32Array(m));for(let R=0,C=y;R!==b;++R,C+=4)c.copy(g[R]).applyMatrix4(D,u),c.normal.toArray(x,C),x[C+3]=c.constant}f.value=x,f.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,x}}function P_(s){let t=new WeakMap;function e(c,u){return u===ga?c.mapping=ur:u===va&&(c.mapping=fr),c}function i(c){if(c&&c.isTexture){const u=c.mapping;if(u===ga||u===va)if(t.has(c)){const f=t.get(c).texture;return e(f,c.mapping)}else{const f=c.image;if(f&&f.height>0){const p=new kd(f.height);return p.fromEquirectangularTexture(s,c),t.set(c,p),c.addEventListener("dispose",o),e(p.texture,c.mapping)}else return null}}return c}function o(c){const u=c.target;u.removeEventListener("dispose",o);const f=t.get(u);f!==void 0&&(t.delete(u),f.dispose())}function l(){t=new WeakMap}return{get:i,dispose:l}}class Vh extends zh{constructor(t=-1,e=1,i=1,o=-1,l=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=o,this.near=l,this.far=c,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,o,l,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=o,this.view.width=l,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=i-t,c=i+t,u=o+e,f=o-e;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=p*this.view.offsetX,c=l+p*this.view.width,u-=_*this.view.offsetY,f=u-_*this.view.height}this.projectionMatrix.makeOrthographic(l,c,u,f,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const sr=4,Rc=[.125,.215,.35,.446,.526,.582],wi=20,jo=new Vh,Lc=new le;let Jo=null,Qo=0,ta=0,ea=!1;const Ti=(1+Math.sqrt(5))/2,tr=1/Ti,Ic=[new Z(-Ti,tr,0),new Z(Ti,tr,0),new Z(-tr,0,Ti),new Z(tr,0,Ti),new Z(0,Ti,-tr),new Z(0,Ti,tr),new Z(-1,1,-1),new Z(1,1,-1),new Z(-1,1,1),new Z(1,1,1)];class Dc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,o=100){Jo=this._renderer.getRenderTarget(),Qo=this._renderer.getActiveCubeFace(),ta=this._renderer.getActiveMipmapLevel(),ea=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,o,l),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Oc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Jo,Qo,ta),this._renderer.xr.enabled=ea,t.scissorTest=!1,Ds(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ur||t.mapping===fr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Jo=this._renderer.getRenderTarget(),Qo=this._renderer.getActiveCubeFace(),ta=this._renderer.getActiveMipmapLevel(),ea=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:In,minFilter:In,generateMipmaps:!1,type:qr,format:Mn,colorSpace:_r,depthBuffer:!1},o=Uc(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Uc(t,e,i);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=R_(l)),this._blurMaterial=L_(l,t,e)}return o}_compileMaterial(t){const e=new dn(this._lodPlanes[0],t);this._renderer.compile(e,jo)}_sceneToCubeUV(t,e,i,o){const u=new un(90,1,e,i),f=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],_=this._renderer,g=_.autoClear,v=_.toneMapping;_.getClearColor(Lc),_.toneMapping=oi,_.autoClear=!1;const y=new Ys({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),E=new dn(new Kr,y);let b=!1;const x=t.background;x?x.isColor&&(y.color.copy(x),t.background=null,b=!0):(y.color.copy(Lc),b=!0);for(let m=0;m<6;m++){const D=m%3;D===0?(u.up.set(0,f[m],0),u.lookAt(p[m],0,0)):D===1?(u.up.set(0,0,f[m]),u.lookAt(0,p[m],0)):(u.up.set(0,f[m],0),u.lookAt(0,0,p[m]));const R=this._cubeSize;Ds(o,D*R,m>2?R:0,R,R),_.setRenderTarget(o),b&&_.render(E,u),_.render(t,u)}E.geometry.dispose(),E.material.dispose(),_.toneMapping=v,_.autoClear=g,t.background=x}_textureToCubeUV(t,e){const i=this._renderer,o=t.mapping===ur||t.mapping===fr;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Oc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Nc());const l=o?this._cubemapMaterial:this._equirectMaterial,c=new dn(this._lodPlanes[0],l),u=l.uniforms;u.envMap.value=t;const f=this._cubeSize;Ds(e,0,0,3*f,2*f),i.setRenderTarget(e),i.render(c,jo)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const o=this._lodPlanes.length;for(let l=1;l<o;l++){const c=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),u=Ic[(o-l-1)%Ic.length];this._blur(t,l-1,l,c,u)}e.autoClear=i}_blur(t,e,i,o,l){const c=this._pingPongRenderTarget;this._halfBlur(t,c,e,i,o,"latitudinal",l),this._halfBlur(c,t,i,i,o,"longitudinal",l)}_halfBlur(t,e,i,o,l,c,u){const f=this._renderer,p=this._blurMaterial;c!=="latitudinal"&&c!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const _=3,g=new dn(this._lodPlanes[o],p),v=p.uniforms,y=this._sizeLods[i]-1,E=isFinite(l)?Math.PI/(2*y):2*Math.PI/(2*wi-1),b=l/E,x=isFinite(l)?1+Math.floor(_*b):wi;x>wi&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${wi}`);const m=[];let D=0;for(let N=0;N<wi;++N){const B=N/b,A=Math.exp(-B*B/2);m.push(A),N===0?D+=A:N<x&&(D+=2*A)}for(let N=0;N<m.length;N++)m[N]=m[N]/D;v.envMap.value=t.texture,v.samples.value=x,v.weights.value=m,v.latitudinal.value=c==="latitudinal",u&&(v.poleAxis.value=u);const{_lodMax:R}=this;v.dTheta.value=E,v.mipInt.value=R-i;const C=this._sizeLods[o],W=3*C*(o>R-sr?o-R+sr:0),U=4*(this._cubeSize-C);Ds(e,W,U,3*C,2*C),f.setRenderTarget(e),f.render(g,jo)}}function R_(s){const t=[],e=[],i=[];let o=s;const l=s-sr+1+Rc.length;for(let c=0;c<l;c++){const u=Math.pow(2,o);e.push(u);let f=1/u;c>s-sr?f=Rc[c-s+sr-1]:c===0&&(f=0),i.push(f);const p=1/(u-2),_=-p,g=1+p,v=[_,_,g,_,g,g,_,_,g,g,_,g],y=6,E=6,b=3,x=2,m=1,D=new Float32Array(b*E*y),R=new Float32Array(x*E*y),C=new Float32Array(m*E*y);for(let U=0;U<y;U++){const N=U%3*2/3-1,B=U>2?0:-1,A=[N,B,0,N+2/3,B,0,N+2/3,B+1,0,N,B,0,N+2/3,B+1,0,N,B+1,0];D.set(A,b*E*U),R.set(v,x*E*U);const w=[U,U,U,U,U,U];C.set(w,m*E*U)}const W=new Tn;W.setAttribute("position",new En(D,b)),W.setAttribute("uv",new En(R,x)),W.setAttribute("faceIndex",new En(C,m)),t.push(W),o>sr&&o--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Uc(s,t,e){const i=new Li(s,t,e);return i.texture.mapping=Qs,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ds(s,t,e,i,o){s.viewport.set(t,e,i,o),s.scissor.set(t,e,i,o)}function L_(s,t,e){const i=new Float32Array(wi),o=new Z(0,1,0);return new ci({name:"SphericalGaussianBlur",defines:{n:wi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:hl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function Nc(){return new ci({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function Oc(){return new ci({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function hl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function I_(s){let t=new WeakMap,e=null;function i(u){if(u&&u.isTexture){const f=u.mapping,p=f===ga||f===va,_=f===ur||f===fr;if(p||_){let g=t.get(u);const v=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==v)return e===null&&(e=new Dc(s)),g=p?e.fromEquirectangular(u,g):e.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{const y=u.image;return p&&y&&y.height>0||_&&y&&o(y)?(e===null&&(e=new Dc(s)),g=p?e.fromEquirectangular(u):e.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",l),g.texture):null}}}return u}function o(u){let f=0;const p=6;for(let _=0;_<p;_++)u[_]!==void 0&&f++;return f===p}function l(u){const f=u.target;f.removeEventListener("dispose",l);const p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function c(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:c}}function D_(s){const t={};function e(i){if(t[i]!==void 0)return t[i];let o;switch(i){case"WEBGL_depth_texture":o=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=s.getExtension(i)}return t[i]=o,o}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const o=e(i);return o===null&&Vr("THREE.WebGLRenderer: "+i+" extension not supported."),o}}}function U_(s,t,e,i){const o={},l=new WeakMap;function c(g){const v=g.target;v.index!==null&&t.remove(v.index);for(const E in v.attributes)t.remove(v.attributes[E]);for(const E in v.morphAttributes){const b=v.morphAttributes[E];for(let x=0,m=b.length;x<m;x++)t.remove(b[x])}v.removeEventListener("dispose",c),delete o[v.id];const y=l.get(v);y&&(t.remove(y),l.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,e.memory.geometries--}function u(g,v){return o[v.id]===!0||(v.addEventListener("dispose",c),o[v.id]=!0,e.memory.geometries++),v}function f(g){const v=g.attributes;for(const E in v)t.update(v[E],s.ARRAY_BUFFER);const y=g.morphAttributes;for(const E in y){const b=y[E];for(let x=0,m=b.length;x<m;x++)t.update(b[x],s.ARRAY_BUFFER)}}function p(g){const v=[],y=g.index,E=g.attributes.position;let b=0;if(y!==null){const D=y.array;b=y.version;for(let R=0,C=D.length;R<C;R+=3){const W=D[R+0],U=D[R+1],N=D[R+2];v.push(W,U,U,N,N,W)}}else if(E!==void 0){const D=E.array;b=E.version;for(let R=0,C=D.length/3-1;R<C;R+=3){const W=R+0,U=R+1,N=R+2;v.push(W,U,U,N,N,W)}}else return;const x=new(Lh(v)?Fh:Oh)(v,1);x.version=b;const m=l.get(g);m&&t.remove(m),l.set(g,x)}function _(g){const v=l.get(g);if(v){const y=g.index;y!==null&&v.version<y.version&&p(g)}else p(g);return l.get(g)}return{get:u,update:f,getWireframeAttribute:_}}function N_(s,t,e){let i;function o(v){i=v}let l,c;function u(v){l=v.type,c=v.bytesPerElement}function f(v,y){s.drawElements(i,y,l,v*c),e.update(y,i,1)}function p(v,y,E){E!==0&&(s.drawElementsInstanced(i,y,l,v*c,E),e.update(y,i,E))}function _(v,y,E){if(E===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,y,0,l,v,0,E);let x=0;for(let m=0;m<E;m++)x+=y[m];e.update(x,i,1)}function g(v,y,E,b){if(E===0)return;const x=t.get("WEBGL_multi_draw");if(x===null)for(let m=0;m<v.length;m++)p(v[m]/c,y[m],b[m]);else{x.multiDrawElementsInstancedWEBGL(i,y,0,l,v,0,b,0,E);let m=0;for(let D=0;D<E;D++)m+=y[D]*b[D];e.update(m,i,1)}}this.setMode=o,this.setIndex=u,this.render=f,this.renderInstances=p,this.renderMultiDraw=_,this.renderMultiDrawInstances=g}function O_(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(l,c,u){switch(e.calls++,c){case s.TRIANGLES:e.triangles+=u*(l/3);break;case s.LINES:e.lines+=u*(l/2);break;case s.LINE_STRIP:e.lines+=u*(l-1);break;case s.LINE_LOOP:e.lines+=u*l;break;case s.POINTS:e.points+=u*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",c);break}}function o(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:o,update:i}}function F_(s,t,e){const i=new WeakMap,o=new Ae;function l(c,u,f){const p=c.morphTargetInfluences,_=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,g=_!==void 0?_.length:0;let v=i.get(u);if(v===void 0||v.count!==g){let w=function(){B.dispose(),i.delete(u),u.removeEventListener("dispose",w)};var y=w;v!==void 0&&v.texture.dispose();const E=u.morphAttributes.position!==void 0,b=u.morphAttributes.normal!==void 0,x=u.morphAttributes.color!==void 0,m=u.morphAttributes.position||[],D=u.morphAttributes.normal||[],R=u.morphAttributes.color||[];let C=0;E===!0&&(C=1),b===!0&&(C=2),x===!0&&(C=3);let W=u.attributes.position.count*C,U=1;W>t.maxTextureSize&&(U=Math.ceil(W/t.maxTextureSize),W=t.maxTextureSize);const N=new Float32Array(W*U*4*g),B=new Dh(N,W,U,g);B.type=Xn,B.needsUpdate=!0;const A=C*4;for(let O=0;O<g;O++){const K=m[O],j=D[O],et=R[O],at=W*U*4*O;for(let tt=0;tt<K.count;tt++){const ct=tt*A;E===!0&&(o.fromBufferAttribute(K,tt),N[at+ct+0]=o.x,N[at+ct+1]=o.y,N[at+ct+2]=o.z,N[at+ct+3]=0),b===!0&&(o.fromBufferAttribute(j,tt),N[at+ct+4]=o.x,N[at+ct+5]=o.y,N[at+ct+6]=o.z,N[at+ct+7]=0),x===!0&&(o.fromBufferAttribute(et,tt),N[at+ct+8]=o.x,N[at+ct+9]=o.y,N[at+ct+10]=o.z,N[at+ct+11]=et.itemSize===4?o.w:1)}}v={count:g,texture:B,size:new ie(W,U)},i.set(u,v),u.addEventListener("dispose",w)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)f.getUniforms().setValue(s,"morphTexture",c.morphTexture,e);else{let E=0;for(let x=0;x<p.length;x++)E+=p[x];const b=u.morphTargetsRelative?1:1-E;f.getUniforms().setValue(s,"morphTargetBaseInfluence",b),f.getUniforms().setValue(s,"morphTargetInfluences",p)}f.getUniforms().setValue(s,"morphTargetsTexture",v.texture,e),f.getUniforms().setValue(s,"morphTargetsTextureSize",v.size)}return{update:l}}function B_(s,t,e,i){let o=new WeakMap;function l(f){const p=i.render.frame,_=f.geometry,g=t.get(f,_);if(o.get(g)!==p&&(t.update(g),o.set(g,p)),f.isInstancedMesh&&(f.hasEventListener("dispose",u)===!1&&f.addEventListener("dispose",u),o.get(f)!==p&&(e.update(f.instanceMatrix,s.ARRAY_BUFFER),f.instanceColor!==null&&e.update(f.instanceColor,s.ARRAY_BUFFER),o.set(f,p))),f.isSkinnedMesh){const v=f.skeleton;o.get(v)!==p&&(v.update(),o.set(v,p))}return g}function c(){o=new WeakMap}function u(f){const p=f.target;p.removeEventListener("dispose",u),e.remove(p.instanceMatrix),p.instanceColor!==null&&e.remove(p.instanceColor)}return{update:l,dispose:c}}class Gh extends $e{constructor(t,e,i,o,l,c,u,f,p,_=ar){if(_!==ar&&_!==pr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&_===ar&&(i=Ri),i===void 0&&_===pr&&(i=dr),super(null,o,l,c,u,f,_,i,p),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=u!==void 0?u:Sn,this.minFilter=f!==void 0?f:Sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Wh=new $e,Fc=new Gh(1,1),Xh=new Dh,Zh=new Ed,qh=new kh,Bc=[],zc=[],kc=new Float32Array(16),Hc=new Float32Array(9),Vc=new Float32Array(4);function xr(s,t,e){const i=s[0];if(i<=0||i>0)return s;const o=t*e;let l=Bc[o];if(l===void 0&&(l=new Float32Array(o),Bc[o]=l),t!==0){i.toArray(l,0);for(let c=1,u=0;c!==t;++c)u+=e,s[c].toArray(l,u)}return l}function Le(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Ie(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function no(s,t){let e=zc[t];e===void 0&&(e=new Int32Array(t),zc[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function z_(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function k_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2fv(this.addr,t),Ie(e,t)}}function H_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;s.uniform3fv(this.addr,t),Ie(e,t)}}function V_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4fv(this.addr,t),Ie(e,t)}}function G_(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(Le(e,i))return;Vc.set(i),s.uniformMatrix2fv(this.addr,!1,Vc),Ie(e,i)}}function W_(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(Le(e,i))return;Hc.set(i),s.uniformMatrix3fv(this.addr,!1,Hc),Ie(e,i)}}function X_(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(Le(e,i))return;kc.set(i),s.uniformMatrix4fv(this.addr,!1,kc),Ie(e,i)}}function Z_(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function q_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2iv(this.addr,t),Ie(e,t)}}function Y_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;s.uniform3iv(this.addr,t),Ie(e,t)}}function $_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4iv(this.addr,t),Ie(e,t)}}function K_(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function j_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2uiv(this.addr,t),Ie(e,t)}}function J_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;s.uniform3uiv(this.addr,t),Ie(e,t)}}function Q_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4uiv(this.addr,t),Ie(e,t)}}function tg(s,t,e){const i=this.cache,o=e.allocateTextureUnit();i[0]!==o&&(s.uniform1i(this.addr,o),i[0]=o);let l;this.type===s.SAMPLER_2D_SHADOW?(Fc.compareFunction=Rh,l=Fc):l=Wh,e.setTexture2D(t||l,o)}function eg(s,t,e){const i=this.cache,o=e.allocateTextureUnit();i[0]!==o&&(s.uniform1i(this.addr,o),i[0]=o),e.setTexture3D(t||Zh,o)}function ng(s,t,e){const i=this.cache,o=e.allocateTextureUnit();i[0]!==o&&(s.uniform1i(this.addr,o),i[0]=o),e.setTextureCube(t||qh,o)}function ig(s,t,e){const i=this.cache,o=e.allocateTextureUnit();i[0]!==o&&(s.uniform1i(this.addr,o),i[0]=o),e.setTexture2DArray(t||Xh,o)}function rg(s){switch(s){case 5126:return z_;case 35664:return k_;case 35665:return H_;case 35666:return V_;case 35674:return G_;case 35675:return W_;case 35676:return X_;case 5124:case 35670:return Z_;case 35667:case 35671:return q_;case 35668:case 35672:return Y_;case 35669:case 35673:return $_;case 5125:return K_;case 36294:return j_;case 36295:return J_;case 36296:return Q_;case 35678:case 36198:case 36298:case 36306:case 35682:return tg;case 35679:case 36299:case 36307:return eg;case 35680:case 36300:case 36308:case 36293:return ng;case 36289:case 36303:case 36311:case 36292:return ig}}function sg(s,t){s.uniform1fv(this.addr,t)}function og(s,t){const e=xr(t,this.size,2);s.uniform2fv(this.addr,e)}function ag(s,t){const e=xr(t,this.size,3);s.uniform3fv(this.addr,e)}function lg(s,t){const e=xr(t,this.size,4);s.uniform4fv(this.addr,e)}function cg(s,t){const e=xr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function hg(s,t){const e=xr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function ug(s,t){const e=xr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function fg(s,t){s.uniform1iv(this.addr,t)}function dg(s,t){s.uniform2iv(this.addr,t)}function pg(s,t){s.uniform3iv(this.addr,t)}function mg(s,t){s.uniform4iv(this.addr,t)}function _g(s,t){s.uniform1uiv(this.addr,t)}function gg(s,t){s.uniform2uiv(this.addr,t)}function vg(s,t){s.uniform3uiv(this.addr,t)}function xg(s,t){s.uniform4uiv(this.addr,t)}function yg(s,t,e){const i=this.cache,o=t.length,l=no(e,o);Le(i,l)||(s.uniform1iv(this.addr,l),Ie(i,l));for(let c=0;c!==o;++c)e.setTexture2D(t[c]||Wh,l[c])}function Mg(s,t,e){const i=this.cache,o=t.length,l=no(e,o);Le(i,l)||(s.uniform1iv(this.addr,l),Ie(i,l));for(let c=0;c!==o;++c)e.setTexture3D(t[c]||Zh,l[c])}function Sg(s,t,e){const i=this.cache,o=t.length,l=no(e,o);Le(i,l)||(s.uniform1iv(this.addr,l),Ie(i,l));for(let c=0;c!==o;++c)e.setTextureCube(t[c]||qh,l[c])}function Eg(s,t,e){const i=this.cache,o=t.length,l=no(e,o);Le(i,l)||(s.uniform1iv(this.addr,l),Ie(i,l));for(let c=0;c!==o;++c)e.setTexture2DArray(t[c]||Xh,l[c])}function Tg(s){switch(s){case 5126:return sg;case 35664:return og;case 35665:return ag;case 35666:return lg;case 35674:return cg;case 35675:return hg;case 35676:return ug;case 5124:case 35670:return fg;case 35667:case 35671:return dg;case 35668:case 35672:return pg;case 35669:case 35673:return mg;case 5125:return _g;case 36294:return gg;case 36295:return vg;case 36296:return xg;case 35678:case 36198:case 36298:case 36306:case 35682:return yg;case 35679:case 36299:case 36307:return Mg;case 35680:case 36300:case 36308:case 36293:return Sg;case 36289:case 36303:case 36311:case 36292:return Eg}}class bg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=rg(e.type)}}class wg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Tg(e.type)}}class Ag{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const o=this.seq;for(let l=0,c=o.length;l!==c;++l){const u=o[l];u.setValue(t,e[u.id],i)}}}const na=/(\w+)(\])?(\[|\.)?/g;function Gc(s,t){s.seq.push(t),s.map[t.id]=t}function Cg(s,t,e){const i=s.name,o=i.length;for(na.lastIndex=0;;){const l=na.exec(i),c=na.lastIndex;let u=l[1];const f=l[2]==="]",p=l[3];if(f&&(u=u|0),p===void 0||p==="["&&c+2===o){Gc(e,p===void 0?new bg(u,s,t):new wg(u,s,t));break}else{let g=e.map[u];g===void 0&&(g=new Ag(u),Gc(e,g)),e=g}}}class Xs{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const l=t.getActiveUniform(e,o),c=t.getUniformLocation(e,l.name);Cg(l,c,this)}}setValue(t,e,i,o){const l=this.map[e];l!==void 0&&l.setValue(t,i,o)}setOptional(t,e,i){const o=e[i];o!==void 0&&this.setValue(t,i,o)}static upload(t,e,i,o){for(let l=0,c=e.length;l!==c;++l){const u=e[l],f=i[u.id];f.needsUpdate!==!1&&u.setValue(t,f.value,o)}}static seqWithValue(t,e){const i=[];for(let o=0,l=t.length;o!==l;++o){const c=t[o];c.id in e&&i.push(c)}return i}}function Wc(s,t,e){const i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}const Pg=37297;let Rg=0;function Lg(s,t){const e=s.split(`
`),i=[],o=Math.max(t-6,0),l=Math.min(t+6,e.length);for(let c=o;c<l;c++){const u=c+1;i.push(`${u===t?">":" "} ${u}: ${e[c]}`)}return i.join(`
`)}const Xc=new jt;function Ig(s){he._getMatrix(Xc,he.workingColorSpace,s);const t=`mat3( ${Xc.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(s)){case to:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Zc(s,t,e){const i=s.getShaderParameter(t,s.COMPILE_STATUS),o=s.getShaderInfoLog(t).trim();if(i&&o==="")return"";const l=/ERROR: 0:(\d+)/.exec(o);if(l){const c=parseInt(l[1]);return e.toUpperCase()+`

`+o+`

`+Lg(s.getShaderSource(t),c)}else return o}function Dg(s,t){const e=Ig(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Ug(s,t){let e;switch(t){case Kf:e="Linear";break;case jf:e="Reinhard";break;case Jf:e="Cineon";break;case Qf:e="ACESFilmic";break;case ed:e="AgX";break;case nd:e="Neutral";break;case td:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Us=new Z;function Ng(){he.getLuminanceCoefficients(Us);const s=Us.x.toFixed(4),t=Us.y.toFixed(4),e=Us.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Og(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gr).join(`
`)}function Fg(s){const t=[];for(const e in s){const i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Bg(s,t){const e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let o=0;o<i;o++){const l=s.getActiveAttrib(t,o),c=l.name;let u=1;l.type===s.FLOAT_MAT2&&(u=2),l.type===s.FLOAT_MAT3&&(u=3),l.type===s.FLOAT_MAT4&&(u=4),e[c]={type:l.type,location:s.getAttribLocation(t,c),locationSize:u}}return e}function Gr(s){return s!==""}function qc(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Yc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const zg=/^[ \t]*#include +<([\w\d./]+)>/gm;function $a(s){return s.replace(zg,Hg)}const kg=new Map;function Hg(s,t){let e=Jt[t];if(e===void 0){const i=kg.get(t);if(i!==void 0)e=Jt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return $a(e)}const Vg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $c(s){return s.replace(Vg,Gg)}function Gg(s,t,e,i){let o="";for(let l=parseInt(t);l<parseInt(e);l++)o+=i.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function Kc(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Wg(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===_h?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Pf?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Wn&&(t="SHADOWMAP_TYPE_VSM"),t}function Xg(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ur:case fr:t="ENVMAP_TYPE_CUBE";break;case Qs:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Zg(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case fr:t="ENVMAP_MODE_REFRACTION";break}return t}function qg(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case gh:t="ENVMAP_BLENDING_MULTIPLY";break;case Yf:t="ENVMAP_BLENDING_MIX";break;case $f:t="ENVMAP_BLENDING_ADD";break}return t}function Yg(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function $g(s,t,e,i){const o=s.getContext(),l=e.defines;let c=e.vertexShader,u=e.fragmentShader;const f=Wg(e),p=Xg(e),_=Zg(e),g=qg(e),v=Yg(e),y=Og(e),E=Fg(l),b=o.createProgram();let x,m,D=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,E].filter(Gr).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,E].filter(Gr).join(`
`),m.length>0&&(m+=`
`)):(x=[Kc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,E,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+_:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+f:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gr).join(`
`),m=[Kc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,E,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.envMap?"#define "+_:"",e.envMap?"#define "+g:"",v?"#define CUBEUV_TEXEL_WIDTH "+v.texelWidth:"",v?"#define CUBEUV_TEXEL_HEIGHT "+v.texelHeight:"",v?"#define CUBEUV_MAX_MIP "+v.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+f:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==oi?"#define TONE_MAPPING":"",e.toneMapping!==oi?Jt.tonemapping_pars_fragment:"",e.toneMapping!==oi?Ug("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,Dg("linearToOutputTexel",e.outputColorSpace),Ng(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Gr).join(`
`)),c=$a(c),c=qc(c,e),c=Yc(c,e),u=$a(u),u=qc(u,e),u=Yc(u,e),c=$c(c),u=$c(u),e.isRawShaderMaterial!==!0&&(D=`#version 300 es
`,x=[y,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const R=D+x+c,C=D+m+u,W=Wc(o,o.VERTEX_SHADER,R),U=Wc(o,o.FRAGMENT_SHADER,C);o.attachShader(b,W),o.attachShader(b,U),e.index0AttributeName!==void 0?o.bindAttribLocation(b,0,e.index0AttributeName):e.morphTargets===!0&&o.bindAttribLocation(b,0,"position"),o.linkProgram(b);function N(O){if(s.debug.checkShaderErrors){const K=o.getProgramInfoLog(b).trim(),j=o.getShaderInfoLog(W).trim(),et=o.getShaderInfoLog(U).trim();let at=!0,tt=!0;if(o.getProgramParameter(b,o.LINK_STATUS)===!1)if(at=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,b,W,U);else{const ct=Zc(o,W,"vertex"),V=Zc(o,U,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(b,o.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+K+`
`+ct+`
`+V)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(j===""||et==="")&&(tt=!1);tt&&(O.diagnostics={runnable:at,programLog:K,vertexShader:{log:j,prefix:x},fragmentShader:{log:et,prefix:m}})}o.deleteShader(W),o.deleteShader(U),B=new Xs(o,b),A=Bg(o,b)}let B;this.getUniforms=function(){return B===void 0&&N(this),B};let A;this.getAttributes=function(){return A===void 0&&N(this),A};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=o.getProgramParameter(b,Pg)),w},this.destroy=function(){i.releaseStatesOfProgram(this),o.deleteProgram(b),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Rg++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=W,this.fragmentShader=U,this}let Kg=0;class jg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,o=this._getShaderStage(e),l=this._getShaderStage(i),c=this._getShaderCacheForMaterial(t);return c.has(o)===!1&&(c.add(o),o.usedTimes++),c.has(l)===!1&&(c.add(l),l.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Jg(t),e.set(t,i)),i}}class Jg{constructor(t){this.id=Kg++,this.code=t,this.usedTimes=0}}function Qg(s,t,e,i,o,l,c){const u=new Uh,f=new jg,p=new Set,_=[],g=o.logarithmicDepthBuffer,v=o.vertexTextures;let y=o.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(A){return p.add(A),A===0?"uv":`uv${A}`}function x(A,w,O,K,j){const et=K.fog,at=j.geometry,tt=A.isMeshStandardMaterial?K.environment:null,ct=(A.isMeshStandardMaterial?e:t).get(A.envMap||tt),V=ct&&ct.mapping===Qs?ct.image.height:null,yt=E[A.type];A.precision!==null&&(y=o.getMaxPrecision(A.precision),y!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",y,"instead."));const rt=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,_t=rt!==void 0?rt.length:0;let zt=0;at.morphAttributes.position!==void 0&&(zt=1),at.morphAttributes.normal!==void 0&&(zt=2),at.morphAttributes.color!==void 0&&(zt=3);let Yt,J,it,ut;if(yt){const ue=Pn[yt];Yt=ue.vertexShader,J=ue.fragmentShader}else Yt=A.vertexShader,J=A.fragmentShader,f.update(A),it=f.getVertexShaderID(A),ut=f.getFragmentShaderID(A);const pt=s.getRenderTarget(),Nt=s.state.buffers.depth.getReversed(),Xt=j.isInstancedMesh===!0,Kt=j.isBatchedMesh===!0,ve=!!A.map,Qt=!!A.matcap,Se=!!ct,H=!!A.aoMap,Ge=!!A.lightMap,re=!!A.bumpMap,te=!!A.normalMap,Ot=!!A.displacementMap,xe=!!A.emissiveMap,Bt=!!A.metalnessMap,P=!!A.roughnessMap,S=A.anisotropy>0,X=A.clearcoat>0,ot=A.dispersion>0,ht=A.iridescence>0,nt=A.sheen>0,Dt=A.transmission>0,Mt=S&&!!A.anisotropyMap,wt=X&&!!A.clearcoatMap,oe=X&&!!A.clearcoatNormalMap,dt=X&&!!A.clearcoatRoughnessMap,Ct=ht&&!!A.iridescenceMap,kt=ht&&!!A.iridescenceThicknessMap,Ht=nt&&!!A.sheenColorMap,At=nt&&!!A.sheenRoughnessMap,ae=!!A.specularMap,Gt=!!A.specularColorMap,pe=!!A.specularIntensityMap,F=Dt&&!!A.transmissionMap,vt=Dt&&!!A.thicknessMap,Q=!!A.gradientMap,st=!!A.alphaMap,Tt=A.alphaTest>0,St=!!A.alphaHash,Zt=!!A.extensions;let Ee=oi;A.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(Ee=s.toneMapping);const De={shaderID:yt,shaderType:A.type,shaderName:A.name,vertexShader:Yt,fragmentShader:J,defines:A.defines,customVertexShaderID:it,customFragmentShaderID:ut,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:y,batching:Kt,batchingColor:Kt&&j._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&j.instanceColor!==null,instancingMorph:Xt&&j.morphTexture!==null,supportsVertexTextures:v,outputColorSpace:pt===null?s.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:_r,alphaToCoverage:!!A.alphaToCoverage,map:ve,matcap:Qt,envMap:Se,envMapMode:Se&&ct.mapping,envMapCubeUVHeight:V,aoMap:H,lightMap:Ge,bumpMap:re,normalMap:te,displacementMap:v&&Ot,emissiveMap:xe,normalMapObjectSpace:te&&A.normalMapType===od,normalMapTangentSpace:te&&A.normalMapType===Ph,metalnessMap:Bt,roughnessMap:P,anisotropy:S,anisotropyMap:Mt,clearcoat:X,clearcoatMap:wt,clearcoatNormalMap:oe,clearcoatRoughnessMap:dt,dispersion:ot,iridescence:ht,iridescenceMap:Ct,iridescenceThicknessMap:kt,sheen:nt,sheenColorMap:Ht,sheenRoughnessMap:At,specularMap:ae,specularColorMap:Gt,specularIntensityMap:pe,transmission:Dt,transmissionMap:F,thicknessMap:vt,gradientMap:Q,opaque:A.transparent===!1&&A.blending===or&&A.alphaToCoverage===!1,alphaMap:st,alphaTest:Tt,alphaHash:St,combine:A.combine,mapUv:ve&&b(A.map.channel),aoMapUv:H&&b(A.aoMap.channel),lightMapUv:Ge&&b(A.lightMap.channel),bumpMapUv:re&&b(A.bumpMap.channel),normalMapUv:te&&b(A.normalMap.channel),displacementMapUv:Ot&&b(A.displacementMap.channel),emissiveMapUv:xe&&b(A.emissiveMap.channel),metalnessMapUv:Bt&&b(A.metalnessMap.channel),roughnessMapUv:P&&b(A.roughnessMap.channel),anisotropyMapUv:Mt&&b(A.anisotropyMap.channel),clearcoatMapUv:wt&&b(A.clearcoatMap.channel),clearcoatNormalMapUv:oe&&b(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&b(A.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&b(A.iridescenceMap.channel),iridescenceThicknessMapUv:kt&&b(A.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&b(A.sheenColorMap.channel),sheenRoughnessMapUv:At&&b(A.sheenRoughnessMap.channel),specularMapUv:ae&&b(A.specularMap.channel),specularColorMapUv:Gt&&b(A.specularColorMap.channel),specularIntensityMapUv:pe&&b(A.specularIntensityMap.channel),transmissionMapUv:F&&b(A.transmissionMap.channel),thicknessMapUv:vt&&b(A.thicknessMap.channel),alphaMapUv:st&&b(A.alphaMap.channel),vertexTangents:!!at.attributes.tangent&&(te||S),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,pointsUvs:j.isPoints===!0&&!!at.attributes.uv&&(ve||st),fog:!!et,useFog:A.fog===!0,fogExp2:!!et&&et.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:g,reverseDepthBuffer:Nt,skinning:j.isSkinnedMesh===!0,morphTargets:at.morphAttributes.position!==void 0,morphNormals:at.morphAttributes.normal!==void 0,morphColors:at.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:zt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:A.dithering,shadowMapEnabled:s.shadowMap.enabled&&O.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ee,decodeVideoTexture:ve&&A.map.isVideoTexture===!0&&he.getTransfer(A.map.colorSpace)===_e,decodeVideoTextureEmissive:xe&&A.emissiveMap.isVideoTexture===!0&&he.getTransfer(A.emissiveMap.colorSpace)===_e,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Rn,flipSided:A.side===nn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:Zt&&A.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&A.extensions.multiDraw===!0||Kt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return De.vertexUv1s=p.has(1),De.vertexUv2s=p.has(2),De.vertexUv3s=p.has(3),p.clear(),De}function m(A){const w=[];if(A.shaderID?w.push(A.shaderID):(w.push(A.customVertexShaderID),w.push(A.customFragmentShaderID)),A.defines!==void 0)for(const O in A.defines)w.push(O),w.push(A.defines[O]);return A.isRawShaderMaterial===!1&&(D(w,A),R(w,A),w.push(s.outputColorSpace)),w.push(A.customProgramCacheKey),w.join()}function D(A,w){A.push(w.precision),A.push(w.outputColorSpace),A.push(w.envMapMode),A.push(w.envMapCubeUVHeight),A.push(w.mapUv),A.push(w.alphaMapUv),A.push(w.lightMapUv),A.push(w.aoMapUv),A.push(w.bumpMapUv),A.push(w.normalMapUv),A.push(w.displacementMapUv),A.push(w.emissiveMapUv),A.push(w.metalnessMapUv),A.push(w.roughnessMapUv),A.push(w.anisotropyMapUv),A.push(w.clearcoatMapUv),A.push(w.clearcoatNormalMapUv),A.push(w.clearcoatRoughnessMapUv),A.push(w.iridescenceMapUv),A.push(w.iridescenceThicknessMapUv),A.push(w.sheenColorMapUv),A.push(w.sheenRoughnessMapUv),A.push(w.specularMapUv),A.push(w.specularColorMapUv),A.push(w.specularIntensityMapUv),A.push(w.transmissionMapUv),A.push(w.thicknessMapUv),A.push(w.combine),A.push(w.fogExp2),A.push(w.sizeAttenuation),A.push(w.morphTargetsCount),A.push(w.morphAttributeCount),A.push(w.numDirLights),A.push(w.numPointLights),A.push(w.numSpotLights),A.push(w.numSpotLightMaps),A.push(w.numHemiLights),A.push(w.numRectAreaLights),A.push(w.numDirLightShadows),A.push(w.numPointLightShadows),A.push(w.numSpotLightShadows),A.push(w.numSpotLightShadowsWithMaps),A.push(w.numLightProbes),A.push(w.shadowMapType),A.push(w.toneMapping),A.push(w.numClippingPlanes),A.push(w.numClipIntersection),A.push(w.depthPacking)}function R(A,w){u.disableAll(),w.supportsVertexTextures&&u.enable(0),w.instancing&&u.enable(1),w.instancingColor&&u.enable(2),w.instancingMorph&&u.enable(3),w.matcap&&u.enable(4),w.envMap&&u.enable(5),w.normalMapObjectSpace&&u.enable(6),w.normalMapTangentSpace&&u.enable(7),w.clearcoat&&u.enable(8),w.iridescence&&u.enable(9),w.alphaTest&&u.enable(10),w.vertexColors&&u.enable(11),w.vertexAlphas&&u.enable(12),w.vertexUv1s&&u.enable(13),w.vertexUv2s&&u.enable(14),w.vertexUv3s&&u.enable(15),w.vertexTangents&&u.enable(16),w.anisotropy&&u.enable(17),w.alphaHash&&u.enable(18),w.batching&&u.enable(19),w.dispersion&&u.enable(20),w.batchingColor&&u.enable(21),A.push(u.mask),u.disableAll(),w.fog&&u.enable(0),w.useFog&&u.enable(1),w.flatShading&&u.enable(2),w.logarithmicDepthBuffer&&u.enable(3),w.reverseDepthBuffer&&u.enable(4),w.skinning&&u.enable(5),w.morphTargets&&u.enable(6),w.morphNormals&&u.enable(7),w.morphColors&&u.enable(8),w.premultipliedAlpha&&u.enable(9),w.shadowMapEnabled&&u.enable(10),w.doubleSided&&u.enable(11),w.flipSided&&u.enable(12),w.useDepthPacking&&u.enable(13),w.dithering&&u.enable(14),w.transmission&&u.enable(15),w.sheen&&u.enable(16),w.opaque&&u.enable(17),w.pointsUvs&&u.enable(18),w.decodeVideoTexture&&u.enable(19),w.decodeVideoTextureEmissive&&u.enable(20),w.alphaToCoverage&&u.enable(21),A.push(u.mask)}function C(A){const w=E[A.type];let O;if(w){const K=Pn[w];O=Od.clone(K.uniforms)}else O=A.uniforms;return O}function W(A,w){let O;for(let K=0,j=_.length;K<j;K++){const et=_[K];if(et.cacheKey===w){O=et,++O.usedTimes;break}}return O===void 0&&(O=new $g(s,w,A,l),_.push(O)),O}function U(A){if(--A.usedTimes===0){const w=_.indexOf(A);_[w]=_[_.length-1],_.pop(),A.destroy()}}function N(A){f.remove(A)}function B(){f.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:C,acquireProgram:W,releaseProgram:U,releaseShaderCache:N,programs:_,dispose:B}}function tv(){let s=new WeakMap;function t(c){return s.has(c)}function e(c){let u=s.get(c);return u===void 0&&(u={},s.set(c,u)),u}function i(c){s.delete(c)}function o(c,u,f){s.get(c)[u]=f}function l(){s=new WeakMap}return{has:t,get:e,remove:i,update:o,dispose:l}}function ev(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function jc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Jc(){const s=[];let t=0;const e=[],i=[],o=[];function l(){t=0,e.length=0,i.length=0,o.length=0}function c(g,v,y,E,b,x){let m=s[t];return m===void 0?(m={id:g.id,object:g,geometry:v,material:y,groupOrder:E,renderOrder:g.renderOrder,z:b,group:x},s[t]=m):(m.id=g.id,m.object=g,m.geometry=v,m.material=y,m.groupOrder=E,m.renderOrder=g.renderOrder,m.z=b,m.group=x),t++,m}function u(g,v,y,E,b,x){const m=c(g,v,y,E,b,x);y.transmission>0?i.push(m):y.transparent===!0?o.push(m):e.push(m)}function f(g,v,y,E,b,x){const m=c(g,v,y,E,b,x);y.transmission>0?i.unshift(m):y.transparent===!0?o.unshift(m):e.unshift(m)}function p(g,v){e.length>1&&e.sort(g||ev),i.length>1&&i.sort(v||jc),o.length>1&&o.sort(v||jc)}function _(){for(let g=t,v=s.length;g<v;g++){const y=s[g];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:e,transmissive:i,transparent:o,init:l,push:u,unshift:f,finish:_,sort:p}}function nv(){let s=new WeakMap;function t(i,o){const l=s.get(i);let c;return l===void 0?(c=new Jc,s.set(i,[c])):o>=l.length?(c=new Jc,l.push(c)):c=l[o],c}function e(){s=new WeakMap}return{get:t,dispose:e}}function iv(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new Z,color:new le};break;case"SpotLight":e={position:new Z,direction:new Z,color:new le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Z,color:new le,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Z,skyColor:new le,groundColor:new le};break;case"RectAreaLight":e={color:new le,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return s[t.id]=e,e}}}function rv(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let sv=0;function ov(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function av(s){const t=new iv,e=rv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)i.probe.push(new Z);const o=new Z,l=new we,c=new we;function u(p){let _=0,g=0,v=0;for(let A=0;A<9;A++)i.probe[A].set(0,0,0);let y=0,E=0,b=0,x=0,m=0,D=0,R=0,C=0,W=0,U=0,N=0;p.sort(ov);for(let A=0,w=p.length;A<w;A++){const O=p[A],K=O.color,j=O.intensity,et=O.distance,at=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)_+=K.r*j,g+=K.g*j,v+=K.b*j;else if(O.isLightProbe){for(let tt=0;tt<9;tt++)i.probe[tt].addScaledVector(O.sh.coefficients[tt],j);N++}else if(O.isDirectionalLight){const tt=t.get(O);if(tt.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const ct=O.shadow,V=e.get(O);V.shadowIntensity=ct.intensity,V.shadowBias=ct.bias,V.shadowNormalBias=ct.normalBias,V.shadowRadius=ct.radius,V.shadowMapSize=ct.mapSize,i.directionalShadow[y]=V,i.directionalShadowMap[y]=at,i.directionalShadowMatrix[y]=O.shadow.matrix,D++}i.directional[y]=tt,y++}else if(O.isSpotLight){const tt=t.get(O);tt.position.setFromMatrixPosition(O.matrixWorld),tt.color.copy(K).multiplyScalar(j),tt.distance=et,tt.coneCos=Math.cos(O.angle),tt.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),tt.decay=O.decay,i.spot[b]=tt;const ct=O.shadow;if(O.map&&(i.spotLightMap[W]=O.map,W++,ct.updateMatrices(O),O.castShadow&&U++),i.spotLightMatrix[b]=ct.matrix,O.castShadow){const V=e.get(O);V.shadowIntensity=ct.intensity,V.shadowBias=ct.bias,V.shadowNormalBias=ct.normalBias,V.shadowRadius=ct.radius,V.shadowMapSize=ct.mapSize,i.spotShadow[b]=V,i.spotShadowMap[b]=at,C++}b++}else if(O.isRectAreaLight){const tt=t.get(O);tt.color.copy(K).multiplyScalar(j),tt.halfWidth.set(O.width*.5,0,0),tt.halfHeight.set(0,O.height*.5,0),i.rectArea[x]=tt,x++}else if(O.isPointLight){const tt=t.get(O);if(tt.color.copy(O.color).multiplyScalar(O.intensity),tt.distance=O.distance,tt.decay=O.decay,O.castShadow){const ct=O.shadow,V=e.get(O);V.shadowIntensity=ct.intensity,V.shadowBias=ct.bias,V.shadowNormalBias=ct.normalBias,V.shadowRadius=ct.radius,V.shadowMapSize=ct.mapSize,V.shadowCameraNear=ct.camera.near,V.shadowCameraFar=ct.camera.far,i.pointShadow[E]=V,i.pointShadowMap[E]=at,i.pointShadowMatrix[E]=O.shadow.matrix,R++}i.point[E]=tt,E++}else if(O.isHemisphereLight){const tt=t.get(O);tt.skyColor.copy(O.color).multiplyScalar(j),tt.groundColor.copy(O.groundColor).multiplyScalar(j),i.hemi[m]=tt,m++}}x>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xt.LTC_FLOAT_1,i.rectAreaLTC2=xt.LTC_FLOAT_2):(i.rectAreaLTC1=xt.LTC_HALF_1,i.rectAreaLTC2=xt.LTC_HALF_2)),i.ambient[0]=_,i.ambient[1]=g,i.ambient[2]=v;const B=i.hash;(B.directionalLength!==y||B.pointLength!==E||B.spotLength!==b||B.rectAreaLength!==x||B.hemiLength!==m||B.numDirectionalShadows!==D||B.numPointShadows!==R||B.numSpotShadows!==C||B.numSpotMaps!==W||B.numLightProbes!==N)&&(i.directional.length=y,i.spot.length=b,i.rectArea.length=x,i.point.length=E,i.hemi.length=m,i.directionalShadow.length=D,i.directionalShadowMap.length=D,i.pointShadow.length=R,i.pointShadowMap.length=R,i.spotShadow.length=C,i.spotShadowMap.length=C,i.directionalShadowMatrix.length=D,i.pointShadowMatrix.length=R,i.spotLightMatrix.length=C+W-U,i.spotLightMap.length=W,i.numSpotLightShadowsWithMaps=U,i.numLightProbes=N,B.directionalLength=y,B.pointLength=E,B.spotLength=b,B.rectAreaLength=x,B.hemiLength=m,B.numDirectionalShadows=D,B.numPointShadows=R,B.numSpotShadows=C,B.numSpotMaps=W,B.numLightProbes=N,i.version=sv++)}function f(p,_){let g=0,v=0,y=0,E=0,b=0;const x=_.matrixWorldInverse;for(let m=0,D=p.length;m<D;m++){const R=p[m];if(R.isDirectionalLight){const C=i.directional[g];C.direction.setFromMatrixPosition(R.matrixWorld),o.setFromMatrixPosition(R.target.matrixWorld),C.direction.sub(o),C.direction.transformDirection(x),g++}else if(R.isSpotLight){const C=i.spot[y];C.position.setFromMatrixPosition(R.matrixWorld),C.position.applyMatrix4(x),C.direction.setFromMatrixPosition(R.matrixWorld),o.setFromMatrixPosition(R.target.matrixWorld),C.direction.sub(o),C.direction.transformDirection(x),y++}else if(R.isRectAreaLight){const C=i.rectArea[E];C.position.setFromMatrixPosition(R.matrixWorld),C.position.applyMatrix4(x),c.identity(),l.copy(R.matrixWorld),l.premultiply(x),c.extractRotation(l),C.halfWidth.set(R.width*.5,0,0),C.halfHeight.set(0,R.height*.5,0),C.halfWidth.applyMatrix4(c),C.halfHeight.applyMatrix4(c),E++}else if(R.isPointLight){const C=i.point[v];C.position.setFromMatrixPosition(R.matrixWorld),C.position.applyMatrix4(x),v++}else if(R.isHemisphereLight){const C=i.hemi[b];C.direction.setFromMatrixPosition(R.matrixWorld),C.direction.transformDirection(x),b++}}}return{setup:u,setupView:f,state:i}}function Qc(s){const t=new av(s),e=[],i=[];function o(_){p.camera=_,e.length=0,i.length=0}function l(_){e.push(_)}function c(_){i.push(_)}function u(){t.setup(e)}function f(_){t.setupView(e,_)}const p={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:o,state:p,setupLights:u,setupLightsView:f,pushLight:l,pushShadow:c}}function lv(s){let t=new WeakMap;function e(o,l=0){const c=t.get(o);let u;return c===void 0?(u=new Qc(s),t.set(o,[u])):l>=c.length?(u=new Qc(s),c.push(u)):u=c[l],u}function i(){t=new WeakMap}return{get:e,dispose:i}}class cv extends vr{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=rd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class hv extends vr{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const uv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function dv(s,t,e){let i=new cl;const o=new ie,l=new ie,c=new Ae,u=new cv({depthPacking:sd}),f=new hv,p={},_=e.maxTextureSize,g={[li]:nn,[nn]:li,[Rn]:Rn},v=new ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:uv,fragmentShader:fv}),y=v.clone();y.defines.HORIZONTAL_PASS=1;const E=new Tn;E.setAttribute("position",new En(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new dn(E,v),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_h;let m=this.type;this.render=function(U,N,B){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||U.length===0)return;const A=s.getRenderTarget(),w=s.getActiveCubeFace(),O=s.getActiveMipmapLevel(),K=s.state;K.setBlending(si),K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);const j=m!==Wn&&this.type===Wn,et=m===Wn&&this.type!==Wn;for(let at=0,tt=U.length;at<tt;at++){const ct=U[at],V=ct.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",ct,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;o.copy(V.mapSize);const yt=V.getFrameExtents();if(o.multiply(yt),l.copy(V.mapSize),(o.x>_||o.y>_)&&(o.x>_&&(l.x=Math.floor(_/yt.x),o.x=l.x*yt.x,V.mapSize.x=l.x),o.y>_&&(l.y=Math.floor(_/yt.y),o.y=l.y*yt.y,V.mapSize.y=l.y)),V.map===null||j===!0||et===!0){const _t=this.type!==Wn?{minFilter:Sn,magFilter:Sn}:{};V.map!==null&&V.map.dispose(),V.map=new Li(o.x,o.y,_t),V.map.texture.name=ct.name+".shadowMap",V.camera.updateProjectionMatrix()}s.setRenderTarget(V.map),s.clear();const rt=V.getViewportCount();for(let _t=0;_t<rt;_t++){const zt=V.getViewport(_t);c.set(l.x*zt.x,l.y*zt.y,l.x*zt.z,l.y*zt.w),K.viewport(c),V.updateMatrices(ct,_t),i=V.getFrustum(),C(N,B,V.camera,ct,this.type)}V.isPointLightShadow!==!0&&this.type===Wn&&D(V,B),V.needsUpdate=!1}m=this.type,x.needsUpdate=!1,s.setRenderTarget(A,w,O)};function D(U,N){const B=t.update(b);v.defines.VSM_SAMPLES!==U.blurSamples&&(v.defines.VSM_SAMPLES=U.blurSamples,y.defines.VSM_SAMPLES=U.blurSamples,v.needsUpdate=!0,y.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new Li(o.x,o.y)),v.uniforms.shadow_pass.value=U.map.texture,v.uniforms.resolution.value=U.mapSize,v.uniforms.radius.value=U.radius,s.setRenderTarget(U.mapPass),s.clear(),s.renderBufferDirect(N,null,B,v,b,null),y.uniforms.shadow_pass.value=U.mapPass.texture,y.uniforms.resolution.value=U.mapSize,y.uniforms.radius.value=U.radius,s.setRenderTarget(U.map),s.clear(),s.renderBufferDirect(N,null,B,y,b,null)}function R(U,N,B,A){let w=null;const O=B.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(O!==void 0)w=O;else if(w=B.isPointLight===!0?f:u,s.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0){const K=w.uuid,j=N.uuid;let et=p[K];et===void 0&&(et={},p[K]=et);let at=et[j];at===void 0&&(at=w.clone(),et[j]=at,N.addEventListener("dispose",W)),w=at}if(w.visible=N.visible,w.wireframe=N.wireframe,A===Wn?w.side=N.shadowSide!==null?N.shadowSide:N.side:w.side=N.shadowSide!==null?N.shadowSide:g[N.side],w.alphaMap=N.alphaMap,w.alphaTest=N.alphaTest,w.map=N.map,w.clipShadows=N.clipShadows,w.clippingPlanes=N.clippingPlanes,w.clipIntersection=N.clipIntersection,w.displacementMap=N.displacementMap,w.displacementScale=N.displacementScale,w.displacementBias=N.displacementBias,w.wireframeLinewidth=N.wireframeLinewidth,w.linewidth=N.linewidth,B.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const K=s.properties.get(w);K.light=B}return w}function C(U,N,B,A,w){if(U.visible===!1)return;if(U.layers.test(N.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&w===Wn)&&(!U.frustumCulled||i.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,U.matrixWorld);const j=t.update(U),et=U.material;if(Array.isArray(et)){const at=j.groups;for(let tt=0,ct=at.length;tt<ct;tt++){const V=at[tt],yt=et[V.materialIndex];if(yt&&yt.visible){const rt=R(U,yt,A,w);U.onBeforeShadow(s,U,N,B,j,rt,V),s.renderBufferDirect(B,null,j,rt,U,V),U.onAfterShadow(s,U,N,B,j,rt,V)}}}else if(et.visible){const at=R(U,et,A,w);U.onBeforeShadow(s,U,N,B,j,at,null),s.renderBufferDirect(B,null,j,at,U,null),U.onAfterShadow(s,U,N,B,j,at,null)}}const K=U.children;for(let j=0,et=K.length;j<et;j++)C(K[j],N,B,A,w)}function W(U){U.target.removeEventListener("dispose",W);for(const B in p){const A=p[B],w=U.target.uuid;w in A&&(A[w].dispose(),delete A[w])}}}const pv={[ha]:ua,[fa]:ma,[da]:_a,[hr]:pa,[ua]:ha,[ma]:fa,[_a]:da,[pa]:hr};function mv(s,t){function e(){let F=!1;const vt=new Ae;let Q=null;const st=new Ae(0,0,0,0);return{setMask:function(Tt){Q!==Tt&&!F&&(s.colorMask(Tt,Tt,Tt,Tt),Q=Tt)},setLocked:function(Tt){F=Tt},setClear:function(Tt,St,Zt,Ee,De){De===!0&&(Tt*=Ee,St*=Ee,Zt*=Ee),vt.set(Tt,St,Zt,Ee),st.equals(vt)===!1&&(s.clearColor(Tt,St,Zt,Ee),st.copy(vt))},reset:function(){F=!1,Q=null,st.set(-1,0,0,0)}}}function i(){let F=!1,vt=!1,Q=null,st=null,Tt=null;return{setReversed:function(St){if(vt!==St){const Zt=t.get("EXT_clip_control");vt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT);const Ee=Tt;Tt=null,this.setClear(Ee)}vt=St},getReversed:function(){return vt},setTest:function(St){St?pt(s.DEPTH_TEST):Nt(s.DEPTH_TEST)},setMask:function(St){Q!==St&&!F&&(s.depthMask(St),Q=St)},setFunc:function(St){if(vt&&(St=pv[St]),st!==St){switch(St){case ha:s.depthFunc(s.NEVER);break;case ua:s.depthFunc(s.ALWAYS);break;case fa:s.depthFunc(s.LESS);break;case hr:s.depthFunc(s.LEQUAL);break;case da:s.depthFunc(s.EQUAL);break;case pa:s.depthFunc(s.GEQUAL);break;case ma:s.depthFunc(s.GREATER);break;case _a:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}st=St}},setLocked:function(St){F=St},setClear:function(St){Tt!==St&&(vt&&(St=1-St),s.clearDepth(St),Tt=St)},reset:function(){F=!1,Q=null,st=null,Tt=null,vt=!1}}}function o(){let F=!1,vt=null,Q=null,st=null,Tt=null,St=null,Zt=null,Ee=null,De=null;return{setTest:function(ue){F||(ue?pt(s.STENCIL_TEST):Nt(s.STENCIL_TEST))},setMask:function(ue){vt!==ue&&!F&&(s.stencilMask(ue),vt=ue)},setFunc:function(ue,We,mn){(Q!==ue||st!==We||Tt!==mn)&&(s.stencilFunc(ue,We,mn),Q=ue,st=We,Tt=mn)},setOp:function(ue,We,mn){(St!==ue||Zt!==We||Ee!==mn)&&(s.stencilOp(ue,We,mn),St=ue,Zt=We,Ee=mn)},setLocked:function(ue){F=ue},setClear:function(ue){De!==ue&&(s.clearStencil(ue),De=ue)},reset:function(){F=!1,vt=null,Q=null,st=null,Tt=null,St=null,Zt=null,Ee=null,De=null}}}const l=new e,c=new i,u=new o,f=new WeakMap,p=new WeakMap;let _={},g={},v=new WeakMap,y=[],E=null,b=!1,x=null,m=null,D=null,R=null,C=null,W=null,U=null,N=new le(0,0,0),B=0,A=!1,w=null,O=null,K=null,j=null,et=null;const at=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let tt=!1,ct=0;const V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(ct=parseFloat(/^WebGL (\d)/.exec(V)[1]),tt=ct>=1):V.indexOf("OpenGL ES")!==-1&&(ct=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),tt=ct>=2);let yt=null,rt={};const _t=s.getParameter(s.SCISSOR_BOX),zt=s.getParameter(s.VIEWPORT),Yt=new Ae().fromArray(_t),J=new Ae().fromArray(zt);function it(F,vt,Q,st){const Tt=new Uint8Array(4),St=s.createTexture();s.bindTexture(F,St),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Zt=0;Zt<Q;Zt++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(vt,0,s.RGBA,1,1,st,0,s.RGBA,s.UNSIGNED_BYTE,Tt):s.texImage2D(vt+Zt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Tt);return St}const ut={};ut[s.TEXTURE_2D]=it(s.TEXTURE_2D,s.TEXTURE_2D,1),ut[s.TEXTURE_CUBE_MAP]=it(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[s.TEXTURE_2D_ARRAY]=it(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ut[s.TEXTURE_3D]=it(s.TEXTURE_3D,s.TEXTURE_3D,1,1),l.setClear(0,0,0,1),c.setClear(1),u.setClear(0),pt(s.DEPTH_TEST),c.setFunc(hr),re(!1),te(rc),pt(s.CULL_FACE),H(si);function pt(F){_[F]!==!0&&(s.enable(F),_[F]=!0)}function Nt(F){_[F]!==!1&&(s.disable(F),_[F]=!1)}function Xt(F,vt){return g[F]!==vt?(s.bindFramebuffer(F,vt),g[F]=vt,F===s.DRAW_FRAMEBUFFER&&(g[s.FRAMEBUFFER]=vt),F===s.FRAMEBUFFER&&(g[s.DRAW_FRAMEBUFFER]=vt),!0):!1}function Kt(F,vt){let Q=y,st=!1;if(F){Q=v.get(vt),Q===void 0&&(Q=[],v.set(vt,Q));const Tt=F.textures;if(Q.length!==Tt.length||Q[0]!==s.COLOR_ATTACHMENT0){for(let St=0,Zt=Tt.length;St<Zt;St++)Q[St]=s.COLOR_ATTACHMENT0+St;Q.length=Tt.length,st=!0}}else Q[0]!==s.BACK&&(Q[0]=s.BACK,st=!0);st&&s.drawBuffers(Q)}function ve(F){return E!==F?(s.useProgram(F),E=F,!0):!1}const Qt={[bi]:s.FUNC_ADD,[Lf]:s.FUNC_SUBTRACT,[If]:s.FUNC_REVERSE_SUBTRACT};Qt[Df]=s.MIN,Qt[Uf]=s.MAX;const Se={[Nf]:s.ZERO,[Of]:s.ONE,[Ff]:s.SRC_COLOR,[la]:s.SRC_ALPHA,[Gf]:s.SRC_ALPHA_SATURATE,[Hf]:s.DST_COLOR,[zf]:s.DST_ALPHA,[Bf]:s.ONE_MINUS_SRC_COLOR,[ca]:s.ONE_MINUS_SRC_ALPHA,[Vf]:s.ONE_MINUS_DST_COLOR,[kf]:s.ONE_MINUS_DST_ALPHA,[Wf]:s.CONSTANT_COLOR,[Xf]:s.ONE_MINUS_CONSTANT_COLOR,[Zf]:s.CONSTANT_ALPHA,[qf]:s.ONE_MINUS_CONSTANT_ALPHA};function H(F,vt,Q,st,Tt,St,Zt,Ee,De,ue){if(F===si){b===!0&&(Nt(s.BLEND),b=!1);return}if(b===!1&&(pt(s.BLEND),b=!0),F!==Rf){if(F!==x||ue!==A){if((m!==bi||C!==bi)&&(s.blendEquation(s.FUNC_ADD),m=bi,C=bi),ue)switch(F){case or:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case sc:s.blendFunc(s.ONE,s.ONE);break;case oc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ac:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case or:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case sc:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case oc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ac:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}D=null,R=null,W=null,U=null,N.set(0,0,0),B=0,x=F,A=ue}return}Tt=Tt||vt,St=St||Q,Zt=Zt||st,(vt!==m||Tt!==C)&&(s.blendEquationSeparate(Qt[vt],Qt[Tt]),m=vt,C=Tt),(Q!==D||st!==R||St!==W||Zt!==U)&&(s.blendFuncSeparate(Se[Q],Se[st],Se[St],Se[Zt]),D=Q,R=st,W=St,U=Zt),(Ee.equals(N)===!1||De!==B)&&(s.blendColor(Ee.r,Ee.g,Ee.b,De),N.copy(Ee),B=De),x=F,A=!1}function Ge(F,vt){F.side===Rn?Nt(s.CULL_FACE):pt(s.CULL_FACE);let Q=F.side===nn;vt&&(Q=!Q),re(Q),F.blending===or&&F.transparent===!1?H(si):H(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),c.setFunc(F.depthFunc),c.setTest(F.depthTest),c.setMask(F.depthWrite),l.setMask(F.colorWrite);const st=F.stencilWrite;u.setTest(st),st&&(u.setMask(F.stencilWriteMask),u.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),u.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),xe(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?pt(s.SAMPLE_ALPHA_TO_COVERAGE):Nt(s.SAMPLE_ALPHA_TO_COVERAGE)}function re(F){w!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),w=F)}function te(F){F!==Af?(pt(s.CULL_FACE),F!==O&&(F===rc?s.cullFace(s.BACK):F===Cf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Nt(s.CULL_FACE),O=F}function Ot(F){F!==K&&(tt&&s.lineWidth(F),K=F)}function xe(F,vt,Q){F?(pt(s.POLYGON_OFFSET_FILL),(j!==vt||et!==Q)&&(s.polygonOffset(vt,Q),j=vt,et=Q)):Nt(s.POLYGON_OFFSET_FILL)}function Bt(F){F?pt(s.SCISSOR_TEST):Nt(s.SCISSOR_TEST)}function P(F){F===void 0&&(F=s.TEXTURE0+at-1),yt!==F&&(s.activeTexture(F),yt=F)}function S(F,vt,Q){Q===void 0&&(yt===null?Q=s.TEXTURE0+at-1:Q=yt);let st=rt[Q];st===void 0&&(st={type:void 0,texture:void 0},rt[Q]=st),(st.type!==F||st.texture!==vt)&&(yt!==Q&&(s.activeTexture(Q),yt=Q),s.bindTexture(F,vt||ut[F]),st.type=F,st.texture=vt)}function X(){const F=rt[yt];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function ot(){try{s.compressedTexImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ht(){try{s.compressedTexImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function nt(){try{s.texSubImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Dt(){try{s.texSubImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Mt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function wt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function oe(){try{s.texStorage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function dt(){try{s.texStorage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ct(){try{s.texImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function kt(){try{s.texImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ht(F){Yt.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),Yt.copy(F))}function At(F){J.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),J.copy(F))}function ae(F,vt){let Q=p.get(vt);Q===void 0&&(Q=new WeakMap,p.set(vt,Q));let st=Q.get(F);st===void 0&&(st=s.getUniformBlockIndex(vt,F.name),Q.set(F,st))}function Gt(F,vt){const st=p.get(vt).get(F);f.get(vt)!==st&&(s.uniformBlockBinding(vt,st,F.__bindingPointIndex),f.set(vt,st))}function pe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),c.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),_={},yt=null,rt={},g={},v=new WeakMap,y=[],E=null,b=!1,x=null,m=null,D=null,R=null,C=null,W=null,U=null,N=new le(0,0,0),B=0,A=!1,w=null,O=null,K=null,j=null,et=null,Yt.set(0,0,s.canvas.width,s.canvas.height),J.set(0,0,s.canvas.width,s.canvas.height),l.reset(),c.reset(),u.reset()}return{buffers:{color:l,depth:c,stencil:u},enable:pt,disable:Nt,bindFramebuffer:Xt,drawBuffers:Kt,useProgram:ve,setBlending:H,setMaterial:Ge,setFlipSided:re,setCullFace:te,setLineWidth:Ot,setPolygonOffset:xe,setScissorTest:Bt,activeTexture:P,bindTexture:S,unbindTexture:X,compressedTexImage2D:ot,compressedTexImage3D:ht,texImage2D:Ct,texImage3D:kt,updateUBOMapping:ae,uniformBlockBinding:Gt,texStorage2D:oe,texStorage3D:dt,texSubImage2D:nt,texSubImage3D:Dt,compressedTexSubImage2D:Mt,compressedTexSubImage3D:wt,scissor:Ht,viewport:At,reset:pe}}function th(s,t,e,i){const o=_v(i);switch(e){case Sh:return s*t;case Th:return s*t;case bh:return s*t*2;case wh:return s*t/o.components*o.byteLength;case sl:return s*t/o.components*o.byteLength;case Ah:return s*t*2/o.components*o.byteLength;case ol:return s*t*2/o.components*o.byteLength;case Eh:return s*t*3/o.components*o.byteLength;case Mn:return s*t*4/o.components*o.byteLength;case al:return s*t*4/o.components*o.byteLength;case ks:case Hs:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Vs:case Gs:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Sa:case Ta:return Math.max(s,16)*Math.max(t,8)/4;case Ma:case Ea:return Math.max(s,8)*Math.max(t,8)/2;case ba:case wa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Aa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ca:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Pa:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Ra:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case La:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Ia:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Da:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ua:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Na:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Oa:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Fa:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Ba:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case za:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case ka:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Ha:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ws:case Va:case Ga:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Ch:case Wa:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Xa:case Za:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _v(s){switch(s){case Yn:case xh:return{byteLength:1,components:1};case Zr:case yh:case qr:return{byteLength:2,components:1};case il:case rl:return{byteLength:2,components:4};case Ri:case nl:case Xn:return{byteLength:4,components:1};case Mh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function gv(s,t,e,i,o,l,c){const u=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new ie,_=new WeakMap;let g;const v=new WeakMap;let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(P,S){return y?new OffscreenCanvas(P,S):qs("canvas")}function b(P,S,X){let ot=1;const ht=Bt(P);if((ht.width>X||ht.height>X)&&(ot=X/Math.max(ht.width,ht.height)),ot<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const nt=Math.floor(ot*ht.width),Dt=Math.floor(ot*ht.height);g===void 0&&(g=E(nt,Dt));const Mt=S?E(nt,Dt):g;return Mt.width=nt,Mt.height=Dt,Mt.getContext("2d").drawImage(P,0,0,nt,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+nt+"x"+Dt+")."),Mt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),P;return P}function x(P){return P.generateMipmaps}function m(P){s.generateMipmap(P)}function D(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function R(P,S,X,ot,ht=!1){if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let nt=S;if(S===s.RED&&(X===s.FLOAT&&(nt=s.R32F),X===s.HALF_FLOAT&&(nt=s.R16F),X===s.UNSIGNED_BYTE&&(nt=s.R8)),S===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(nt=s.R8UI),X===s.UNSIGNED_SHORT&&(nt=s.R16UI),X===s.UNSIGNED_INT&&(nt=s.R32UI),X===s.BYTE&&(nt=s.R8I),X===s.SHORT&&(nt=s.R16I),X===s.INT&&(nt=s.R32I)),S===s.RG&&(X===s.FLOAT&&(nt=s.RG32F),X===s.HALF_FLOAT&&(nt=s.RG16F),X===s.UNSIGNED_BYTE&&(nt=s.RG8)),S===s.RG_INTEGER&&(X===s.UNSIGNED_BYTE&&(nt=s.RG8UI),X===s.UNSIGNED_SHORT&&(nt=s.RG16UI),X===s.UNSIGNED_INT&&(nt=s.RG32UI),X===s.BYTE&&(nt=s.RG8I),X===s.SHORT&&(nt=s.RG16I),X===s.INT&&(nt=s.RG32I)),S===s.RGB_INTEGER&&(X===s.UNSIGNED_BYTE&&(nt=s.RGB8UI),X===s.UNSIGNED_SHORT&&(nt=s.RGB16UI),X===s.UNSIGNED_INT&&(nt=s.RGB32UI),X===s.BYTE&&(nt=s.RGB8I),X===s.SHORT&&(nt=s.RGB16I),X===s.INT&&(nt=s.RGB32I)),S===s.RGBA_INTEGER&&(X===s.UNSIGNED_BYTE&&(nt=s.RGBA8UI),X===s.UNSIGNED_SHORT&&(nt=s.RGBA16UI),X===s.UNSIGNED_INT&&(nt=s.RGBA32UI),X===s.BYTE&&(nt=s.RGBA8I),X===s.SHORT&&(nt=s.RGBA16I),X===s.INT&&(nt=s.RGBA32I)),S===s.RGB&&X===s.UNSIGNED_INT_5_9_9_9_REV&&(nt=s.RGB9_E5),S===s.RGBA){const Dt=ht?to:he.getTransfer(ot);X===s.FLOAT&&(nt=s.RGBA32F),X===s.HALF_FLOAT&&(nt=s.RGBA16F),X===s.UNSIGNED_BYTE&&(nt=Dt===_e?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT_4_4_4_4&&(nt=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(nt=s.RGB5_A1)}return(nt===s.R16F||nt===s.R32F||nt===s.RG16F||nt===s.RG32F||nt===s.RGBA16F||nt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function C(P,S){let X;return P?S===null||S===Ri||S===dr?X=s.DEPTH24_STENCIL8:S===Xn?X=s.DEPTH32F_STENCIL8:S===Zr&&(X=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ri||S===dr?X=s.DEPTH_COMPONENT24:S===Xn?X=s.DEPTH_COMPONENT32F:S===Zr&&(X=s.DEPTH_COMPONENT16),X}function W(P,S){return x(P)===!0||P.isFramebufferTexture&&P.minFilter!==Sn&&P.minFilter!==In?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function U(P){const S=P.target;S.removeEventListener("dispose",U),B(S),S.isVideoTexture&&_.delete(S)}function N(P){const S=P.target;S.removeEventListener("dispose",N),w(S)}function B(P){const S=i.get(P);if(S.__webglInit===void 0)return;const X=P.source,ot=v.get(X);if(ot){const ht=ot[S.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&A(P),Object.keys(ot).length===0&&v.delete(X)}i.remove(P)}function A(P){const S=i.get(P);s.deleteTexture(S.__webglTexture);const X=P.source,ot=v.get(X);delete ot[S.__cacheKey],c.memory.textures--}function w(P){const S=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(S.__webglFramebuffer[ot]))for(let ht=0;ht<S.__webglFramebuffer[ot].length;ht++)s.deleteFramebuffer(S.__webglFramebuffer[ot][ht]);else s.deleteFramebuffer(S.__webglFramebuffer[ot]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[ot])}else{if(Array.isArray(S.__webglFramebuffer))for(let ot=0;ot<S.__webglFramebuffer.length;ot++)s.deleteFramebuffer(S.__webglFramebuffer[ot]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ot=0;ot<S.__webglColorRenderbuffer.length;ot++)S.__webglColorRenderbuffer[ot]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[ot]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const X=P.textures;for(let ot=0,ht=X.length;ot<ht;ot++){const nt=i.get(X[ot]);nt.__webglTexture&&(s.deleteTexture(nt.__webglTexture),c.memory.textures--),i.remove(X[ot])}i.remove(P)}let O=0;function K(){O=0}function j(){const P=O;return P>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+o.maxTextures),O+=1,P}function et(P){const S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function at(P,S){const X=i.get(P);if(P.isVideoTexture&&Ot(P),P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){const ot=P.image;if(ot===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(X,P,S);return}}e.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+S)}function tt(P,S){const X=i.get(P);if(P.version>0&&X.__version!==P.version){J(X,P,S);return}e.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+S)}function ct(P,S){const X=i.get(P);if(P.version>0&&X.__version!==P.version){J(X,P,S);return}e.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+S)}function V(P,S){const X=i.get(P);if(P.version>0&&X.__version!==P.version){it(X,P,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+S)}const yt={[xa]:s.REPEAT,[Ci]:s.CLAMP_TO_EDGE,[ya]:s.MIRRORED_REPEAT},rt={[Sn]:s.NEAREST,[id]:s.NEAREST_MIPMAP_NEAREST,[ps]:s.NEAREST_MIPMAP_LINEAR,[In]:s.LINEAR,[Co]:s.LINEAR_MIPMAP_NEAREST,[Pi]:s.LINEAR_MIPMAP_LINEAR},_t={[ad]:s.NEVER,[dd]:s.ALWAYS,[ld]:s.LESS,[Rh]:s.LEQUAL,[cd]:s.EQUAL,[fd]:s.GEQUAL,[hd]:s.GREATER,[ud]:s.NOTEQUAL};function zt(P,S){if(S.type===Xn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===In||S.magFilter===Co||S.magFilter===ps||S.magFilter===Pi||S.minFilter===In||S.minFilter===Co||S.minFilter===ps||S.minFilter===Pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,yt[S.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,yt[S.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,yt[S.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,rt[S.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,rt[S.minFilter]),S.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,_t[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Sn||S.minFilter!==ps&&S.minFilter!==Pi||S.type===Xn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,o.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Yt(P,S){let X=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",U));const ot=S.source;let ht=v.get(ot);ht===void 0&&(ht={},v.set(ot,ht));const nt=et(S);if(nt!==P.__cacheKey){ht[nt]===void 0&&(ht[nt]={texture:s.createTexture(),usedTimes:0},c.memory.textures++,X=!0),ht[nt].usedTimes++;const Dt=ht[P.__cacheKey];Dt!==void 0&&(ht[P.__cacheKey].usedTimes--,Dt.usedTimes===0&&A(S)),P.__cacheKey=nt,P.__webglTexture=ht[nt].texture}return X}function J(P,S,X){let ot=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ot=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ot=s.TEXTURE_3D);const ht=Yt(P,S),nt=S.source;e.bindTexture(ot,P.__webglTexture,s.TEXTURE0+X);const Dt=i.get(nt);if(nt.version!==Dt.__version||ht===!0){e.activeTexture(s.TEXTURE0+X);const Mt=he.getPrimaries(he.workingColorSpace),wt=S.colorSpace===ri?null:he.getPrimaries(S.colorSpace),oe=S.colorSpace===ri||Mt===wt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let dt=b(S.image,!1,o.maxTextureSize);dt=xe(S,dt);const Ct=l.convert(S.format,S.colorSpace),kt=l.convert(S.type);let Ht=R(S.internalFormat,Ct,kt,S.colorSpace,S.isVideoTexture);zt(ot,S);let At;const ae=S.mipmaps,Gt=S.isVideoTexture!==!0,pe=Dt.__version===void 0||ht===!0,F=nt.dataReady,vt=W(S,dt);if(S.isDepthTexture)Ht=C(S.format===pr,S.type),pe&&(Gt?e.texStorage2D(s.TEXTURE_2D,1,Ht,dt.width,dt.height):e.texImage2D(s.TEXTURE_2D,0,Ht,dt.width,dt.height,0,Ct,kt,null));else if(S.isDataTexture)if(ae.length>0){Gt&&pe&&e.texStorage2D(s.TEXTURE_2D,vt,Ht,ae[0].width,ae[0].height);for(let Q=0,st=ae.length;Q<st;Q++)At=ae[Q],Gt?F&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,At.width,At.height,Ct,kt,At.data):e.texImage2D(s.TEXTURE_2D,Q,Ht,At.width,At.height,0,Ct,kt,At.data);S.generateMipmaps=!1}else Gt?(pe&&e.texStorage2D(s.TEXTURE_2D,vt,Ht,dt.width,dt.height),F&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,dt.width,dt.height,Ct,kt,dt.data)):e.texImage2D(s.TEXTURE_2D,0,Ht,dt.width,dt.height,0,Ct,kt,dt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Gt&&pe&&e.texStorage3D(s.TEXTURE_2D_ARRAY,vt,Ht,ae[0].width,ae[0].height,dt.depth);for(let Q=0,st=ae.length;Q<st;Q++)if(At=ae[Q],S.format!==Mn)if(Ct!==null)if(Gt){if(F)if(S.layerUpdates.size>0){const Tt=th(At.width,At.height,S.format,S.type);for(const St of S.layerUpdates){const Zt=At.data.subarray(St*Tt/At.data.BYTES_PER_ELEMENT,(St+1)*Tt/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,St,At.width,At.height,1,Ct,Zt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,At.width,At.height,dt.depth,Ct,At.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Q,Ht,At.width,At.height,dt.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Gt?F&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,At.width,At.height,dt.depth,Ct,kt,At.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Q,Ht,At.width,At.height,dt.depth,0,Ct,kt,At.data)}else{Gt&&pe&&e.texStorage2D(s.TEXTURE_2D,vt,Ht,ae[0].width,ae[0].height);for(let Q=0,st=ae.length;Q<st;Q++)At=ae[Q],S.format!==Mn?Ct!==null?Gt?F&&e.compressedTexSubImage2D(s.TEXTURE_2D,Q,0,0,At.width,At.height,Ct,At.data):e.compressedTexImage2D(s.TEXTURE_2D,Q,Ht,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?F&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,At.width,At.height,Ct,kt,At.data):e.texImage2D(s.TEXTURE_2D,Q,Ht,At.width,At.height,0,Ct,kt,At.data)}else if(S.isDataArrayTexture)if(Gt){if(pe&&e.texStorage3D(s.TEXTURE_2D_ARRAY,vt,Ht,dt.width,dt.height,dt.depth),F)if(S.layerUpdates.size>0){const Q=th(dt.width,dt.height,S.format,S.type);for(const st of S.layerUpdates){const Tt=dt.data.subarray(st*Q/dt.data.BYTES_PER_ELEMENT,(st+1)*Q/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,st,dt.width,dt.height,1,Ct,kt,Tt)}S.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,Ct,kt,dt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ht,dt.width,dt.height,dt.depth,0,Ct,kt,dt.data);else if(S.isData3DTexture)Gt?(pe&&e.texStorage3D(s.TEXTURE_3D,vt,Ht,dt.width,dt.height,dt.depth),F&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,Ct,kt,dt.data)):e.texImage3D(s.TEXTURE_3D,0,Ht,dt.width,dt.height,dt.depth,0,Ct,kt,dt.data);else if(S.isFramebufferTexture){if(pe)if(Gt)e.texStorage2D(s.TEXTURE_2D,vt,Ht,dt.width,dt.height);else{let Q=dt.width,st=dt.height;for(let Tt=0;Tt<vt;Tt++)e.texImage2D(s.TEXTURE_2D,Tt,Ht,Q,st,0,Ct,kt,null),Q>>=1,st>>=1}}else if(ae.length>0){if(Gt&&pe){const Q=Bt(ae[0]);e.texStorage2D(s.TEXTURE_2D,vt,Ht,Q.width,Q.height)}for(let Q=0,st=ae.length;Q<st;Q++)At=ae[Q],Gt?F&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,Ct,kt,At):e.texImage2D(s.TEXTURE_2D,Q,Ht,Ct,kt,At);S.generateMipmaps=!1}else if(Gt){if(pe){const Q=Bt(dt);e.texStorage2D(s.TEXTURE_2D,vt,Ht,Q.width,Q.height)}F&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Ct,kt,dt)}else e.texImage2D(s.TEXTURE_2D,0,Ht,Ct,kt,dt);x(S)&&m(ot),Dt.__version=nt.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function it(P,S,X){if(S.image.length!==6)return;const ot=Yt(P,S),ht=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+X);const nt=i.get(ht);if(ht.version!==nt.__version||ot===!0){e.activeTexture(s.TEXTURE0+X);const Dt=he.getPrimaries(he.workingColorSpace),Mt=S.colorSpace===ri?null:he.getPrimaries(S.colorSpace),wt=S.colorSpace===ri||Dt===Mt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);const oe=S.isCompressedTexture||S.image[0].isCompressedTexture,dt=S.image[0]&&S.image[0].isDataTexture,Ct=[];for(let st=0;st<6;st++)!oe&&!dt?Ct[st]=b(S.image[st],!0,o.maxCubemapSize):Ct[st]=dt?S.image[st].image:S.image[st],Ct[st]=xe(S,Ct[st]);const kt=Ct[0],Ht=l.convert(S.format,S.colorSpace),At=l.convert(S.type),ae=R(S.internalFormat,Ht,At,S.colorSpace),Gt=S.isVideoTexture!==!0,pe=nt.__version===void 0||ot===!0,F=ht.dataReady;let vt=W(S,kt);zt(s.TEXTURE_CUBE_MAP,S);let Q;if(oe){Gt&&pe&&e.texStorage2D(s.TEXTURE_CUBE_MAP,vt,ae,kt.width,kt.height);for(let st=0;st<6;st++){Q=Ct[st].mipmaps;for(let Tt=0;Tt<Q.length;Tt++){const St=Q[Tt];S.format!==Mn?Ht!==null?Gt?F&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Tt,0,0,St.width,St.height,Ht,St.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Tt,ae,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Tt,0,0,St.width,St.height,Ht,At,St.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Tt,ae,St.width,St.height,0,Ht,At,St.data)}}}else{if(Q=S.mipmaps,Gt&&pe){Q.length>0&&vt++;const st=Bt(Ct[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,vt,ae,st.width,st.height)}for(let st=0;st<6;st++)if(dt){Gt?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Ct[st].width,Ct[st].height,Ht,At,Ct[st].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,ae,Ct[st].width,Ct[st].height,0,Ht,At,Ct[st].data);for(let Tt=0;Tt<Q.length;Tt++){const Zt=Q[Tt].image[st].image;Gt?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Tt+1,0,0,Zt.width,Zt.height,Ht,At,Zt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Tt+1,ae,Zt.width,Zt.height,0,Ht,At,Zt.data)}}else{Gt?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Ht,At,Ct[st]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,ae,Ht,At,Ct[st]);for(let Tt=0;Tt<Q.length;Tt++){const St=Q[Tt];Gt?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Tt+1,0,0,Ht,At,St.image[st]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Tt+1,ae,Ht,At,St.image[st])}}}x(S)&&m(s.TEXTURE_CUBE_MAP),nt.__version=ht.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function ut(P,S,X,ot,ht,nt){const Dt=l.convert(X.format,X.colorSpace),Mt=l.convert(X.type),wt=R(X.internalFormat,Dt,Mt,X.colorSpace),oe=i.get(S),dt=i.get(X);if(dt.__renderTarget=S,!oe.__hasExternalTextures){const Ct=Math.max(1,S.width>>nt),kt=Math.max(1,S.height>>nt);ht===s.TEXTURE_3D||ht===s.TEXTURE_2D_ARRAY?e.texImage3D(ht,nt,wt,Ct,kt,S.depth,0,Dt,Mt,null):e.texImage2D(ht,nt,wt,Ct,kt,0,Dt,Mt,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),te(S)?u.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ot,ht,dt.__webglTexture,0,re(S)):(ht===s.TEXTURE_2D||ht>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ot,ht,dt.__webglTexture,nt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function pt(P,S,X){if(s.bindRenderbuffer(s.RENDERBUFFER,P),S.depthBuffer){const ot=S.depthTexture,ht=ot&&ot.isDepthTexture?ot.type:null,nt=C(S.stencilBuffer,ht),Dt=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Mt=re(S);te(S)?u.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Mt,nt,S.width,S.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,Mt,nt,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,nt,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Dt,s.RENDERBUFFER,P)}else{const ot=S.textures;for(let ht=0;ht<ot.length;ht++){const nt=ot[ht],Dt=l.convert(nt.format,nt.colorSpace),Mt=l.convert(nt.type),wt=R(nt.internalFormat,Dt,Mt,nt.colorSpace),oe=re(S);X&&te(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,oe,wt,S.width,S.height):te(S)?u.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,oe,wt,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,wt,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Nt(P,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ot=i.get(S.depthTexture);ot.__renderTarget=S,(!ot.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),at(S.depthTexture,0);const ht=ot.__webglTexture,nt=re(S);if(S.depthTexture.format===ar)te(S)?u.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ht,0,nt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ht,0);else if(S.depthTexture.format===pr)te(S)?u.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ht,0,nt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ht,0);else throw new Error("Unknown depthTexture format")}function Xt(P){const S=i.get(P),X=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){const ot=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ot){const ht=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ot.removeEventListener("dispose",ht)};ot.addEventListener("dispose",ht),S.__depthDisposeCallback=ht}S.__boundDepthTexture=ot}if(P.depthTexture&&!S.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");Nt(S.__webglFramebuffer,P)}else if(X){S.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[ot]),S.__webglDepthbuffer[ot]===void 0)S.__webglDepthbuffer[ot]=s.createRenderbuffer(),pt(S.__webglDepthbuffer[ot],P,!1);else{const ht=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,nt=S.__webglDepthbuffer[ot];s.bindRenderbuffer(s.RENDERBUFFER,nt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ht,s.RENDERBUFFER,nt)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),pt(S.__webglDepthbuffer,P,!1);else{const ot=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ht),s.framebufferRenderbuffer(s.FRAMEBUFFER,ot,s.RENDERBUFFER,ht)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Kt(P,S,X){const ot=i.get(P);S!==void 0&&ut(ot.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&Xt(P)}function ve(P){const S=P.texture,X=i.get(P),ot=i.get(S);P.addEventListener("dispose",N);const ht=P.textures,nt=P.isWebGLCubeRenderTarget===!0,Dt=ht.length>1;if(Dt||(ot.__webglTexture===void 0&&(ot.__webglTexture=s.createTexture()),ot.__version=S.version,c.memory.textures++),nt){X.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(S.mipmaps&&S.mipmaps.length>0){X.__webglFramebuffer[Mt]=[];for(let wt=0;wt<S.mipmaps.length;wt++)X.__webglFramebuffer[Mt][wt]=s.createFramebuffer()}else X.__webglFramebuffer[Mt]=s.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){X.__webglFramebuffer=[];for(let Mt=0;Mt<S.mipmaps.length;Mt++)X.__webglFramebuffer[Mt]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(Dt)for(let Mt=0,wt=ht.length;Mt<wt;Mt++){const oe=i.get(ht[Mt]);oe.__webglTexture===void 0&&(oe.__webglTexture=s.createTexture(),c.memory.textures++)}if(P.samples>0&&te(P)===!1){X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Mt=0;Mt<ht.length;Mt++){const wt=ht[Mt];X.__webglColorRenderbuffer[Mt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[Mt]);const oe=l.convert(wt.format,wt.colorSpace),dt=l.convert(wt.type),Ct=R(wt.internalFormat,oe,dt,wt.colorSpace,P.isXRRenderTarget===!0),kt=re(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,kt,Ct,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.RENDERBUFFER,X.__webglColorRenderbuffer[Mt])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),pt(X.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(nt){e.bindTexture(s.TEXTURE_CUBE_MAP,ot.__webglTexture),zt(s.TEXTURE_CUBE_MAP,S);for(let Mt=0;Mt<6;Mt++)if(S.mipmaps&&S.mipmaps.length>0)for(let wt=0;wt<S.mipmaps.length;wt++)ut(X.__webglFramebuffer[Mt][wt],P,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,wt);else ut(X.__webglFramebuffer[Mt],P,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);x(S)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let Mt=0,wt=ht.length;Mt<wt;Mt++){const oe=ht[Mt],dt=i.get(oe);e.bindTexture(s.TEXTURE_2D,dt.__webglTexture),zt(s.TEXTURE_2D,oe),ut(X.__webglFramebuffer,P,oe,s.COLOR_ATTACHMENT0+Mt,s.TEXTURE_2D,0),x(oe)&&m(s.TEXTURE_2D)}e.unbindTexture()}else{let Mt=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Mt=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Mt,ot.__webglTexture),zt(Mt,S),S.mipmaps&&S.mipmaps.length>0)for(let wt=0;wt<S.mipmaps.length;wt++)ut(X.__webglFramebuffer[wt],P,S,s.COLOR_ATTACHMENT0,Mt,wt);else ut(X.__webglFramebuffer,P,S,s.COLOR_ATTACHMENT0,Mt,0);x(S)&&m(Mt),e.unbindTexture()}P.depthBuffer&&Xt(P)}function Qt(P){const S=P.textures;for(let X=0,ot=S.length;X<ot;X++){const ht=S[X];if(x(ht)){const nt=D(P),Dt=i.get(ht).__webglTexture;e.bindTexture(nt,Dt),m(nt),e.unbindTexture()}}}const Se=[],H=[];function Ge(P){if(P.samples>0){if(te(P)===!1){const S=P.textures,X=P.width,ot=P.height;let ht=s.COLOR_BUFFER_BIT;const nt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Dt=i.get(P),Mt=S.length>1;if(Mt)for(let wt=0;wt<S.length;wt++)e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let wt=0;wt<S.length;wt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ht|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ht|=s.STENCIL_BUFFER_BIT)),Mt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Dt.__webglColorRenderbuffer[wt]);const oe=i.get(S[wt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,oe,0)}s.blitFramebuffer(0,0,X,ot,0,0,X,ot,ht,s.NEAREST),f===!0&&(Se.length=0,H.length=0,Se.push(s.COLOR_ATTACHMENT0+wt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Se.push(nt),H.push(nt),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,H)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Se))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Mt)for(let wt=0;wt<S.length;wt++){e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.RENDERBUFFER,Dt.__webglColorRenderbuffer[wt]);const oe=i.get(S[wt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.TEXTURE_2D,oe,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&f){const S=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function re(P){return Math.min(o.maxSamples,P.samples)}function te(P){const S=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ot(P){const S=c.render.frame;_.get(P)!==S&&(_.set(P,S),P.update())}function xe(P,S){const X=P.colorSpace,ot=P.format,ht=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||X!==_r&&X!==ri&&(he.getTransfer(X)===_e?(ot!==Mn||ht!==Yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),S}function Bt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(p.width=P.naturalWidth||P.width,p.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(p.width=P.displayWidth,p.height=P.displayHeight):(p.width=P.width,p.height=P.height),p}this.allocateTextureUnit=j,this.resetTextureUnits=K,this.setTexture2D=at,this.setTexture2DArray=tt,this.setTexture3D=ct,this.setTextureCube=V,this.rebindTextures=Kt,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=Qt,this.updateMultisampleRenderTarget=Ge,this.setupDepthRenderbuffer=Xt,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=te}function vv(s,t){function e(i,o=ri){let l;const c=he.getTransfer(o);if(i===Yn)return s.UNSIGNED_BYTE;if(i===il)return s.UNSIGNED_SHORT_4_4_4_4;if(i===rl)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Mh)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===xh)return s.BYTE;if(i===yh)return s.SHORT;if(i===Zr)return s.UNSIGNED_SHORT;if(i===nl)return s.INT;if(i===Ri)return s.UNSIGNED_INT;if(i===Xn)return s.FLOAT;if(i===qr)return s.HALF_FLOAT;if(i===Sh)return s.ALPHA;if(i===Eh)return s.RGB;if(i===Mn)return s.RGBA;if(i===Th)return s.LUMINANCE;if(i===bh)return s.LUMINANCE_ALPHA;if(i===ar)return s.DEPTH_COMPONENT;if(i===pr)return s.DEPTH_STENCIL;if(i===wh)return s.RED;if(i===sl)return s.RED_INTEGER;if(i===Ah)return s.RG;if(i===ol)return s.RG_INTEGER;if(i===al)return s.RGBA_INTEGER;if(i===ks||i===Hs||i===Vs||i===Gs)if(c===_e)if(l=t.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(i===ks)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Hs)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Vs)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Gs)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=t.get("WEBGL_compressed_texture_s3tc"),l!==null){if(i===ks)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Hs)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Vs)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Gs)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ma||i===Sa||i===Ea||i===Ta)if(l=t.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(i===Ma)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Sa)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ea)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ta)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ba||i===wa||i===Aa)if(l=t.get("WEBGL_compressed_texture_etc"),l!==null){if(i===ba||i===wa)return c===_e?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(i===Aa)return c===_e?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ca||i===Pa||i===Ra||i===La||i===Ia||i===Da||i===Ua||i===Na||i===Oa||i===Fa||i===Ba||i===za||i===ka||i===Ha)if(l=t.get("WEBGL_compressed_texture_astc"),l!==null){if(i===Ca)return c===_e?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Pa)return c===_e?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ra)return c===_e?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===La)return c===_e?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ia)return c===_e?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Da)return c===_e?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ua)return c===_e?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Na)return c===_e?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Oa)return c===_e?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Fa)return c===_e?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ba)return c===_e?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===za)return c===_e?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ka)return c===_e?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ha)return c===_e?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ws||i===Va||i===Ga)if(l=t.get("EXT_texture_compression_bptc"),l!==null){if(i===Ws)return c===_e?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Va)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ga)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ch||i===Wa||i===Xa||i===Za)if(l=t.get("EXT_texture_compression_rgtc"),l!==null){if(i===Ws)return l.COMPRESSED_RED_RGTC1_EXT;if(i===Wa)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Xa)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Za)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===dr?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}class xv extends un{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ns extends Be{constructor(){super(),this.isGroup=!0,this.type="Group"}}const yv={type:"move"};class ia{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ns,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ns,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ns,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let o=null,l=null,c=null;const u=this._targetRay,f=this._grip,p=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(p&&t.hand){c=!0;for(const b of t.hand.values()){const x=e.getJointPose(b,i),m=this._getHandJoint(p,b);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}const _=p.joints["index-finger-tip"],g=p.joints["thumb-tip"],v=_.position.distanceTo(g.position),y=.02,E=.005;p.inputState.pinching&&v>y+E?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!p.inputState.pinching&&v<=y-E&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else f!==null&&t.gripSpace&&(l=e.getPose(t.gripSpace,i),l!==null&&(f.matrix.fromArray(l.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,l.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(l.linearVelocity)):f.hasLinearVelocity=!1,l.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(l.angularVelocity)):f.hasAngularVelocity=!1));u!==null&&(o=e.getPose(t.targetRaySpace,i),o===null&&l!==null&&(o=l),o!==null&&(u.matrix.fromArray(o.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,o.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(o.linearVelocity)):u.hasLinearVelocity=!1,o.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(o.angularVelocity)):u.hasAngularVelocity=!1,this.dispatchEvent(yv)))}return u!==null&&(u.visible=o!==null),f!==null&&(f.visible=l!==null),p!==null&&(p.visible=c!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Ns;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Mv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Ev{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const o=new $e,l=t.properties.get(o);l.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=o}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new ci({vertexShader:Mv,fragmentShader:Sv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new dn(new eo(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Tv extends gr{constructor(t,e){super();const i=this;let o=null,l=1,c=null,u="local-floor",f=1,p=null,_=null,g=null,v=null,y=null,E=null;const b=new Ev,x=e.getContextAttributes();let m=null,D=null;const R=[],C=[],W=new ie;let U=null;const N=new un;N.viewport=new Ae;const B=new un;B.viewport=new Ae;const A=[N,B],w=new xv;let O=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let it=R[J];return it===void 0&&(it=new ia,R[J]=it),it.getTargetRaySpace()},this.getControllerGrip=function(J){let it=R[J];return it===void 0&&(it=new ia,R[J]=it),it.getGripSpace()},this.getHand=function(J){let it=R[J];return it===void 0&&(it=new ia,R[J]=it),it.getHandSpace()};function j(J){const it=C.indexOf(J.inputSource);if(it===-1)return;const ut=R[it];ut!==void 0&&(ut.update(J.inputSource,J.frame,p||c),ut.dispatchEvent({type:J.type,data:J.inputSource}))}function et(){o.removeEventListener("select",j),o.removeEventListener("selectstart",j),o.removeEventListener("selectend",j),o.removeEventListener("squeeze",j),o.removeEventListener("squeezestart",j),o.removeEventListener("squeezeend",j),o.removeEventListener("end",et),o.removeEventListener("inputsourceschange",at);for(let J=0;J<R.length;J++){const it=C[J];it!==null&&(C[J]=null,R[J].disconnect(it))}O=null,K=null,b.reset(),t.setRenderTarget(m),y=null,v=null,g=null,o=null,D=null,Yt.stop(),i.isPresenting=!1,t.setPixelRatio(U),t.setSize(W.width,W.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){l=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){u=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||c},this.setReferenceSpace=function(J){p=J},this.getBaseLayer=function(){return v!==null?v:y},this.getBinding=function(){return g},this.getFrame=function(){return E},this.getSession=function(){return o},this.setSession=async function(J){if(o=J,o!==null){if(m=t.getRenderTarget(),o.addEventListener("select",j),o.addEventListener("selectstart",j),o.addEventListener("selectend",j),o.addEventListener("squeeze",j),o.addEventListener("squeezestart",j),o.addEventListener("squeezeend",j),o.addEventListener("end",et),o.addEventListener("inputsourceschange",at),x.xrCompatible!==!0&&await e.makeXRCompatible(),U=t.getPixelRatio(),t.getSize(W),o.renderState.layers===void 0){const it={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:l};y=new XRWebGLLayer(o,e,it),o.updateRenderState({baseLayer:y}),t.setPixelRatio(1),t.setSize(y.framebufferWidth,y.framebufferHeight,!1),D=new Li(y.framebufferWidth,y.framebufferHeight,{format:Mn,type:Yn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let it=null,ut=null,pt=null;x.depth&&(pt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=x.stencil?pr:ar,ut=x.stencil?dr:Ri);const Nt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:l};g=new XRWebGLBinding(o,e),v=g.createProjectionLayer(Nt),o.updateRenderState({layers:[v]}),t.setPixelRatio(1),t.setSize(v.textureWidth,v.textureHeight,!1),D=new Li(v.textureWidth,v.textureHeight,{format:Mn,type:Yn,depthTexture:new Gh(v.textureWidth,v.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(f),p=null,c=await o.requestReferenceSpace(u),Yt.setContext(o),Yt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function at(J){for(let it=0;it<J.removed.length;it++){const ut=J.removed[it],pt=C.indexOf(ut);pt>=0&&(C[pt]=null,R[pt].disconnect(ut))}for(let it=0;it<J.added.length;it++){const ut=J.added[it];let pt=C.indexOf(ut);if(pt===-1){for(let Xt=0;Xt<R.length;Xt++)if(Xt>=C.length){C.push(ut),pt=Xt;break}else if(C[Xt]===null){C[Xt]=ut,pt=Xt;break}if(pt===-1)break}const Nt=R[pt];Nt&&Nt.connect(ut)}}const tt=new Z,ct=new Z;function V(J,it,ut){tt.setFromMatrixPosition(it.matrixWorld),ct.setFromMatrixPosition(ut.matrixWorld);const pt=tt.distanceTo(ct),Nt=it.projectionMatrix.elements,Xt=ut.projectionMatrix.elements,Kt=Nt[14]/(Nt[10]-1),ve=Nt[14]/(Nt[10]+1),Qt=(Nt[9]+1)/Nt[5],Se=(Nt[9]-1)/Nt[5],H=(Nt[8]-1)/Nt[0],Ge=(Xt[8]+1)/Xt[0],re=Kt*H,te=Kt*Ge,Ot=pt/(-H+Ge),xe=Ot*-H;if(it.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(xe),J.translateZ(Ot),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Nt[10]===-1)J.projectionMatrix.copy(it.projectionMatrix),J.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{const Bt=Kt+Ot,P=ve+Ot,S=re-xe,X=te+(pt-xe),ot=Qt*ve/P*Bt,ht=Se*ve/P*Bt;J.projectionMatrix.makePerspective(S,X,ot,ht,Bt,P),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function yt(J,it){it===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(it.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(o===null)return;let it=J.near,ut=J.far;b.texture!==null&&(b.depthNear>0&&(it=b.depthNear),b.depthFar>0&&(ut=b.depthFar)),w.near=B.near=N.near=it,w.far=B.far=N.far=ut,(O!==w.near||K!==w.far)&&(o.updateRenderState({depthNear:w.near,depthFar:w.far}),O=w.near,K=w.far),N.layers.mask=J.layers.mask|2,B.layers.mask=J.layers.mask|4,w.layers.mask=N.layers.mask|B.layers.mask;const pt=J.parent,Nt=w.cameras;yt(w,pt);for(let Xt=0;Xt<Nt.length;Xt++)yt(Nt[Xt],pt);Nt.length===2?V(w,N,B):w.projectionMatrix.copy(N.projectionMatrix),rt(J,w,pt)};function rt(J,it,ut){ut===null?J.matrix.copy(it.matrixWorld):(J.matrix.copy(ut.matrixWorld),J.matrix.invert(),J.matrix.multiply(it.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(it.projectionMatrix),J.projectionMatrixInverse.copy(it.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ya*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(v===null&&y===null))return f},this.setFoveation=function(J){f=J,v!==null&&(v.fixedFoveation=J),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=J)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(w)};let _t=null;function zt(J,it){if(_=it.getViewerPose(p||c),E=it,_!==null){const ut=_.views;y!==null&&(t.setRenderTargetFramebuffer(D,y.framebuffer),t.setRenderTarget(D));let pt=!1;ut.length!==w.cameras.length&&(w.cameras.length=0,pt=!0);for(let Xt=0;Xt<ut.length;Xt++){const Kt=ut[Xt];let ve=null;if(y!==null)ve=y.getViewport(Kt);else{const Se=g.getViewSubImage(v,Kt);ve=Se.viewport,Xt===0&&(t.setRenderTargetTextures(D,Se.colorTexture,v.ignoreDepthValues?void 0:Se.depthStencilTexture),t.setRenderTarget(D))}let Qt=A[Xt];Qt===void 0&&(Qt=new un,Qt.layers.enable(Xt),Qt.viewport=new Ae,A[Xt]=Qt),Qt.matrix.fromArray(Kt.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(Kt.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(ve.x,ve.y,ve.width,ve.height),Xt===0&&(w.matrix.copy(Qt.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),pt===!0&&w.cameras.push(Qt)}const Nt=o.enabledFeatures;if(Nt&&Nt.includes("depth-sensing")){const Xt=g.getDepthInformation(ut[0]);Xt&&Xt.isValid&&Xt.texture&&b.init(t,Xt,o.renderState)}}for(let ut=0;ut<R.length;ut++){const pt=C[ut],Nt=R[ut];pt!==null&&Nt!==void 0&&Nt.update(pt,it,p||c)}_t&&_t(J,it),it.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:it}),E=null}const Yt=new Hh;Yt.setAnimationLoop(zt),this.setAnimationLoop=function(J){_t=J},this.dispose=function(){}}}const Mi=new Dn,bv=new we;function wv(s,t){function e(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function i(x,m){m.color.getRGB(x.fogColor.value,Bh(s)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function o(x,m,D,R,C){m.isMeshBasicMaterial||m.isMeshLambertMaterial?l(x,m):m.isMeshToonMaterial?(l(x,m),g(x,m)):m.isMeshPhongMaterial?(l(x,m),_(x,m)):m.isMeshStandardMaterial?(l(x,m),v(x,m),m.isMeshPhysicalMaterial&&y(x,m,C)):m.isMeshMatcapMaterial?(l(x,m),E(x,m)):m.isMeshDepthMaterial?l(x,m):m.isMeshDistanceMaterial?(l(x,m),b(x,m)):m.isMeshNormalMaterial?l(x,m):m.isLineBasicMaterial?(c(x,m),m.isLineDashedMaterial&&u(x,m)):m.isPointsMaterial?f(x,m,D,R):m.isSpriteMaterial?p(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function l(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,e(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===nn&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,e(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===nn&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,e(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,e(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);const D=t.get(m),R=D.envMap,C=D.envMapRotation;R&&(x.envMap.value=R,Mi.copy(C),Mi.x*=-1,Mi.y*=-1,Mi.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Mi.y*=-1,Mi.z*=-1),x.envMapRotation.value.setFromMatrix4(bv.makeRotationFromEuler(Mi)),x.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,x.aoMapTransform))}function c(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform))}function u(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function f(x,m,D,R){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*D,x.scale.value=R*.5,m.map&&(x.map.value=m.map,e(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function p(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function _(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function g(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function v(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function y(x,m,D){x.ior.value=m.ior,m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===nn&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=D.texture,x.transmissionSamplerSize.value.set(D.width,D.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,x.specularIntensityMapTransform))}function E(x,m){m.matcap&&(x.matcap.value=m.matcap)}function b(x,m){const D=t.get(m).light;x.referencePosition.value.setFromMatrixPosition(D.matrixWorld),x.nearDistance.value=D.shadow.camera.near,x.farDistance.value=D.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:o}}function Av(s,t,e,i){let o={},l={},c=[];const u=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function f(D,R){const C=R.program;i.uniformBlockBinding(D,C)}function p(D,R){let C=o[D.id];C===void 0&&(E(D),C=_(D),o[D.id]=C,D.addEventListener("dispose",x));const W=R.program;i.updateUBOMapping(D,W);const U=t.render.frame;l[D.id]!==U&&(v(D),l[D.id]=U)}function _(D){const R=g();D.__bindingPointIndex=R;const C=s.createBuffer(),W=D.__size,U=D.usage;return s.bindBuffer(s.UNIFORM_BUFFER,C),s.bufferData(s.UNIFORM_BUFFER,W,U),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,R,C),C}function g(){for(let D=0;D<u;D++)if(c.indexOf(D)===-1)return c.push(D),D;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function v(D){const R=o[D.id],C=D.uniforms,W=D.__cache;s.bindBuffer(s.UNIFORM_BUFFER,R);for(let U=0,N=C.length;U<N;U++){const B=Array.isArray(C[U])?C[U]:[C[U]];for(let A=0,w=B.length;A<w;A++){const O=B[A];if(y(O,U,A,W)===!0){const K=O.__offset,j=Array.isArray(O.value)?O.value:[O.value];let et=0;for(let at=0;at<j.length;at++){const tt=j[at],ct=b(tt);typeof tt=="number"||typeof tt=="boolean"?(O.__data[0]=tt,s.bufferSubData(s.UNIFORM_BUFFER,K+et,O.__data)):tt.isMatrix3?(O.__data[0]=tt.elements[0],O.__data[1]=tt.elements[1],O.__data[2]=tt.elements[2],O.__data[3]=0,O.__data[4]=tt.elements[3],O.__data[5]=tt.elements[4],O.__data[6]=tt.elements[5],O.__data[7]=0,O.__data[8]=tt.elements[6],O.__data[9]=tt.elements[7],O.__data[10]=tt.elements[8],O.__data[11]=0):(tt.toArray(O.__data,et),et+=ct.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,K,O.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function y(D,R,C,W){const U=D.value,N=R+"_"+C;if(W[N]===void 0)return typeof U=="number"||typeof U=="boolean"?W[N]=U:W[N]=U.clone(),!0;{const B=W[N];if(typeof U=="number"||typeof U=="boolean"){if(B!==U)return W[N]=U,!0}else if(B.equals(U)===!1)return B.copy(U),!0}return!1}function E(D){const R=D.uniforms;let C=0;const W=16;for(let N=0,B=R.length;N<B;N++){const A=Array.isArray(R[N])?R[N]:[R[N]];for(let w=0,O=A.length;w<O;w++){const K=A[w],j=Array.isArray(K.value)?K.value:[K.value];for(let et=0,at=j.length;et<at;et++){const tt=j[et],ct=b(tt),V=C%W,yt=V%ct.boundary,rt=V+yt;C+=yt,rt!==0&&W-rt<ct.storage&&(C+=W-rt),K.__data=new Float32Array(ct.storage/Float32Array.BYTES_PER_ELEMENT),K.__offset=C,C+=ct.storage}}}const U=C%W;return U>0&&(C+=W-U),D.__size=C,D.__cache={},this}function b(D){const R={boundary:0,storage:0};return typeof D=="number"||typeof D=="boolean"?(R.boundary=4,R.storage=4):D.isVector2?(R.boundary=8,R.storage=8):D.isVector3||D.isColor?(R.boundary=16,R.storage=12):D.isVector4?(R.boundary=16,R.storage=16):D.isMatrix3?(R.boundary=48,R.storage=48):D.isMatrix4?(R.boundary=64,R.storage=64):D.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",D),R}function x(D){const R=D.target;R.removeEventListener("dispose",x);const C=c.indexOf(R.__bindingPointIndex);c.splice(C,1),s.deleteBuffer(o[R.id]),delete o[R.id],delete l[R.id]}function m(){for(const D in o)s.deleteBuffer(o[D]);c=[],o={},l={}}return{bind:f,update:p,dispose:m}}class Cv{constructor(t={}){const{canvas:e=md(),context:i=null,depth:o=!0,stencil:l=!1,alpha:c=!1,antialias:u=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:p=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:g=!1,reverseDepthBuffer:v=!1}=t;this.isWebGLRenderer=!0;let y;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=i.getContextAttributes().alpha}else y=c;const E=new Uint32Array(4),b=new Int32Array(4);let x=null,m=null;const D=[],R=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=hn,this.toneMapping=oi,this.toneMappingExposure=1;const C=this;let W=!1,U=0,N=0,B=null,A=-1,w=null;const O=new Ae,K=new Ae;let j=null;const et=new le(0);let at=0,tt=e.width,ct=e.height,V=1,yt=null,rt=null;const _t=new Ae(0,0,tt,ct),zt=new Ae(0,0,tt,ct);let Yt=!1;const J=new cl;let it=!1,ut=!1;const pt=new we,Nt=new we,Xt=new Z,Kt=new Ae,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Qt=!1;function Se(){return B===null?V:1}let H=i;function Ge(T,z){return e.getContext(T,z)}try{const T={alpha:!0,depth:o,stencil:l,antialias:u,premultipliedAlpha:f,preserveDrawingBuffer:p,powerPreference:_,failIfMajorPerformanceCaveat:g};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${el}`),e.addEventListener("webglcontextlost",st,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",St,!1),H===null){const z="webgl2";if(H=Ge(z,T),H===null)throw Ge(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let re,te,Ot,xe,Bt,P,S,X,ot,ht,nt,Dt,Mt,wt,oe,dt,Ct,kt,Ht,At,ae,Gt,pe,F;function vt(){re=new D_(H),re.init(),Gt=new vv(H,re),te=new A_(H,re,t,Gt),Ot=new mv(H,re),te.reverseDepthBuffer&&v&&Ot.buffers.depth.setReversed(!0),xe=new O_(H),Bt=new tv,P=new gv(H,re,Ot,Bt,te,Gt,xe),S=new P_(C),X=new I_(C),ot=new Gd(H),pe=new b_(H,ot),ht=new U_(H,ot,xe,pe),nt=new B_(H,ht,ot,xe),Ht=new F_(H,te,P),dt=new C_(Bt),Dt=new Qg(C,S,X,re,te,pe,dt),Mt=new wv(C,Bt),wt=new nv,oe=new lv(re),kt=new T_(C,S,X,Ot,nt,y,f),Ct=new dv(C,nt,te),F=new Av(H,xe,te,Ot),At=new w_(H,re,xe),ae=new N_(H,re,xe),xe.programs=Dt.programs,C.capabilities=te,C.extensions=re,C.properties=Bt,C.renderLists=wt,C.shadowMap=Ct,C.state=Ot,C.info=xe}vt();const Q=new Tv(C,H);this.xr=Q,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const T=re.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=re.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(T){T!==void 0&&(V=T,this.setSize(tt,ct,!1))},this.getSize=function(T){return T.set(tt,ct)},this.setSize=function(T,z,q=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}tt=T,ct=z,e.width=Math.floor(T*V),e.height=Math.floor(z*V),q===!0&&(e.style.width=T+"px",e.style.height=z+"px"),this.setViewport(0,0,T,z)},this.getDrawingBufferSize=function(T){return T.set(tt*V,ct*V).floor()},this.setDrawingBufferSize=function(T,z,q){tt=T,ct=z,V=q,e.width=Math.floor(T*q),e.height=Math.floor(z*q),this.setViewport(0,0,T,z)},this.getCurrentViewport=function(T){return T.copy(O)},this.getViewport=function(T){return T.copy(_t)},this.setViewport=function(T,z,q,Y){T.isVector4?_t.set(T.x,T.y,T.z,T.w):_t.set(T,z,q,Y),Ot.viewport(O.copy(_t).multiplyScalar(V).round())},this.getScissor=function(T){return T.copy(zt)},this.setScissor=function(T,z,q,Y){T.isVector4?zt.set(T.x,T.y,T.z,T.w):zt.set(T,z,q,Y),Ot.scissor(K.copy(zt).multiplyScalar(V).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(T){Ot.setScissorTest(Yt=T)},this.setOpaqueSort=function(T){yt=T},this.setTransparentSort=function(T){rt=T},this.getClearColor=function(T){return T.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor.apply(kt,arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha.apply(kt,arguments)},this.clear=function(T=!0,z=!0,q=!0){let Y=0;if(T){let k=!1;if(B!==null){const ft=B.texture.format;k=ft===al||ft===ol||ft===sl}if(k){const ft=B.texture.type,Et=ft===Yn||ft===Ri||ft===Zr||ft===dr||ft===il||ft===rl,Lt=kt.getClearColor(),It=kt.getClearAlpha(),Wt=Lt.r,qt=Lt.g,Rt=Lt.b;Et?(E[0]=Wt,E[1]=qt,E[2]=Rt,E[3]=It,H.clearBufferuiv(H.COLOR,0,E)):(b[0]=Wt,b[1]=qt,b[2]=Rt,b[3]=It,H.clearBufferiv(H.COLOR,0,b))}else Y|=H.COLOR_BUFFER_BIT}z&&(Y|=H.DEPTH_BUFFER_BIT),q&&(Y|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",st,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),wt.dispose(),oe.dispose(),Bt.dispose(),S.dispose(),X.dispose(),nt.dispose(),pe.dispose(),F.dispose(),Dt.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",jr),Q.removeEventListener("sessionend",Jr),Un.stop()};function st(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),W=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),W=!1;const T=xe.autoReset,z=Ct.enabled,q=Ct.autoUpdate,Y=Ct.needsUpdate,k=Ct.type;vt(),xe.autoReset=T,Ct.enabled=z,Ct.autoUpdate=q,Ct.needsUpdate=Y,Ct.type=k}function St(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Zt(T){const z=T.target;z.removeEventListener("dispose",Zt),Ee(z)}function Ee(T){De(T),Bt.remove(T)}function De(T){const z=Bt.get(T).programs;z!==void 0&&(z.forEach(function(q){Dt.releaseProgram(q)}),T.isShaderMaterial&&Dt.releaseShaderCache(T))}this.renderBufferDirect=function(T,z,q,Y,k,ft){z===null&&(z=ve);const Et=k.isMesh&&k.matrixWorld.determinant()<0,Lt=$n(T,z,q,Y,k);Ot.setMaterial(Y,Et);let It=q.index,Wt=1;if(Y.wireframe===!0){if(It=ht.getWireframeAttribute(q),It===void 0)return;Wt=2}const qt=q.drawRange,Rt=q.attributes.position;let ee=qt.start*Wt,fe=(qt.start+qt.count)*Wt;ft!==null&&(ee=Math.max(ee,ft.start*Wt),fe=Math.min(fe,(ft.start+ft.count)*Wt)),It!==null?(ee=Math.max(ee,0),fe=Math.min(fe,It.count)):Rt!=null&&(ee=Math.max(ee,0),fe=Math.min(fe,Rt.count));const me=fe-ee;if(me<0||me===1/0)return;pe.setup(k,Y,Lt,q,It);let Ce,Pt=At;if(It!==null&&(Ce=ot.get(It),Pt=ae,Pt.setIndex(Ce)),k.isMesh)Y.wireframe===!0?(Ot.setLineWidth(Y.wireframeLinewidth*Se()),Pt.setMode(H.LINES)):Pt.setMode(H.TRIANGLES);else if(k.isLine){let mt=Y.linewidth;mt===void 0&&(mt=1),Ot.setLineWidth(mt*Se()),k.isLineSegments?Pt.setMode(H.LINES):k.isLineLoop?Pt.setMode(H.LINE_LOOP):Pt.setMode(H.LINE_STRIP)}else k.isPoints?Pt.setMode(H.POINTS):k.isSprite&&Pt.setMode(H.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Pt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))Pt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const mt=k._multiDrawStarts,Je=k._multiDrawCounts,se=k._multiDrawCount,Ue=It?ot.get(It).bytesPerElement:1,bn=Bt.get(Y).currentProgram.getUniforms();for(let Ft=0;Ft<se;Ft++)bn.setValue(H,"_gl_DrawID",Ft),Pt.render(mt[Ft]/Ue,Je[Ft])}else if(k.isInstancedMesh)Pt.renderInstances(ee,me,k.count);else if(q.isInstancedBufferGeometry){const mt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Je=Math.min(q.instanceCount,mt);Pt.renderInstances(ee,me,Je)}else Pt.render(ee,me)};function ue(T,z,q){T.transparent===!0&&T.side===Rn&&T.forceSinglePass===!1?(T.side=nn,T.needsUpdate=!0,ui(T,z,q),T.side=li,T.needsUpdate=!0,ui(T,z,q),T.side=Rn):ui(T,z,q)}this.compile=function(T,z,q=null){q===null&&(q=T),m=oe.get(q),m.init(z),R.push(m),q.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),T!==q&&T.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),m.setupLights();const Y=new Set;return T.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const ft=k.material;if(ft)if(Array.isArray(ft))for(let Et=0;Et<ft.length;Et++){const Lt=ft[Et];ue(Lt,q,k),Y.add(Lt)}else ue(ft,q,k),Y.add(ft)}),R.pop(),m=null,Y},this.compileAsync=function(T,z,q=null){const Y=this.compile(T,z,q);return new Promise(k=>{function ft(){if(Y.forEach(function(Et){Bt.get(Et).currentProgram.isReady()&&Y.delete(Et)}),Y.size===0){k(T);return}setTimeout(ft,10)}re.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let We=null;function mn(T){We&&We(T)}function jr(){Un.stop()}function Jr(){Un.start()}const Un=new Hh;Un.setAnimationLoop(mn),typeof self<"u"&&Un.setContext(self),this.setAnimationLoop=function(T){We=T,Q.setAnimationLoop(T),T===null?Un.stop():Un.start()},Q.addEventListener("sessionstart",jr),Q.addEventListener("sessionend",Jr),this.render=function(T,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(z),z=Q.getCamera()),T.isScene===!0&&T.onBeforeRender(C,T,z,B),m=oe.get(T,R.length),m.init(z),R.push(m),Nt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),J.setFromProjectionMatrix(Nt),ut=this.localClippingEnabled,it=dt.init(this.clippingPlanes,ut),x=wt.get(T,D.length),x.init(),D.push(x),Q.enabled===!0&&Q.isPresenting===!0){const ft=C.xr.getDepthSensingMesh();ft!==null&&je(ft,z,-1/0,C.sortObjects)}je(T,z,0,C.sortObjects),x.finish(),C.sortObjects===!0&&x.sort(yt,rt),Qt=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,Qt&&kt.addToRenderList(x,T),this.info.render.frame++,it===!0&&dt.beginShadows();const q=m.state.shadowsArray;Ct.render(q,T,z),it===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=x.opaque,k=x.transmissive;if(m.setupLights(),z.isArrayCamera){const ft=z.cameras;if(k.length>0)for(let Et=0,Lt=ft.length;Et<Lt;Et++){const It=ft[Et];yr(Y,k,T,It)}Qt&&kt.render(T);for(let Et=0,Lt=ft.length;Et<Lt;Et++){const It=ft[Et];Ut(x,T,It,It.viewport)}}else k.length>0&&yr(Y,k,T,z),Qt&&kt.render(T),Ut(x,T,z);B!==null&&(P.updateMultisampleRenderTarget(B),P.updateRenderTargetMipmap(B)),T.isScene===!0&&T.onAfterRender(C,T,z),pe.resetDefaultState(),A=-1,w=null,R.pop(),R.length>0?(m=R[R.length-1],it===!0&&dt.setGlobalState(C.clippingPlanes,m.state.camera)):m=null,D.pop(),D.length>0?x=D[D.length-1]:x=null};function je(T,z,q,Y){if(T.visible===!1)return;if(T.layers.test(z.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(z);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||J.intersectsSprite(T)){Y&&Kt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Nt);const Et=nt.update(T),Lt=T.material;Lt.visible&&x.push(T,Et,Lt,q,Kt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||J.intersectsObject(T))){const Et=nt.update(T),Lt=T.material;if(Y&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Kt.copy(T.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),Kt.copy(Et.boundingSphere.center)),Kt.applyMatrix4(T.matrixWorld).applyMatrix4(Nt)),Array.isArray(Lt)){const It=Et.groups;for(let Wt=0,qt=It.length;Wt<qt;Wt++){const Rt=It[Wt],ee=Lt[Rt.materialIndex];ee&&ee.visible&&x.push(T,Et,ee,q,Kt.z,Rt)}}else Lt.visible&&x.push(T,Et,Lt,q,Kt.z,null)}}const ft=T.children;for(let Et=0,Lt=ft.length;Et<Lt;Et++)je(ft[Et],z,q,Y)}function Ut(T,z,q,Y){const k=T.opaque,ft=T.transmissive,Et=T.transparent;m.setupLightsView(q),it===!0&&dt.setGlobalState(C.clippingPlanes,q),Y&&Ot.viewport(O.copy(Y)),k.length>0&&hi(k,z,q),ft.length>0&&hi(ft,z,q),Et.length>0&&hi(Et,z,q),Ot.buffers.depth.setTest(!0),Ot.buffers.depth.setMask(!0),Ot.buffers.color.setMask(!0),Ot.setPolygonOffset(!1)}function yr(T,z,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Y.id]===void 0&&(m.state.transmissionRenderTarget[Y.id]=new Li(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?qr:Yn,minFilter:Pi,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:he.workingColorSpace}));const ft=m.state.transmissionRenderTarget[Y.id],Et=Y.viewport||O;ft.setSize(Et.z,Et.w);const Lt=C.getRenderTarget();C.setRenderTarget(ft),C.getClearColor(et),at=C.getClearAlpha(),at<1&&C.setClearColor(16777215,.5),C.clear(),Qt&&kt.render(q);const It=C.toneMapping;C.toneMapping=oi;const Wt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),m.setupLightsView(Y),it===!0&&dt.setGlobalState(C.clippingPlanes,Y),hi(T,q,Y),P.updateMultisampleRenderTarget(ft),P.updateRenderTargetMipmap(ft),re.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let Rt=0,ee=z.length;Rt<ee;Rt++){const fe=z[Rt],me=fe.object,Ce=fe.geometry,Pt=fe.material,mt=fe.group;if(Pt.side===Rn&&me.layers.test(Y.layers)){const Je=Pt.side;Pt.side=nn,Pt.needsUpdate=!0,Mr(me,q,Y,Ce,Pt,mt),Pt.side=Je,Pt.needsUpdate=!0,qt=!0}}qt===!0&&(P.updateMultisampleRenderTarget(ft),P.updateRenderTargetMipmap(ft))}C.setRenderTarget(Lt),C.setClearColor(et,at),Wt!==void 0&&(Y.viewport=Wt),C.toneMapping=It}function hi(T,z,q){const Y=z.isScene===!0?z.overrideMaterial:null;for(let k=0,ft=T.length;k<ft;k++){const Et=T[k],Lt=Et.object,It=Et.geometry,Wt=Y===null?Et.material:Y,qt=Et.group;Lt.layers.test(q.layers)&&Mr(Lt,z,q,It,Wt,qt)}}function Mr(T,z,q,Y,k,ft){T.onBeforeRender(C,z,q,Y,k,ft),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),k.onBeforeRender(C,z,q,Y,T,ft),k.transparent===!0&&k.side===Rn&&k.forceSinglePass===!1?(k.side=nn,k.needsUpdate=!0,C.renderBufferDirect(q,z,Y,k,T,ft),k.side=li,k.needsUpdate=!0,C.renderBufferDirect(q,z,Y,k,T,ft),k.side=Rn):C.renderBufferDirect(q,z,Y,k,T,ft),T.onAfterRender(C,z,q,Y,k,ft)}function ui(T,z,q){z.isScene!==!0&&(z=ve);const Y=Bt.get(T),k=m.state.lights,ft=m.state.shadowsArray,Et=k.state.version,Lt=Dt.getParameters(T,k.state,ft,z,q),It=Dt.getProgramCacheKey(Lt);let Wt=Y.programs;Y.environment=T.isMeshStandardMaterial?z.environment:null,Y.fog=z.fog,Y.envMap=(T.isMeshStandardMaterial?X:S).get(T.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&T.envMap===null?z.environmentRotation:T.envMapRotation,Wt===void 0&&(T.addEventListener("dispose",Zt),Wt=new Map,Y.programs=Wt);let qt=Wt.get(It);if(qt!==void 0){if(Y.currentProgram===qt&&Y.lightsStateVersion===Et)return Sr(T,Lt),qt}else Lt.uniforms=Dt.getUniforms(T),T.onBeforeCompile(Lt,C),qt=Dt.acquireProgram(Lt,It),Wt.set(It,qt),Y.uniforms=Lt.uniforms;const Rt=Y.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Rt.clippingPlanes=dt.uniform),Sr(T,Lt),Y.needsLights=ro(T),Y.lightsStateVersion=Et,Y.needsLights&&(Rt.ambientLightColor.value=k.state.ambient,Rt.lightProbe.value=k.state.probe,Rt.directionalLights.value=k.state.directional,Rt.directionalLightShadows.value=k.state.directionalShadow,Rt.spotLights.value=k.state.spot,Rt.spotLightShadows.value=k.state.spotShadow,Rt.rectAreaLights.value=k.state.rectArea,Rt.ltc_1.value=k.state.rectAreaLTC1,Rt.ltc_2.value=k.state.rectAreaLTC2,Rt.pointLights.value=k.state.point,Rt.pointLightShadows.value=k.state.pointShadow,Rt.hemisphereLights.value=k.state.hemi,Rt.directionalShadowMap.value=k.state.directionalShadowMap,Rt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Rt.spotShadowMap.value=k.state.spotShadowMap,Rt.spotLightMatrix.value=k.state.spotLightMatrix,Rt.spotLightMap.value=k.state.spotLightMap,Rt.pointShadowMap.value=k.state.pointShadowMap,Rt.pointShadowMatrix.value=k.state.pointShadowMatrix),Y.currentProgram=qt,Y.uniformsList=null,qt}function Ui(T){if(T.uniformsList===null){const z=T.currentProgram.getUniforms();T.uniformsList=Xs.seqWithValue(z.seq,T.uniforms)}return T.uniformsList}function Sr(T,z){const q=Bt.get(T);q.outputColorSpace=z.outputColorSpace,q.batching=z.batching,q.batchingColor=z.batchingColor,q.instancing=z.instancing,q.instancingColor=z.instancingColor,q.instancingMorph=z.instancingMorph,q.skinning=z.skinning,q.morphTargets=z.morphTargets,q.morphNormals=z.morphNormals,q.morphColors=z.morphColors,q.morphTargetsCount=z.morphTargetsCount,q.numClippingPlanes=z.numClippingPlanes,q.numIntersection=z.numClipIntersection,q.vertexAlphas=z.vertexAlphas,q.vertexTangents=z.vertexTangents,q.toneMapping=z.toneMapping}function $n(T,z,q,Y,k){z.isScene!==!0&&(z=ve),P.resetTextureUnits();const ft=z.fog,Et=Y.isMeshStandardMaterial?z.environment:null,Lt=B===null?C.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:_r,It=(Y.isMeshStandardMaterial?X:S).get(Y.envMap||Et),Wt=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,qt=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Rt=!!q.morphAttributes.position,ee=!!q.morphAttributes.normal,fe=!!q.morphAttributes.color;let me=oi;Y.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(me=C.toneMapping);const Ce=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Pt=Ce!==void 0?Ce.length:0,mt=Bt.get(Y),Je=m.state.lights;if(it===!0&&(ut===!0||T!==w)){const Qe=T===w&&Y.id===A;dt.setState(Y,T,Qe)}let se=!1;Y.version===mt.__version?(mt.needsLights&&mt.lightsStateVersion!==Je.state.version||mt.outputColorSpace!==Lt||k.isBatchedMesh&&mt.batching===!1||!k.isBatchedMesh&&mt.batching===!0||k.isBatchedMesh&&mt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&mt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&mt.instancing===!1||!k.isInstancedMesh&&mt.instancing===!0||k.isSkinnedMesh&&mt.skinning===!1||!k.isSkinnedMesh&&mt.skinning===!0||k.isInstancedMesh&&mt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&mt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&mt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&mt.instancingMorph===!1&&k.morphTexture!==null||mt.envMap!==It||Y.fog===!0&&mt.fog!==ft||mt.numClippingPlanes!==void 0&&(mt.numClippingPlanes!==dt.numPlanes||mt.numIntersection!==dt.numIntersection)||mt.vertexAlphas!==Wt||mt.vertexTangents!==qt||mt.morphTargets!==Rt||mt.morphNormals!==ee||mt.morphColors!==fe||mt.toneMapping!==me||mt.morphTargetsCount!==Pt)&&(se=!0):(se=!0,mt.__version=Y.version);let Ue=mt.currentProgram;se===!0&&(Ue=ui(Y,z,k));let bn=!1,Ft=!1,ye=!1;const de=Ue.getUniforms(),Xe=mt.uniforms;if(Ot.useProgram(Ue.program)&&(bn=!0,Ft=!0,ye=!0),Y.id!==A&&(A=Y.id,Ft=!0),bn||w!==T){Ot.buffers.depth.getReversed()?(pt.copy(T.projectionMatrix),gd(pt),vd(pt),de.setValue(H,"projectionMatrix",pt)):de.setValue(H,"projectionMatrix",T.projectionMatrix),de.setValue(H,"viewMatrix",T.matrixWorldInverse);const rn=de.map.cameraPosition;rn!==void 0&&rn.setValue(H,Xt.setFromMatrixPosition(T.matrixWorld)),te.logarithmicDepthBuffer&&de.setValue(H,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&de.setValue(H,"isOrthographic",T.isOrthographicCamera===!0),w!==T&&(w=T,Ft=!0,ye=!0)}if(k.isSkinnedMesh){de.setOptional(H,k,"bindMatrix"),de.setOptional(H,k,"bindMatrixInverse");const Qe=k.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),de.setValue(H,"boneTexture",Qe.boneTexture,P))}k.isBatchedMesh&&(de.setOptional(H,k,"batchingTexture"),de.setValue(H,"batchingTexture",k._matricesTexture,P),de.setOptional(H,k,"batchingIdTexture"),de.setValue(H,"batchingIdTexture",k._indirectTexture,P),de.setOptional(H,k,"batchingColorTexture"),k._colorsTexture!==null&&de.setValue(H,"batchingColorTexture",k._colorsTexture,P));const Ne=q.morphAttributes;if((Ne.position!==void 0||Ne.normal!==void 0||Ne.color!==void 0)&&Ht.update(k,q,Ue),(Ft||mt.receiveShadow!==k.receiveShadow)&&(mt.receiveShadow=k.receiveShadow,de.setValue(H,"receiveShadow",k.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Xe.envMap.value=It,Xe.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&z.environment!==null&&(Xe.envMapIntensity.value=z.environmentIntensity),Ft&&(de.setValue(H,"toneMappingExposure",C.toneMappingExposure),mt.needsLights&&Qr(Xe,ye),ft&&Y.fog===!0&&Mt.refreshFogUniforms(Xe,ft),Mt.refreshMaterialUniforms(Xe,Y,V,ct,m.state.transmissionRenderTarget[T.id]),Xs.upload(H,Ui(mt),Xe,P)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Xs.upload(H,Ui(mt),Xe,P),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&de.setValue(H,"center",k.center),de.setValue(H,"modelViewMatrix",k.modelViewMatrix),de.setValue(H,"normalMatrix",k.normalMatrix),de.setValue(H,"modelMatrix",k.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const Qe=Y.uniformsGroups;for(let rn=0,ke=Qe.length;rn<ke;rn++){const be=Qe[rn];F.update(be,Ue),F.bind(be,Ue)}}return Ue}function Qr(T,z){T.ambientLightColor.needsUpdate=z,T.lightProbe.needsUpdate=z,T.directionalLights.needsUpdate=z,T.directionalLightShadows.needsUpdate=z,T.pointLights.needsUpdate=z,T.pointLightShadows.needsUpdate=z,T.spotLights.needsUpdate=z,T.spotLightShadows.needsUpdate=z,T.rectAreaLights.needsUpdate=z,T.hemisphereLights.needsUpdate=z}function ro(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(T,z,q){Bt.get(T.texture).__webglTexture=z,Bt.get(T.depthTexture).__webglTexture=q;const Y=Bt.get(T);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=q===void 0,Y.__autoAllocateDepthBuffer||re.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,z){const q=Bt.get(T);q.__webglFramebuffer=z,q.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(T,z=0,q=0){B=T,U=z,N=q;let Y=!0,k=null,ft=!1,Et=!1;if(T){const It=Bt.get(T);if(It.__useDefaultFramebuffer!==void 0)Ot.bindFramebuffer(H.FRAMEBUFFER,null),Y=!1;else if(It.__webglFramebuffer===void 0)P.setupRenderTarget(T);else if(It.__hasExternalTextures)P.rebindTextures(T,Bt.get(T.texture).__webglTexture,Bt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Rt=T.depthTexture;if(It.__boundDepthTexture!==Rt){if(Rt!==null&&Bt.has(Rt)&&(T.width!==Rt.image.width||T.height!==Rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(T)}}const Wt=T.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Et=!0);const qt=Bt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(qt[z])?k=qt[z][q]:k=qt[z],ft=!0):T.samples>0&&P.useMultisampledRTT(T)===!1?k=Bt.get(T).__webglMultisampledFramebuffer:Array.isArray(qt)?k=qt[q]:k=qt,O.copy(T.viewport),K.copy(T.scissor),j=T.scissorTest}else O.copy(_t).multiplyScalar(V).floor(),K.copy(zt).multiplyScalar(V).floor(),j=Yt;if(Ot.bindFramebuffer(H.FRAMEBUFFER,k)&&Y&&Ot.drawBuffers(T,k),Ot.viewport(O),Ot.scissor(K),Ot.setScissorTest(j),ft){const It=Bt.get(T.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+z,It.__webglTexture,q)}else if(Et){const It=Bt.get(T.texture),Wt=z||0;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,It.__webglTexture,q||0,Wt)}A=-1},this.readRenderTargetPixels=function(T,z,q,Y,k,ft,Et){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=Bt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Et!==void 0&&(Lt=Lt[Et]),Lt){Ot.bindFramebuffer(H.FRAMEBUFFER,Lt);try{const It=T.texture,Wt=It.format,qt=It.type;if(!te.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!te.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=T.width-Y&&q>=0&&q<=T.height-k&&H.readPixels(z,q,Y,k,Gt.convert(Wt),Gt.convert(qt),ft)}finally{const It=B!==null?Bt.get(B).__webglFramebuffer:null;Ot.bindFramebuffer(H.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(T,z,q,Y,k,ft,Et){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=Bt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Et!==void 0&&(Lt=Lt[Et]),Lt){const It=T.texture,Wt=It.format,qt=It.type;if(!te.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=T.width-Y&&q>=0&&q<=T.height-k){Ot.bindFramebuffer(H.FRAMEBUFFER,Lt);const Rt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Rt),H.bufferData(H.PIXEL_PACK_BUFFER,ft.byteLength,H.STREAM_READ),H.readPixels(z,q,Y,k,Gt.convert(Wt),Gt.convert(qt),0);const ee=B!==null?Bt.get(B).__webglFramebuffer:null;Ot.bindFramebuffer(H.FRAMEBUFFER,ee);const fe=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await _d(H,fe,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Rt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,ft),H.deleteBuffer(Rt),H.deleteSync(fe),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,z=null,q=0){T.isTexture!==!0&&(Vr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,T=arguments[1]);const Y=Math.pow(2,-q),k=Math.floor(T.image.width*Y),ft=Math.floor(T.image.height*Y),Et=z!==null?z.x:0,Lt=z!==null?z.y:0;P.setTexture2D(T,0),H.copyTexSubImage2D(H.TEXTURE_2D,q,0,0,Et,Lt,k,ft),Ot.unbindTexture()},this.copyTextureToTexture=function(T,z,q=null,Y=null,k=0){T.isTexture!==!0&&(Vr("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,T=arguments[1],z=arguments[2],k=arguments[3]||0,q=null);let ft,Et,Lt,It,Wt,qt,Rt,ee,fe;const me=T.isCompressedTexture?T.mipmaps[k]:T.image;q!==null?(ft=q.max.x-q.min.x,Et=q.max.y-q.min.y,Lt=q.isBox3?q.max.z-q.min.z:1,It=q.min.x,Wt=q.min.y,qt=q.isBox3?q.min.z:0):(ft=me.width,Et=me.height,Lt=me.depth||1,It=0,Wt=0,qt=0),Y!==null?(Rt=Y.x,ee=Y.y,fe=Y.z):(Rt=0,ee=0,fe=0);const Ce=Gt.convert(z.format),Pt=Gt.convert(z.type);let mt;z.isData3DTexture?(P.setTexture3D(z,0),mt=H.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(P.setTexture2DArray(z,0),mt=H.TEXTURE_2D_ARRAY):(P.setTexture2D(z,0),mt=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,z.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,z.unpackAlignment);const Je=H.getParameter(H.UNPACK_ROW_LENGTH),se=H.getParameter(H.UNPACK_IMAGE_HEIGHT),Ue=H.getParameter(H.UNPACK_SKIP_PIXELS),bn=H.getParameter(H.UNPACK_SKIP_ROWS),Ft=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,me.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,me.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,It),H.pixelStorei(H.UNPACK_SKIP_ROWS,Wt),H.pixelStorei(H.UNPACK_SKIP_IMAGES,qt);const ye=T.isDataArrayTexture||T.isData3DTexture,de=z.isDataArrayTexture||z.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){const Xe=Bt.get(T),Ne=Bt.get(z),Qe=Bt.get(Xe.__renderTarget),rn=Bt.get(Ne.__renderTarget);Ot.bindFramebuffer(H.READ_FRAMEBUFFER,Qe.__webglFramebuffer),Ot.bindFramebuffer(H.DRAW_FRAMEBUFFER,rn.__webglFramebuffer);for(let ke=0;ke<Lt;ke++)ye&&H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Bt.get(T).__webglTexture,k,qt+ke),T.isDepthTexture?(de&&H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Bt.get(z).__webglTexture,k,fe+ke),H.blitFramebuffer(It,Wt,ft,Et,Rt,ee,ft,Et,H.DEPTH_BUFFER_BIT,H.NEAREST)):de?H.copyTexSubImage3D(mt,k,Rt,ee,fe+ke,It,Wt,ft,Et):H.copyTexSubImage2D(mt,k,Rt,ee,fe+ke,It,Wt,ft,Et);Ot.bindFramebuffer(H.READ_FRAMEBUFFER,null),Ot.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else de?T.isDataTexture||T.isData3DTexture?H.texSubImage3D(mt,k,Rt,ee,fe,ft,Et,Lt,Ce,Pt,me.data):z.isCompressedArrayTexture?H.compressedTexSubImage3D(mt,k,Rt,ee,fe,ft,Et,Lt,Ce,me.data):H.texSubImage3D(mt,k,Rt,ee,fe,ft,Et,Lt,Ce,Pt,me):T.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,k,Rt,ee,ft,Et,Ce,Pt,me.data):T.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,k,Rt,ee,me.width,me.height,Ce,me.data):H.texSubImage2D(H.TEXTURE_2D,k,Rt,ee,ft,Et,Ce,Pt,me);H.pixelStorei(H.UNPACK_ROW_LENGTH,Je),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,se),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Ue),H.pixelStorei(H.UNPACK_SKIP_ROWS,bn),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Ft),k===0&&z.generateMipmaps&&H.generateMipmap(mt),Ot.unbindTexture()},this.copyTextureToTexture3D=function(T,z,q=null,Y=null,k=0){return T.isTexture!==!0&&(Vr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,Y=arguments[1]||null,T=arguments[2],z=arguments[3],k=arguments[4]||0),Vr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,z,q,Y,k)},this.initRenderTarget=function(T){Bt.get(T).__webglFramebuffer===void 0&&P.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?P.setTextureCube(T,0):T.isData3DTexture?P.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?P.setTexture2DArray(T,0):P.setTexture2D(T,0),Ot.unbindTexture()},this.resetState=function(){U=0,N=0,B=null,Ot.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}}class ul{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new le(t),this.near=e,this.far=i}clone(){return new ul(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Pv extends Be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Rv{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=qa,this.updateRanges=[],this.version=0,this.uuid=ai()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let o=0,l=this.stride;o<l;o++)this.array[t+o]=e.array[i+o];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ai()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ai()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const qe=new Z;class $s{constructor(t,e,i,o=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=o}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Ln(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ge(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ln(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ln(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ln(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ln(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),i=ge(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),i=ge(i,this.array),o=ge(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=o,this}setXYZW(t,e,i,o,l){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),i=ge(i,this.array),o=ge(o,this.array),l=ge(l,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=o,this.data.array[t+3]=l,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const o=i*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)e.push(this.data.array[o+l])}return new En(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new $s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const o=i*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)e.push(this.data.array[o+l])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Yh extends vr{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let er;const Fr=new Z,nr=new Z,ir=new Z,rr=new ie,Br=new ie,$h=new we,Os=new Z,zr=new Z,Fs=new Z,eh=new ie,ra=new ie,nh=new ie;class Lv extends Be{constructor(t=new Yh){if(super(),this.isSprite=!0,this.type="Sprite",er===void 0){er=new Tn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Rv(e,5);er.setIndex([0,1,2,0,2,3]),er.setAttribute("position",new $s(i,3,0,!1)),er.setAttribute("uv",new $s(i,2,3,!1))}this.geometry=er,this.material=t,this.center=new ie(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),nr.setFromMatrixScale(this.matrixWorld),$h.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ir.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&nr.multiplyScalar(-ir.z);const i=this.material.rotation;let o,l;i!==0&&(l=Math.cos(i),o=Math.sin(i));const c=this.center;Bs(Os.set(-.5,-.5,0),ir,c,nr,o,l),Bs(zr.set(.5,-.5,0),ir,c,nr,o,l),Bs(Fs.set(.5,.5,0),ir,c,nr,o,l),eh.set(0,0),ra.set(1,0),nh.set(1,1);let u=t.ray.intersectTriangle(Os,zr,Fs,!1,Fr);if(u===null&&(Bs(zr.set(-.5,.5,0),ir,c,nr,o,l),ra.set(0,1),u=t.ray.intersectTriangle(Os,Fs,zr,!1,Fr),u===null))return;const f=t.ray.origin.distanceTo(Fr);f<t.near||f>t.far||e.push({distance:f,point:Fr.clone(),uv:fn.getInterpolation(Fr,Os,zr,Fs,eh,ra,nh,new ie),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Bs(s,t,e,i,o,l){rr.subVectors(s,e).addScalar(.5).multiply(i),o!==void 0?(Br.x=l*rr.x-o*rr.y,Br.y=o*rr.x+l*rr.y):Br.copy(rr),s.copy(t),s.x+=Br.x,s.y+=Br.y,s.applyMatrix4($h)}class Iv extends $e{constructor(t,e,i,o,l,c,u,f,p){super(t,e,i,o,l,c,u,f,p),this.isCanvasTexture=!0,this.needsUpdate=!0}}class fl extends Tn{constructor(t=1,e=1,i=1,o=32,l=1,c=!1,u=0,f=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:o,heightSegments:l,openEnded:c,thetaStart:u,thetaLength:f};const p=this;o=Math.floor(o),l=Math.floor(l);const _=[],g=[],v=[],y=[];let E=0;const b=[],x=i/2;let m=0;D(),c===!1&&(t>0&&R(!0),e>0&&R(!1)),this.setIndex(_),this.setAttribute("position",new Ke(g,3)),this.setAttribute("normal",new Ke(v,3)),this.setAttribute("uv",new Ke(y,2));function D(){const C=new Z,W=new Z;let U=0;const N=(e-t)/i;for(let B=0;B<=l;B++){const A=[],w=B/l,O=w*(e-t)+t;for(let K=0;K<=o;K++){const j=K/o,et=j*f+u,at=Math.sin(et),tt=Math.cos(et);W.x=O*at,W.y=-w*i+x,W.z=O*tt,g.push(W.x,W.y,W.z),C.set(at,N,tt).normalize(),v.push(C.x,C.y,C.z),y.push(j,1-w),A.push(E++)}b.push(A)}for(let B=0;B<o;B++)for(let A=0;A<l;A++){const w=b[A][B],O=b[A+1][B],K=b[A+1][B+1],j=b[A][B+1];(t>0||A!==0)&&(_.push(w,O,j),U+=3),(e>0||A!==l-1)&&(_.push(O,K,j),U+=3)}p.addGroup(m,U,0),m+=U}function R(C){const W=E,U=new ie,N=new Z;let B=0;const A=C===!0?t:e,w=C===!0?1:-1;for(let K=1;K<=o;K++)g.push(0,x*w,0),v.push(0,w,0),y.push(.5,.5),E++;const O=E;for(let K=0;K<=o;K++){const et=K/o*f+u,at=Math.cos(et),tt=Math.sin(et);N.x=A*tt,N.y=x*w,N.z=A*at,g.push(N.x,N.y,N.z),v.push(0,w,0),U.x=at*.5+.5,U.y=tt*.5*w+.5,y.push(U.x,U.y),E++}for(let K=0;K<o;K++){const j=W+K,et=O+K;C===!0?_.push(et,et+1,j):_.push(et+1,et,j),B+=3}p.addGroup(m,B,C===!0?1:2),m+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fl(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class dl extends fl{constructor(t=1,e=1,i=32,o=1,l=!1,c=0,u=Math.PI*2){super(0,t,e,i,o,l,c,u),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:o,openEnded:l,thetaStart:c,thetaLength:u}}static fromJSON(t){return new dl(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class pl extends Tn{constructor(t=1,e=32,i=16,o=0,l=Math.PI*2,c=0,u=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:o,phiLength:l,thetaStart:c,thetaLength:u},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const f=Math.min(c+u,Math.PI);let p=0;const _=[],g=new Z,v=new Z,y=[],E=[],b=[],x=[];for(let m=0;m<=i;m++){const D=[],R=m/i;let C=0;m===0&&c===0?C=.5/e:m===i&&f===Math.PI&&(C=-.5/e);for(let W=0;W<=e;W++){const U=W/e;g.x=-t*Math.cos(o+U*l)*Math.sin(c+R*u),g.y=t*Math.cos(c+R*u),g.z=t*Math.sin(o+U*l)*Math.sin(c+R*u),E.push(g.x,g.y,g.z),v.copy(g).normalize(),b.push(v.x,v.y,v.z),x.push(U+C,1-R),D.push(p++)}_.push(D)}for(let m=0;m<i;m++)for(let D=0;D<e;D++){const R=_[m][D+1],C=_[m][D],W=_[m+1][D],U=_[m+1][D+1];(m!==0||c>0)&&y.push(R,C,U),(m!==i-1||f<Math.PI)&&y.push(C,W,U)}this.setIndex(y),this.setAttribute("position",new Ke(E,3)),this.setAttribute("normal",new Ke(b,3)),this.setAttribute("uv",new Ke(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pl(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Dv extends vr{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ph,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Kh extends Be{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new le(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Uv extends Kh{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new le(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const sa=new we,ih=new Z,rh=new Z;class Nv{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.map=null,this.mapPass=null,this.matrix=new we,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cl,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;ih.setFromMatrixPosition(t.matrixWorld),e.position.copy(ih),rh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(rh),e.updateMatrixWorld(),sa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sa),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(sa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Ov extends Nv{constructor(){super(new Vh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Fv extends Kh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.target=new Be,this.shadow=new Ov}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:el}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=el);function Bv(s){const t=document.createElement("canvas");t.width=512,t.height=128;const e=t.getContext("2d");e.fillStyle="rgba(15, 23, 42, 0.85)",e.fillRect(0,0,t.width,t.height),e.fillStyle="#ffffff",e.font="48px system-ui, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(s,t.width/2,t.height/2);const i=new Lv(new Yh({map:new Iv(t)}));return i.scale.set(700,175,1),i}function zv(s,t,e,i,o,l){const c=new Pv;c.background=new le("#0f172a"),c.fog=new ul("#0f172a",9e3,22e3);const u=s.clientWidth||300,f=s.clientHeight||200,p=new un(60,u/f,.5,4e4),_=new Cv({antialias:!0});_.setSize(u,f),s.appendChild(_.domElement),c.add(new Uv("#ffffff","#334155",1.2));const g=new Fv("#ffffff",1.5);g.position.set(1,2,1),c.add(g);const v=[],y=[],E=[],b=new le;for(const U of e){const{dx:N,dy:B}=ic(U.lat,U.lon,t.lat,t.lon);v.push(N,U.elevation,-B);const A=Math.min(1,Math.max(0,U.elevation/2500));b.setHSL(.33-.33*A,.45,.25+.45*A),y.push(b.r,b.g,b.b)}for(let U=0;U<i-1;U++)for(let N=0;N<i-1;N++){const B=U*i+N,A=B+1,w=B+i,O=w+1;E.push(B,w,A,A,w,O)}const x=new Tn;x.setAttribute("position",new Ke(v,3)),x.setAttribute("color",new Ke(y,3)),x.setIndex(E),x.computeVertexNormals(),c.add(new dn(x,new Dv({vertexColors:!0,side:Rn})));const m=new dn(new pl(40,16,16),new Ys({color:"#2563eb"}));m.position.set(0,l+40,0),c.add(m);for(const U of o){const{dx:N,dy:B}=ic(U.lat,U.lon,t.lat,t.lon);if(Math.abs(N)>8e3||Math.abs(B)>8e3)continue;const A=new dn(new dl(50,150,16),new Ys({color:"#dc2626"}));A.position.set(N,U.elevation+75,-B),c.add(A);const w=Bv(U.name);w.position.set(N,U.elevation+220,-B),c.add(w)}const D=l+2;p.position.set(0,D,0);let R=0;function C(){const U=R*Math.PI/180;p.lookAt(Math.sin(U)*1e3,D,-Math.cos(U)*1e3),_.render(c,p)}function W(){const U=s.clientWidth||300,N=s.clientHeight||200;p.aspect=U/N,p.updateProjectionMatrix(),_.setSize(U,N),C()}return window.addEventListener("resize",W),C(),{updateHeading(U){R=U,C()},refresh(){W()},dispose(){window.removeEventListener("resize",W),x.dispose(),_.dispose(),_.domElement.parentElement===s&&s.removeChild(_.domElement)}}}const jh=60,kv=2e4,Hv=50,Vv=10,Gv=10,Wv=50,Xv=14,sh=16,oa=55,Zv=60,Jh="around-me-favoris",qv=500,Ka=3,Yv={0:"N",90:"E",180:"S",270:"O"};function $v(){try{const s=localStorage.getItem(Jh),t=s===null?[]:JSON.parse(s);return Array.isArray(t)?t:[]}catch{return[]}}const gt={lat:null,lon:null,heading:null,places:[],stream:null,terrainScene:null,userElevation:null,placeElevations:new Map,selectedId:null,favorites:new Set($v())};function Te(s){return document.querySelector(s)}const Kv=Te("#commune"),jv=Te("#heading"),pn=Te("#status"),kr=Te("#places-list"),Jv=Te("#btn-orientation"),Qv=Te("#btn-locate"),ja=Te("#btn-camera"),tx=Te("#btn-3d"),oh=Te("#camera"),ah=Te("#camera-hint"),zs=Te("#fov-overlay"),ex=Te("#container-3d"),Si=Te("#place-card"),lh=Te("#nearby-chips"),nx=Te("#compass-ribbon"),Wr=Te("#compass-ribbon-track"),Ja={viseur:Te("#view-viseur"),carte:Te("#view-carte"),"3d":Te("#view-3d"),liste:Te("#view-liste")},Qh={viseur:Te("#nav-viseur"),carte:Te("#nav-carte"),"3d":Te("#nav-3d"),liste:Te("#nav-liste")},Di=Ii.map("map").setView([46.6,2.4],6),ix=Ii.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:"&copy; OpenStreetMap contributors"}).addTo(Di),rx=Ii.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",{maxZoom:19,attribution:"Imagery &copy; Esri"}),sx={OpenStreetMap:ix,Satellite:rx};Ii.control.layers(sx).addTo(Di);const tu=Ii.circleMarker([46.6,2.4],{radius:8,color:"#2563eb",fillColor:"#2563eb",fillOpacity:.9}).addTo(Di);tu.bindTooltip("Vous êtes ici");const ch=Ii.layerGroup().addTo(Di);function eu(s){return gt.places.find(t=>t.id===s)}function cr(s){return gt.lat===null||gt.lon===null?0:Xr(gt.lat,gt.lon,s.lat,s.lon)}function ox(s){return gt.lat===null||gt.lon===null?0:dh(gt.lat,gt.lon,s.lat,s.lon)}function ml(){if(gt.lat===null||gt.lon===null)return[];const s=gt.lat,t=gt.lon;return gt.places.map(e=>{const i=dh(s,t,e.lat,e.lon);return{place:e,bearing:i,distance:Xr(s,t,e.lat,e.lon),relative:gt.heading===null?0:tl(i,gt.heading)}}).filter(e=>gt.heading===null||lf(e.bearing,gt.heading,jh)).sort((e,i)=>gt.heading!==null?Math.abs(e.relative)-Math.abs(i.relative):e.distance-i.distance)}function Ks(){if(zs.innerHTML="",gt.heading===null||gt.stream===null)return;const s=document.createElement("div");s.className="horizon-line",s.style.top=`${oa}%`,zs.appendChild(s);for(const t of ml().slice(0,Vv)){const e=cf(t.bearing,gt.heading,jh);if(e===null)continue;const i=gt.placeElevations.get(t.place.id),o=gt.userElevation!==null&&i!==void 0?hf(i,gt.userElevation,t.distance):0,l=uf(o,oa,Zv),c=`${50+e*50}%`,u=document.createElement("div");u.className="sky-label",t.place.id===gt.selectedId&&u.classList.add("selected"),u.style.left=c,u.style.top=`${l}%`,u.textContent=`${t.place.name} ${Js(t.distance)}`,zs.appendChild(u);const f=document.createElement("div");f.className="sky-line",f.style.left=c,f.style.top=`calc(${l}% + 1.4rem)`,f.style.height=`${Math.max(0,oa-l)}%`,zs.appendChild(f)}}function nu(){if(kr.innerHTML="",gt.lat===null){kr.innerHTML='<li class="empty">Localisez-vous pour voir les lieux autour de vous.</li>';return}const s=ml();if(gt.heading===null){const t=document.createElement("li");t.className="empty",t.textContent="Activez la boussole pour filtrer par direction.",kr.appendChild(t)}if(s.length===0){const t=document.createElement("li");t.className="empty",t.textContent="Aucun lieu nommé dans cette direction.",kr.appendChild(t);return}for(const t of s.slice(0,Hv)){const e=document.createElement("li");e.dataset.id=t.place.id,t.place.id===gt.selectedId&&e.classList.add("selected");const i=gt.heading===null?"":` · ${Math.round(t.bearing)}° ${ph(t.bearing)}`;e.textContent=`${t.place.name} — ${t.place.kind} — ${Js(t.distance)}${i}`,e.addEventListener("click",()=>su(t.place.id)),kr.appendChild(e)}}function iu(){lh.innerHTML="";const s=[...gt.places].sort((t,e)=>cr(t)-cr(e)).slice(0,Gv);for(const t of s){const e=document.createElement("button");e.type="button",e.className="chip",t.id===gt.selectedId&&e.classList.add("selected"),e.textContent=`${t.name} ${Js(cr(t))} · ${t.kind}`,e.addEventListener("click",()=>su(t.id)),lh.appendChild(e)}}function io(){const s=gt.selectedId===null?void 0:eu(gt.selectedId);if(!s){Si.classList.remove("has-selection"),Si.innerHTML="";return}Si.classList.add("has-selection");const t=cr(s),e=ox(s),i=gt.placeElevations.get(s.id),o=gt.favorites.has(s.id);Si.innerHTML="";const l=document.createElement("h2");l.textContent=s.name;const c=document.createElement("p");c.textContent=`${s.kind} · ${Js(t)} · ${Math.round(e)}° ${ph(e)}${i!==void 0?` · alt. ${Math.round(i)} m`:""}`;const u=document.createElement("div");u.className="card-actions";const f=document.createElement("button");f.type="button",f.textContent=o?"★ Favori":"☆ Favori",f.addEventListener("click",()=>ax(s.id));const p=document.createElement("button");p.type="button",p.textContent="Voir sur la carte",p.addEventListener("click",()=>{_l("carte"),Di.setView([s.lat,s.lon],15)}),u.appendChild(f),u.appendChild(p),Si.appendChild(l),Si.appendChild(c),Si.appendChild(u)}function ax(s){gt.favorites.has(s)?gt.favorites.delete(s):gt.favorites.add(s),localStorage.setItem(Jh,JSON.stringify([...gt.favorites])),io()}function ru(){var e;if(gt.selectedId!==null&&eu(gt.selectedId))return;const t=((e=ml()[0])==null?void 0:e.place)??[...gt.places].sort((i,o)=>cr(i)-cr(o))[0];gt.selectedId=(t==null?void 0:t.id)??null}function su(s){gt.selectedId=s,io(),iu(),nu(),Ks()}let Qa=0;function js(){Ks();const s=Date.now();s-Qa>qv&&(Qa=s,nu(),iu())}function lx(){Wr.innerHTML="";for(let s=0;s<3;s++)for(let t=0;t<360;t+=5){const e=(s*360+t)*Ka,i=document.createElement("div");if(i.className="compass-tick",t%45===0&&i.classList.add("major"),i.style.left=`${e}px`,Wr.appendChild(i),t%15===0){const o=document.createElement("span");o.className="compass-label",o.style.left=`${e}px`,o.textContent=Yv[t]??`${t}°`,Wr.appendChild(o)}}Wr.style.width=`${3*360*Ka}px`}function ou(s){const e=nx.clientWidth/2-(360+s)*Ka;Wr.style.transform=`translateX(${e}px)`}function _l(s){var t;for(const e of Object.keys(Ja))Ja[e].classList.toggle("hidden",e!==s),Qh[e].classList.toggle("active",e===s);document.body.classList.toggle("viseur-active",s==="viseur"),s==="carte"&&Di.invalidateSize(),s==="3d"&&((t=gt.terrainScene)==null||t.refresh()),s!=="viseur"&&gt.stream!==null&&au(!1)}async function au(s){const t=s??gt.stream===null;if(t&&gt.stream===null)try{gt.stream=await Mf(oh),ja.textContent="Fermer",ah.classList.add("hidden"),pn.textContent="Caméra active",Ks()}catch{pn.textContent="Caméra impossible à ouvrir (permission ou navigateur)"}else!t&&gt.stream!==null&&(Sf(gt.stream),gt.stream=null,oh.srcObject=null,ja.textContent="Caméra",ah.classList.remove("hidden"),Ks())}let Hr=null;async function hh(s,t){var o;if(gt.lat=s,gt.lon=t,tu.setLatLng([s,t]),Hr!==null&&Xr(Hr.lat,Hr.lon,s,t)<200){js();return}const e=Hr===null;Hr={lat:s,lon:t},e&&Di.setView([s,t],13),pn.textContent="Position à jour",Kv.textContent=await vf(s,t)??"Commune inconnue";try{gt.places=await _f(s,t,kv)}catch{pn.textContent="Impossible de charger les lieux"}ch.clearLayers();for(const l of gt.places){const c=Ii.circleMarker([l.lat,l.lon],{radius:6,color:"#dc2626",fillColor:"#dc2626",fillOpacity:.8});c.bindTooltip(`${l.name} (${l.kind})`),ch.addLayer(c)}const i=[...gt.places].sort((l,c)=>Xr(s,t,l.lat,l.lon)-Xr(s,t,c.lat,c.lon)).slice(0,Wv);try{const l=await mh([{lat:s,lon:t},...i.map(c=>({lat:c.lat,lon:c.lon}))]);gt.userElevation=((o=l[0])==null?void 0:o.elevation)??null,gt.placeElevations=new Map(i.map((c,u)=>{var f;return[c.id,((f=l[u+1])==null?void 0:f.elevation)??0]}))}catch{gt.userElevation=null,gt.placeElevations=new Map}ru(),io(),Qa=0,js()}async function lu(){var s;if(gt.lat===null||gt.lon===null){pn.textContent="Localisez-vous d'abord pour la vue 3D";return}if(gt.terrainScene){gt.terrainScene.refresh();return}pn.textContent="Chargement du relief 3D…";try{const t={lat:gt.lat,lon:gt.lon},e=wf(t.lat,t.lon,Xv,sh),i=gt.places.map(p=>({lat:p.lat,lon:p.lon})),o=await mh([...e,t,...i]),l=o.slice(0,e.length),c=((s=o[e.length])==null?void 0:s.elevation)??0,u=o.slice(e.length+1),f=gt.places.map((p,_)=>{var g;return{...p,elevation:((g=u[_])==null?void 0:g.elevation)??c}});gt.terrainScene=zv(ex,t,l,sh,f,c),gt.terrainScene.updateHeading(gt.heading??0),pn.textContent="Vue 3D chargée"}catch{pn.textContent="Impossible de charger le relief 3D"}}for(const s of Object.keys(Ja))Qh[s].addEventListener("click",()=>{_l(s),s==="3d"&&lu()});ja.addEventListener("click",()=>void au());tx.addEventListener("click",()=>{var s;(s=gt.terrainScene)==null||s.dispose(),gt.terrainScene=null,lu()});Qv.addEventListener("click",()=>{if(!navigator.geolocation){pn.textContent="Géolocalisation non supportée";return}pn.textContent="Localisation…",navigator.geolocation.getCurrentPosition(s=>void hh(s.coords.latitude,s.coords.longitude),()=>{pn.textContent="Localisation refusée ou indisponible"},{enableHighAccuracy:!0,timeout:15e3}),navigator.geolocation.watchPosition(s=>void hh(s.coords.latitude,s.coords.longitude))});Jv.addEventListener("click",()=>{yf().then(s=>{pn.textContent=s?"Boussole active, baissez le téléphone vers le sol pour la calibrer":"Permission boussole refusée"})});window.addEventListener("deviceorientation",s=>{var e;const t=xf(s);t!==null&&(gt.heading=t,jv.textContent=`${Math.round(t)}°`,ou(t),js(),(e=gt.terrainScene)==null||e.updateHeading(t))});lx();ou(0);_l("viseur");ru();io();js();"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js")});
