(function(){var Y,ol,n,r,i,a,o,s,c,l,u=Symbol.for(`pv`),d={},f=[],p=/^m(i|n|o|s|text|space)$/,m=Array.isArray,h=f.slice,g=Object.assign;function _(e){e&&e.parentNode&&e.remove()}function v(e,t,n,r,i){var a={type:e,props:t,key:n,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:u,__v:i||++ol,__i:-1,__u:0};return!i&&Y.vnode&&Y.vnode(a),a}function y(e){return e.children}function b(e,t){this.props=e,this.context=t,this.__g=0}function x(e,t){if(t!=null){for(var n;t<e.__k.length;t++)if((n=e.__k[t])&&n.__e)return n.__e;if(typeof e.type!=`function`||e.props.__P)return null}return e.__&&x(e.__,e.__i+1)}function S(e){(8&e.__g||(e.__g|=8,n.push(e),i++))&&r==Y.debounceRendering||((r=Y.debounceRendering)||queueMicrotask)(C)}function C(){try{for(var e,t,o,s,c,l,d,f=1;n.length;)if(Y.__k&&Y.__k(),n.length>f&&n.sort(a),e=n.shift(),f=n.length,e&&8&e.__g&&(c=e.__P)&&(s=(t=e.__v).__e,l=[],d=[],(o=g({constructor:u},t)).__v=t.__v+1,Y.vnode&&Y.vnode(o),j(c,o,t,e.__n,c.namespaceURI,32&t.__u?[s]:null,l,s||x(t),32&t.__u,d),o.__v=t.__v,o.__.__k[o.__i]=o,re(l,o,d),t.__=t.__e=null,o.__e!=s))for(;(o=o.__)&&o.__c&&!o.props.__P;)o.__e=null,o.__k.some(function(e){return e&&(o.__e=e.__e)})}finally{(i=n.length)&&(r||queueMicrotask)(C)}}function w(e,t,n,r,i,a,o,s,c,l,u){var p,h,g,_,v,y,b,x=r.__k||f;for(m(t)||(t=[t]),c=T(n,t,x,c,y=t.length),p=0;p<y;p++)(g=n.__k[p])!=null&&(h=~g.__i&&x[g.__i]||d,g.__i=p,b=j(e,g,h,i,a,o,s,c,l,u),_=g.__e,(h.ref!=g.ref||8&h.__u)&&(h.ref&&M(h.ref,null,g,h),g.ref&&u.push(g.ref,g.__c||_,g)),v||=_,!(4&g.__u)||g.__v&&c&&c==h.__e&&typeof g.type==`function`?typeof g.type==`function`&&b!==void 0?c=b:_&&(c=_.nextSibling):c=E(g,c,e,!h.__v),h.__&&(h.__=h.__e=null),g.__u&=-21);return n.__e=v,c}function T(e,t,n,r,i){var a,o,s,c,l,d,f,p,h,g=n.length,_=g,b=0,S=0,C=e.__k=Array(i);for(a=0;a<i;a++)(o=t[a])!=null&&typeof o!=`boolean`&&typeof o!=`function`?(typeof o!=`object`||o.constructor===String?o=C[a]=v(null,o):m(o)?o=C[a]=v(y,{children:o}):o.constructor===u&&o.__b?o=C[a]=v(o.type,o.props,o.key,o.ref,o.__v):C[a]=o,c=a+b,o.__=e,o.__b=e.__b+1,s=null,~(l=o.__i=O(o,n,c,_))&&(_--,(s=n[l])&&(s.__u|=2)),s&&s.__v?(o.__u|=16,l==c-1?b--:l==c+1?b++:l!=c&&(l>c?b--:b++,S=1)):(~l||(i>g?b--:i<g&&b++),typeof o.type!=`function`&&(o.__u|=4))):C[a]=null;if(S){for(d=[],f=[],a=0;a<i;a++)if((o=C[a])&&16&o.__u){for(b=0,p=d.length;b<p;)d[h=b+p>>1]<o.__i?b=h+1:p=h;d[b]=o.__i,f[a]=b+1}for(b=d.length;a--;)f[a]&&(f[a]==b?b--:C[a].__u|=4)}if(_)for(a=0;a<g;a++)!(s=n[a])||2&s.__u||(s.__e==r&&(r=x(s)),ae(s,s));return r}function E(e,t,n,r){var i,a,o,s,c;if(typeof e.type==`function`){if(e.props.__P)return t;if(i=e.__k)for(a=0;a<i.length;a++)(o=i[a])&&(o.__=e,t=E(o,t,n,!1));return t}for(t&&!t.parentNode&&(t=x(e))&&!t.parentNode&&(t=null),s=e.__e,c=t;c&&c.nodeType==8;)c=c.nextSibling;for(s!=c&&(!r&&n.moveBefore&&s.parentNode?n.moveBefore(s,t):n.insertBefore(s,t||null)),t=s;(t&&=t.nextSibling)&&t.nodeType==8&&!t.data.startsWith(`$s`););return t}function D(e,t){return t||=[],e!=null&&typeof e!=`boolean`&&(m(e)?e.some(function(e){D(e,t)}):t.push(e)),t}function O(e,t,n,r){var i,a=e.key,o=e.type,s=t[n],c=s&&!(2&s.__u);if(s===null&&a==null||c&&a==s.key&&o==s.type)return n;if(r>+!!c){for(i=n-1;i>=0;i--)if((s=t[i])&&!(2&s.__u)&&a==s.key&&o==s.type)return i;for(i=n+1;i<t.length;i++)if((s=t[i])&&!(2&s.__u)&&a==s.key&&o==s.type)return i}return-1}function k(e,t,n){n??=``,t[0]==`-`?e.setProperty(t,n):e[t]=n}function A(e,t,n,r,i){var a,o;if(t==`style`){if(typeof n==`string`)e.style.cssText=n;else{if(typeof r==`string`&&(e.style.cssText=r=``),r)for(t in r)n&&t in n||k(e.style,t);if(n)for(t in n)r&&n[t]===r[t]||k(e.style,t,n[t])}}else if(t[0]==`o`&&t[1]==`n`)typeof n!=`function`&&(n=null),(e.__e||={})[t]=n,n&&typeof r==`function`||(o=l[t]||(l[t]=ee(t)),(e.__a||={})[t]=c,a=t!=(t=t.replace(s,`$1`)),(t=t.slice(2))[0]<`a`&&(t=t.toLowerCase()),n?e.addEventListener(t,o,a):e.removeEventListener(t,o,a));else{if(i==`http://www.w3.org/2000/svg`)t=t.replace(/xlink(H|:h)/,`h`).replace(/sName$/,`s`);else if(t!=`width`&&t!=`height`&&t!=`href`&&t!=`list`&&t!=`form`&&t!=`tabIndex`&&t!=`download`&&t!=`rowSpan`&&t!=`colSpan`&&t!=`role`&&t!=`popover`&&t in e)try{e[t]=n??``;return}catch{}if(typeof n==`function`)return;n==null||!1===n&&t[4]!=`-`?e.removeAttribute(t):e.setAttribute(t,t==`popover`&&n==1?``:n)}}function ee(e){return function(t){var n=this.__e;if(n){if(n=n[e],t[o]==null)t[o]=c++;else if(t[o]<this.__a[e])return;return n(Y.event?Y.event(t):t)}}}function j(e,t,n,r,i,a,o,s,c,l){var d,p,m,h,v,S,C,T,E,D,O,k,A,ee,j,re,M,N,P=t.type;if(t.constructor!==u)return null;128&n.__u&&(c=32&n.__u,d=n.__c.__z)&&(t.__u|=c,p=a=[],d.nodeType==8?s=te(d,a):a.push(d),s=a[0]||s),(d=Y.__b)&&d(t);e:if(typeof P==`function`){m=o.length;try{if(T=t.props,E=(d=P.prototype)&&d.render,D=(d=P.contextType)&&r[d.__c],O=d?D?D.props.value:d.__:r,(h=n.__c)?(t.__c=h,2&h.__g&&(h.__g|=1)):(E?t.__c=h=new P(T,O):(t.__c=h=new b(T,O),h.constructor=P,h.render=oe),D&&D.sub(h),h.state||(h.state={}),h.__n=r,h.__g|=8,h.__h=[],h.__k=[]),E&&(h.__s||(h.__s=h.state),P.getDerivedStateFromProps&&(h.__s==h.state&&(h.__s=g({},h.__s)),g(h.__s,P.getDerivedStateFromProps(T,h.__s)))),v=h.props,S=h.state,h.__v=t,n.__c){if(T!==v&&E&&!P.getDerivedStateFromProps&&h.componentWillReceiveProps&&h.componentWillReceiveProps(T,O),t.__v==n.__v&&!(8&h.__g)||!(4&h.__g)&&h.shouldComponentUpdate&&!1===h.shouldComponentUpdate(T,h.__s,O)){t.__v!=n.__v&&(h.props=T,h.state=h.__s,h.__g&=-9),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(e){e&&(e.__=t)}),f.push.apply(h.__h,h.__k),h.__k=[],h.__h.length&&o.push(h),s=x(n);break e}h.componentWillUpdate&&h.componentWillUpdate(T,h.__s,O),E&&h.componentDidUpdate&&h.__h.push(function(){h.componentDidUpdate(v,S,C)})}else E&&!P.getDerivedStateFromProps&&h.componentWillMount&&h.componentWillMount(),E&&h.componentDidMount&&h.__h.push(h.componentDidMount);h.context=O,h.props=T,h.__P=e,h.__g&=-5,k=Y.__r,A=E?1:25;do h.__g&=-9,k&&k(t),d=h.render(h.props,h.state=h.__s,h.context);while(8&h.__g&&--A);E&&(f.push.apply(h.__h,h.__k),h.__k=[]),h.state=h.__s,h.getChildContext&&(r=g({},r,h.getChildContext())),E&&n.__c&&h.getSnapshotBeforeUpdate&&(C=h.getSnapshotBeforeUpdate(v,S)),ee=d&&d.type===y&&d.key==null?d.props.children:d,T.__P&&(d=s,i=(e=T.__P).namespaceURI,c=a=null,n.props&&n.props.__P!=e&&(n.__k.some(function(e){e&&ae(e,e)}),n.__k=null),s=n.__k&&x(n,0)),s=w(e,ee,t,n,r,i,a,o,s,c,l),T.__P&&(t.__e=null,s=d),t.__u&=-161,p&&p.some(_),h.__h.length&&o.push(h),1&h.__g&&(h.__g&=-4)}catch(e){if(o.length=m,t.__v=null,c||a){if(e&&e.then){if(t.__u|=128|c,a){for(~(M=a.indexOf(s||void 0))||(M=a.length);(N=a[M-1])&&N.nodeType==8;)M--;for(;M<a.length;M++)if(N=a[M]){if(a[M]=null,j){if(N==re)break}else{if(N.nodeType!=8)break;N.data.startsWith(`$s`)&&(re=te(j=N))}}}if(!j){for(;s&&s.nodeType==8&&s.nextSibling;)s=s.nextSibling;j=s}(d=te(j=t.__c.__z||(t.__c.__z=j)))?(t.__e=j,s=d):t.__e=s,s&&=s.nextSibling}else a&&a.some(_)}else t.__e=n.__e;t.__k||=n.__k||[],t.__k.some(function(e){e&&(e.__=t)}),e&&e.then||ne(t),(d=n.__c)&&d.__v!=t&&((t.__c=d).__v=t),Y.__e(e,t,n)}}else s=t.__e=ie(n.__e,t,n,r,i,a,o,c,l,e);return(d=Y.diffed)&&d(t),s}function te(e,t){if(e&&e.nodeType==8&&e.data.startsWith(`$s`))for(var n=1;e=e.nextSibling;){if(e.nodeType==8){if(e.data.startsWith(`$s`))n++;else if(e.data.startsWith(`/$s`)&&!--n)return e}t&&t.push(e)}}function ne(e){e&&(e.__c&&(e.__c.__g|=4),e.__k&&e.__k.some(ne))}function re(e,t,n){for(var r=0;r<n.length;)M(n[r++],n[r++],n[r++]);Y.__c&&Y.__c(t,e),e.some(function(t){try{e=t.__h,t.__h=[],e.some(function(e){e.call(t)})}catch(e){Y.__e(e,t.__v)}})}function ie(e,t,n,r,i,a,o,s,c,l){var u,f,m,g,v,y,b,S,C=n.props||d,T=t.props,E=t.type;if(E==`svg`?i=`http://www.w3.org/2000/svg`:E==`math`?i=`http://www.w3.org/1998/Math/MathML`:i||=`http://www.w3.org/1999/xhtml`,a){for(u=0;u<a.length;u++)if((v=a[u])&&(E?v.localName==E:v.nodeType==3)){e=v,a[u]=null;break}}if(!e){if(S=l.ownerDocument||document,!E)return S.createTextNode(T);e=S.createElementNS(i,E,T.is?T:l),s&&=(Y.__m&&Y.__m(t,a),!1),a=null}if(E){if(l=E==`template`&&e.content||e,a=E==`textarea`&&T.defaultValue!=null?null:a&&h.call(l.childNodes),!s&&a)for(C={},u=0;u<e.attributes.length;u++)C[(v=e.attributes[u]).name]=v.value;for(u in C)v=C[u],u==`dangerouslySetInnerHTML`?m=v:u==`children`||u in T||u==`value`&&`defaultValue`in T||u==`checked`&&`defaultChecked`in T||A(e,u,null,v,i);for(u in T)v=T[u],u==`children`?g=v:u==`dangerouslySetInnerHTML`?f=v:u==`value`?y=v:u==`checked`?b=v:s&&typeof v!=`function`||C[u]===v||A(e,u,v,C[u],i);f?(s||m&&(f.__html==m.__html||f.__html==e.innerHTML)||(e.innerHTML=f.__html),t.__k=[]):(m&&(e.textContent=``),(E==`foreignObject`||i==`http://www.w3.org/1998/Math/MathML`&&p.test(E))&&(i=`http://www.w3.org/1999/xhtml`),w(l,g,t,n,r,i,a,o,a?a[0]:n.__k&&x(n,0),s,c),a&&a.some(_)),s&&E!=`textarea`||(u=`value`,E==`progress`&&y==null?e.removeAttribute(u):y==null||y===e[u]&&(E!=`progress`||y)||A(e,u,y,C[u],i),u=`checked`,b!=null&&b!=e[u]&&A(e,u,b,C[u],i))}else C===T||s&&e.data==T||(e.data=T);return e}function M(e,t,n,r){try{typeof e==`function`?t?t.__x=e(t)||1:(r&&=r.__c||r.__e)&&(t=r.__x)&&(r.__x=null,typeof t==`function`?t():e(null)):e.current=t}catch(e){Y.__e(e,n)}}function ae(e,t,n){var r,i,a,o;if(Y.unmount&&Y.unmount(e),!(r=e.ref)||r.current&&r.current!=e.__e||M(r,null,t,e),r=e.__c){if(r.componentWillUnmount)try{r.componentWillUnmount()}catch(e){Y.__e(e,t)}r.__P=r.__n=null}if(r=e.__k)for(o=0;o<r.length;o++)r[o]&&ae(r[o],t,typeof e.type!=`function`||n&&!e.props.__P);n||((r=e.__c)&&(r=r.__z)&&(i=te(r,a=[]))&&(r==e.__e&&a.some(_),_(i),_(r)),_(e.__e)),e.__e=e.__c=e.__=null}function oe(e,t,n){return this.constructor(e,n)}function N(e,t){var n,r,i,a;Y.__&&Y.__(e,t),t.nodeType==9&&(t=t.documentElement),r=(n=e&&32&e.__u)?null:t.__k,t.__k=v(y,{children:[e]}),i=[],a=[],j(t,t.__k,r||d,d,t.namespaceURI,r?null:t.firstChild?h.call(t.childNodes):null,i,r?r.__e:t.firstChild,n,a),re(i,t.__k,a),t.__k.props.children=null}Y={__e:function(e,t,n,r){for(var a,o,s;t=t.__;)if((a=t.__c)&&(t=a.__v)&&!(1&a.__g)){a.__g|=4;try{if((s=(o=a.constructor)&&o.getDerivedStateFromError)&&a.setState(o.getDerivedStateFromError(e)),a.componentDidCatch&&(a.componentDidCatch(e,r||{}),s=1),s&&8&a.__g)return void(a.__g|=2)}catch(t){e=t}}throw i=0,e}},ol=0,b.prototype.setState=function(e,t){var n=this.__s;n&&n!=this.state||(n=this.__s=g({},this.state)),typeof e==`function`&&(e=e(g({},n),this.props)),e&&(g(n,e),this.__v&&(t&&this.__k.push(t),S(this)))},b.prototype.forceUpdate=function(e){this.__v&&(this.__g|=4,e&&this.__h.push(e),S(this))},b.prototype.render=y,n=[],i=0,a=function(e,t){return e.__v.__b-t.__v.__b},o=Symbol(),s=/(PointerCapture)$|Capture$/i,c=0,l={};var P,F,se,ce=Object.is,le=0,ue=[],de=[],I=Y,et=I.__r,tt=I.diffed,nt=I.__c,rt=I.unmount;function it(e){var t=P++;I.__h&&I.__h(F,t,le||e),le=0;var n=F.__H||(F.__H={__:[],__h:[]});return n.__[t]||(n.__[t]={})}function at(e){return le=1,ot(rn,e)}function ot(e,t,n){var r,i=it(2);return i.t=e,i.__c||(i.__=[n?n(t):rn(void 0,t),function(e){var t=(i.__N||i.__)[0],n=i.t(t,e);ce(t,n)||(i.__N=[n,i.__[1]],i.__c.setState({}))}],i.__c=F,F.__f||(F.__f=!0,F.shouldComponentUpdate=(r=F.shouldComponentUpdate,function(e,t,n){var i=this.__H;if(!i)return!0;var a=!1,o=this.props!=e;if(i.__.some(function(e){e.__N&&(a=!0,ce(e.__[0],e.__N[0])||(o=!0))}),r){var s=r.call(this,e,t,n);return a?s||o:s}return!a||o}))),i.__}function st(e,t){var n=it(3);!I.__s&&nn(n.__H,t)&&(n.__P=!0,n.__=e,n.u=t,F.__H.__h.push(n))}function L(e){return le=5,R(function(){return{current:e}},[])}function R(e,t){var n=it(7);return nn(n.__H,t)&&(n.__=e(),n.__H=t),n.__}function ct(e){for(var t,n=[],r=function(){try{z(t)}catch(r){e?I.__e(r,{__:(t=t.__P)&&t.__v}):(t.__c=function(){throw r},n.push(t))}};t=de.shift();)r();de=n}function lt(){var e;do for(ct(1);e=ue.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(z),t.__h.some(tn),t.__h=[]}catch(n){t.__h=[],I.__e(n,e.__v)}}while(de.length)}I.__k=ct,I.__r=function(e){et&&et(e);var t=e.__c,n=t.__H;n&&(F==t?t.__h=[]:(n.__h.some(z),n.__h.some(tn)),n.__h=[],n.__.some(function(e){e.__N&&(e.__=e.__N),e.u=e.__N=void 0})),F=t,P=0},I.diffed=function(e){tt&&tt(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&en(ue.push(t)),t.__H.__.some(function(e){e.u&&(e.__H=e.u)})),F=null},I.__c=function(e,t){t.some(function(e){try{e.__h.some(z),e.__h=e.__h.filter(function(e){return!e.__||tn(e)})}catch(t){e.__h=[function(){throw t}]}}),nt&&nt(e,t)},I.unmount=function(e){rt&&rt(e);var t,n,r=e.__c;r&&r.__H&&(r.__H.__.some(function(r){try{if(r.__P&&r.__c){if(n===void 0){for(n=e.__;n&&(!n.__c||!n.__c.__P);)n=n.__;n&&=n.__c}r.__P=n,en(de.push(r))}else z(r)}catch(e){t=e}}),r.__H=void 0,t&&I.__e(t,r.__v))};var ut=typeof requestAnimationFrame==`function`;function dt(e){var t=function(){clearTimeout(n),ut&&cancelAnimationFrame(r),setTimeout(e)},n=setTimeout(t,35),r=ut&&requestAnimationFrame(t)}function en(e){e!=1&&se==I.requestAnimationFrame||((se=I.requestAnimationFrame)||dt)(lt)}function z(e){var t=e.__c;typeof t==`function`&&(e.__c=void 0,t())}function tn(e){e.__c=e.__()}function nn(e,t){return!e||e.length!=t.length||t.some(function(t,n){return!ce(t,e[n])})}function rn(e,t){return typeof t==`function`?t(e):t}var an=Object.assign,on=/^(-|f[lo].*[^se]$|g.{5,}[^ps]$|z|o[pr]|(W.{5})?[lL]i.*(t|mp)$|an|(bo|s).{4}Im|sca|m.{6}[ds]|ta|c.*[st]$|wido|ini|asp|fill|st)/,sn=Symbol.for(`react.element`),cn=/^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(?!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/,ln=/[A-Z0-9]/g,un=typeof document<`u`,dn=function(e){return/fil|che|rad/.test(e)};b.prototype.isReactComponent=!0,[`componentWillMount`,`componentWillReceiveProps`,`componentWillUpdate`].forEach(function(e){Object.defineProperty(b.prototype,e,{configurable:!0,get:function(){return this[`UNSAFE_`+e]},set:function(t){Object.defineProperty(this,e,{configurable:!0,writable:!0,value:t})}})});var er=Y.event;Y.event=function(e){return er&&(e=er(e)),e.persist=function(){},e.isPropagationStopped=function(){return this.cancelBubble},e.isDefaultPrevented=function(){return this.defaultPrevented},e.nativeEvent=e};var tr={configurable:!0,get:function(){return this.class}},nr=Y.vnode;Y.vnode=function(e){if(typeof e.type==`string`)(function(e){var t=e.props,n=e.type,r={},i=n.indexOf(`-`)==-1;for(var a in t){var o=t[a];if(!(a==`value`&&`defaultValue`in t&&o==null||un&&a==`children`&&n==`noscript`||a==`class`||a==`className`)){if(a==`style`&&o&&o.constructor==Object){var s=void 0;for(var c in o)typeof o[c]!=`number`||on.test(c)||(s||=o=an({},o),o[c]+=`px`)}else if(a==`defaultValue`&&`value`in t&&t.value==null)a=`value`;else if(a==`download`&&!0===o)o=``;else if(a==`translate`&&o===`no`)o=!1;else if(a[0]==`o`&&a[1]==`n`){var l=a.toLowerCase();l==`ondoubleclick`?a=`ondblclick`:l!=`onchange`||n!=`input`&&n!=`textarea`||dn(t.type)?l==`onfocus`?a=`onfocusin`:l==`onblur`&&(a=`onfocusout`):l=a=`oninput`,l==`oninput`&&r[a=l]&&(a=`oninputCapture`)}else i&&a!=`children`&&cn.test(a)?a=a.replace(ln,`-$&`).toLowerCase():o===null&&(o=void 0);r[a]=o}}n==`select`&&function(e,t){var n=t.defaultValue==null?t.multiple&&Array.isArray(t.value)?t.value:null:t.defaultValue;n!=null&&(t.value=D(e.children).forEach(function(e){e.props.selected=t.multiple?n.indexOf(e.props.value)!=-1:n==e.props.value}))}(t,r),t.class&&!t.className?(r.class=t.class,Object.defineProperty(r,"className",tr)):t.className&&(r.class=r.className=t.className),e.props=r})(e);else if(typeof e.type==`function`&&(`ref`in e.props&&`prototype`in e.type&&e.type.prototype.render&&(e.ref=e.props.ref,delete e.props.ref),e.type.defaultProps)){var t=an({},e.props);for(var n in e.type.defaultProps)t[n]===void 0&&(t[n]=e.type.defaultProps[n]);e.props=t}e.ref&&!(`ref`in e.props)&&Object.defineProperty(e.props,"ref",{value:e.ref,configurable:!0,writable:!0}),e.$$typeof=sn,nr&&nr(e)};var B={cobalt:`var(--cobalt, oklch(50% 0.18 264))`,amber:`var(--amber, oklch(72% 0.16 68))`,moss:`var(--moss, oklch(48% 0.13 150))`,rose:`var(--rose, oklch(58% 0.20 18))`,ember:`var(--ember, oklch(64% 0.195 35))`,teal:`oklch(from var(--moss, oklch(48% 0.13 150)) l calc(c * 1.05) calc(h + 46))`,violet:`oklch(from var(--cobalt, oklch(50% 0.18 264)) l calc(c * 1.05) calc(h + 44))`,magenta:`oklch(from var(--rose, oklch(58% 0.20 18)) l c calc(h - 40))`,citron:`oklch(from var(--moss, oklch(48% 0.13 150)) calc(l * 1.24) calc(c * 1.1) calc(h - 42))`,slate:`oklch(from var(--cobalt, oklch(50% 0.18 264)) calc(l * 0.86) calc(c * 0.42) calc(h - 20))`},rr={bean:`teal`,dome:`moss`,drop:`amber`,flame:`rose`,oval:`ember`,pebble:`slate`,round:`cobalt`,sprout:`citron`,tower:`violet`,wedge:`magenta`},V={round:{blobs:[{x:60,y:61,r:36,rx:1,ry:1.06}],extras:[{type:`body-dot`,x:97,y:34,r:6,alpha:.5,bob:3},{type:`body-dot`,x:106,y:24,r:3.5,alpha:.35,bob:3.5}],falloff:2.2,fur:9,period:3.6,eye:{x:68,y:58,r:8},shadowRx:26},drop:{blobs:[{x:60,y:70,r:30,rx:1,ry:.95},{x:60,y:40,r:20,rx:.85,ry:1.15},{x:60,y:22,r:9,rx:.7,ry:1}],extras:[{type:`smirk`,x:48,y:76,len:24,amp:2,width:2.6}],falloff:1.7,fur:8.5,period:4.4,eye:{x:60,y:56,r:8},shadowRx:24},dome:{blobs:[{x:60,y:72,r:32,rx:1.02,ry:.82},{x:60,y:46,r:28,rx:1,ry:1}],extras:[{type:`bar`,x:46,y:85,half:5,width:2.4,alpha:.5},{type:`bar`,x:60,y:87,half:5,width:2.4,alpha:.5},{type:`bar`,x:74,y:85,half:5,width:2.4,alpha:.5},{type:`body-dot`,x:60,y:6,r:3,bob:2.5}],falloff:1.7,fur:9,period:3,eye:{x:60,y:54,r:8.5},shadowRx:27},flame:{blobs:[{x:60,y:80,r:22,rx:1,ry:.95},{x:60,y:54,r:19,rx:.95,ry:1.1},{x:60,y:30,r:12,rx:.72,ry:1.25},{x:60,y:16,r:5,rx:.6,ry:1.1}],extras:[{type:`arc`,cx:60,cy:45,r:32,half:39,width:3,alpha:.55,body:!0},{type:`ink-dot`,x:60,y:82,r:2.6}],falloff:1.6,fur:7.5,period:2.6,eye:{x:60,y:62,r:8},shadowRx:22},oval:{blobs:[{x:60,y:64,r:40,rx:1.06,ry:.76}],extras:[{type:`arc`,cx:60,cy:223,r:172,half:10.7,width:2.2,alpha:.45},{type:`arc`,cx:60,cy:261,r:191,half:10.3,width:2.2,alpha:.45}],falloff:2.2,fur:10,period:4,eye:{x:66,y:58,r:8},shadowRx:32},bean:{blobs:[{x:46,y:76,r:24},{x:74,y:54,r:22}],extras:[{type:`body-dot`,x:32,y:94,r:4,alpha:.4}],falloff:1.7,fur:9,period:3.8,eye:{x:70,y:58,r:8},shadowRx:26},pebble:{blobs:[{x:56,y:76,r:32,rx:1.3,ry:.66},{x:86,y:74,r:18,rx:1,ry:.7}],extras:[{type:`ink-dot`,x:42,y:76,r:3,alpha:.32},{type:`ink-dot`,x:56,y:86,r:2.2,alpha:.32},{type:`ink-dot`,x:86,y:80,r:2.6,alpha:.32}],falloff:1.8,fur:9.5,period:4.6,eye:{x:68,y:72,r:7.5},shadowRx:34},sprout:{blobs:[{x:60,y:74,r:28},{x:48,y:34,r:8,rx:.75,ry:1.15},{x:72,y:32,r:7,rx:.75,ry:1.15}],falloff:1.7,fur:8.5,period:3.2,eye:{x:60,y:68,r:8.5},shadowRx:26},tower:{blobs:[{x:60,y:86,r:19},{x:60,y:60,r:17},{x:60,y:36,r:14}],extras:[{type:`arc`,cx:60,cy:154,r:80,half:13,width:2.2,alpha:.4},{type:`arc`,cx:60,cy:187,r:99,half:11.7,width:2.2,alpha:.4}],falloff:1.6,fur:8,period:4,eye:{x:60,y:52,r:8},shadowRx:20},wedge:{blobs:[{x:44,y:84,r:20},{x:76,y:84,r:20},{x:60,y:48,r:14}],extras:[{type:`arc`,cx:60,cy:28,r:10,half:53,width:3,alpha:.5,body:!0}],falloff:1.7,fur:8.5,period:2.9,eye:{x:60,y:70,r:8},shadowRx:28}};function ir(e){return Math.max(...e.blobs.map(e=>e.r*Math.min(e.rx??1,e.ry??1)))}var ar=Math.max(...Object.values(V).map(e=>e.blobs.length));function or(e){let t=new Float32Array(ar*4);for(let n=0;n<ar;n++){let r=e.blobs[n];r?(t[n*4]=r.x,t[n*4+1]=r.y,t[n*4+2]=r.r*(r.rx??1),t[n*4+3]=r.r*(r.ry??1)):(t[n*4]=1e4,t[n*4+1]=1e4,t[n*4+2]=0,t[n*4+3]=0)}return t}var sr=Math.max(3,...Object.values(V).map(e=>e.extras?.length??0)),cr={"ink-dot":1,"body-dot":2,arc:3,bar:4,smirk:5,smile:6};function lr(e){let t=new Float32Array(sr*4),n=new Float32Array(sr*4);return e.extras?.forEach((e,r)=>{let i=r*4;switch(n[i]=cr[e.type],n[i+1]=e.alpha??1,e.type){case`ink-dot`:t.set([e.x,e.y,e.r,0],i);break;case`body-dot`:t.set([e.x,e.y,e.r,e.bob??0],i);break;case`arc`:t.set([e.cx,e.cy,e.r,e.half*Math.PI/180],i),n[i+2]=e.width,n[i+3]=+!!e.body;break;case`bar`:t.set([e.x,e.y,e.half,0],i),n[i+2]=e.width;break;case`smirk`:case`smile`:t.set([e.x,e.y,e.len,e.amp],i),n[i+2]=e.width}}),{geometry:t,meta:n}}var ur=Symbol.for(`pv`),dr=0;function H(e,t,n,r,i,a){t||={};var o,s,c=t;if(`ref`in c&&typeof e!=`function`)for(s in c={},t)s==`ref`?o=t[s]:c[s]=t[s];var l={type:e,props:c,key:n,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:ur,__v:--dr,__i:-1,__u:0};return(i||a)&&(l.__source=i,l.__self=a),Y.vnode&&Y.vnode(l),l}var ei=`oklch(40% 0.07 50)`,ti=`oklch(30% 0.06 45)`,ni=`oklch(74% 0.12 80)`,ri=`oklch(55% 0.1 70)`,ii=`oklch(88% 0.05 220 / 0.32)`;function ai(e,t){let n=1/0,r=-1/0;for(let i of V[e].blobs){let e=i.r*(i.rx??1),a=i.r*(i.ry??1),o=(t-i.y)/a;if(Math.abs(o)>=1)continue;let s=e*Math.sqrt(1-o*o);n=Math.min(n,i.x-s),r=Math.max(r,i.x+s)}return[n,r]}function oi(e){let{x:t,y:n,r}=V[e].eye,i=r*1.45,a=r*.42,[o,s]=ai(e,n);return{band:r*.95,left:o,lens:i,outer:i+a/2,right:s,rim:a,x:t,y:n}}function si({g:e}){let t=(t,n)=>n-t>1?H(`g`,{children:[H(`rect`,{fill:ei,height:e.band,rx:e.band*.3,width:n-t,x:t,y:e.y-e.band/2}),H(`line`,{stroke:ti,strokeDasharray:`1.6 1.6`,strokeWidth:.6,x1:t+1,x2:n-1,y1:e.y,y2:e.y})]}):null;return H(`g`,{className:`e-goggles`,children:[t(e.left+1.5,e.x-e.outer+.5),t(e.x+e.outer-.5,e.right-1.5),H(`circle`,{cx:e.x,cy:e.y,fill:ii,r:e.lens}),H(`circle`,{cx:e.x,cy:e.y,fill:`none`,r:e.lens,stroke:ni,strokeWidth:e.rim}),H(`circle`,{cx:e.x,cy:e.y,fill:`none`,r:e.outer,stroke:ri,strokeWidth:.7}),[45,135,225,315].map(t=>H(`circle`,{cx:e.x+Math.cos(t*Math.PI/180)*e.lens,cy:e.y+Math.sin(t*Math.PI/180)*e.lens,fill:ri,r:.9},t)),H(`path`,{d:`M ${e.x-e.lens*.62} ${e.y-e.lens*.2} A ${e.lens*.66} ${e.lens*.66} 0 0 1 ${e.x-e.lens*.1} ${e.y-e.lens*.64}`,fill:`none`,opacity:.75,stroke:`#fff`,strokeLinecap:`round`,strokeWidth:1.3})]})}function ci({kind:e}){return H(si,{g:oi(e)})}var li=new Set,U={x:0,y:0},W=0,ui=0,di=!1,G=(e,t,n)=>e+(t-e)*n;function ea(){W=0;let e=window.innerHeight,t=!1;for(let n of li){let r=n.svg.getBoundingClientRect();if(r.bottom<-40||r.top>e+40)continue;let i=r.left+r.width*.5,a=r.top+r.height*.48,o=U.x-i,s=U.y-a,c=Math.hypot(o,s)||1,l=o/c,u=s/c,d=Math.min(r.width,r.height)*2.4,f=.35+Math.min(1,c/d)*.65,p=l*5.5*f,m=u*3.5*f,h=l*7*f+u*1.2*f;n.tx=G(n.tx,p,.16),n.ty=G(n.ty,m,.16),n.rot=G(n.rot,h,.14),n.lean&&n.lean.setAttribute(`transform`,`translate(${n.tx.toFixed(2)} ${n.ty.toFixed(2)}) rotate(${n.rot.toFixed(2)} 60 62)`),n.shadow&&(n.shadow.setAttribute(`cx`,(60-n.tx*.35).toFixed(2)),n.shadow.setAttribute(`opacity`,String(Math.max(.08,.14-Math.abs(n.ty)*.008))));let g=n.ex+l*n.max*f,_=n.ey+1+u*n.max*.9*f;n.px=G(n.px,g,.24),n.py=G(n.py,_,.24),n.pupil&&(n.pupil.setAttribute(`cx`,n.px.toFixed(2)),n.pupil.setAttribute(`cy`,n.py.toFixed(2))),n.glint&&(n.glint.setAttribute(`cx`,(n.px-2).toFixed(2)),n.glint.setAttribute(`cy`,(n.py-3.4).toFixed(2))),(Math.abs(n.tx-p)>.05||Math.abs(n.px-g)>.05)&&(t=!0)}(t||ui-->0)&&(W=requestAnimationFrame(ea))}function ta(){ui=48,W||=requestAnimationFrame(ea)}function na(e){U.x=e.clientX,U.y=e.clientY,ta()}function ra(){di||typeof window>`u`||window.matchMedia(`(prefers-reduced-motion: reduce)`).matches||(di=!0,U.x=window.innerWidth*.62,U.y=window.innerHeight*.28,window.addEventListener(`pointermove`,na,{passive:!0}),ta())}function ia(){li.size>0||di&&(di=!1,window.removeEventListener(`pointermove`,na),W&&=(cancelAnimationFrame(W),0))}function aa(e,t,n=!0){let r=L(t);r.current=t,st(()=>{let t=e.current;if(!(t&&n)||window.matchMedia(`(prefers-reduced-motion: reduce)`).matches)return;let{ex:i,ey:a,max:o=3.2}=r.current,s={svg:t,lean:t.querySelector(`.e-lean`),pupil:t.querySelector(`.e-pupil`),glint:t.querySelector(`.e-glint`),shadow:t.querySelector(`.e-shadow`),ex:i,ey:a,max:o,tx:0,ty:0,rot:0,px:i,py:a+1};return li.add(s),ra(),ta(),()=>{li.delete(s),ia()}},[e,n,t.ex,t.ey,t.max])}function K({ex:e,ey:t,max:n,ink:r,r:i,blink:a=`5.2s`}){let o=i*1.15;return H(`g`,{className:`e-eye`,"data-ex":e,"data-ey":t,"data-max":n,children:[H(`ellipse`,{cx:e,cy:t,fill:`#fff`,rx:i,ry:o,children:H(`animate`,{attributeName:`ry`,dur:a,keyTimes:`0;0.92;0.95;1`,repeatCount:`indefinite`,values:`${o};${o};${i*.1};${o}`})}),H(`circle`,{className:`e-pupil`,cx:e,cy:t+1,fill:r,r:i*.48}),H(`circle`,{className:`e-glint`,cx:e-i*.25,cy:t-i*.3,fill:`#fff`,r:i*.18})]})}function oa(){return H(y,{children:[H(`path`,{fill:B.cobalt,children:H(`animate`,{attributeName:`d`,dur:`3.6s`,repeatCount:`indefinite`,values:`M60 22 Q96 26 96 62 Q96 96 60 100 Q24 96 24 62 Q24 26 60 22 Z;M60 30 Q100 20 94 62 Q98 102 60 95 Q22 102 26 62 Q20 22 60 30 Z;M60 22 Q96 26 96 62 Q96 96 60 100 Q24 96 24 62 Q24 26 60 22 Z`})}),H(`circle`,{cx:`97`,cy:`34`,fill:B.cobalt,opacity:`0.5`,r:`6`,children:H(`animate`,{attributeName:`cy`,dur:`3.6s`,repeatCount:`indefinite`,values:`34;28;34`})}),H(`circle`,{cx:`106`,cy:`24`,fill:B.cobalt,opacity:`0.35`,r:`3.5`,children:H(`animate`,{attributeName:`cy`,begin:`0.4s`,dur:`3.6s`,repeatCount:`indefinite`,values:`24;17;24`})}),H(K,{blink:`5.2s`,ex:68,ey:58,ink:`oklch(18% 0.08 260)`,max:3.4,r:8})]})}var q=`M48 76 Q54 79.8 60 79 Q66 78 72 72.4`,sa=`M48 76 Q54 72 60 76 Q66 80 72 76`;function ca(){return H(y,{children:[H(`path`,{fill:B.amber,children:H(`animate`,{attributeName:`d`,dur:`4.4s`,repeatCount:`indefinite`,values:`M60 16 Q90 34 90 66 Q90 96 60 98 Q30 96 30 66 Q30 34 60 16 Z;M50 20 Q92 30 88 66 Q92 98 60 96 Q28 98 32 66 Q26 36 50 20 Z;M70 20 Q94 36 90 66 Q88 98 60 96 Q32 98 32 66 Q30 30 70 20 Z;M60 16 Q90 34 90 66 Q90 96 60 98 Q30 96 30 66 Q30 34 60 16 Z`})}),H(K,{blink:`4.4s`,ex:60,ey:56,ink:`oklch(30% 0.10 60)`,max:3.2,r:8}),H(`path`,{d:q,fill:`none`,stroke:`oklch(30% 0.10 55)`,strokeLinecap:`round`,strokeWidth:`2.6`,children:H(`animate`,{attributeName:`d`,calcMode:`spline`,dur:`6.6s`,keySplines:`0 0 1 1;0.4 0 0.2 1;0 0 1 1;0.4 0 0.2 1;0 0 1 1`,keyTimes:`0;0.55;0.68;0.8;0.93;1`,repeatCount:`indefinite`,values:`${q};${q};${sa};${sa};${q};${q}`})})]})}function la(){return H(y,{children:[H(`path`,{fill:B.moss,children:H(`animate`,{attributeName:`d`,dur:`3s`,repeatCount:`indefinite`,values:`M60 20 Q92 30 92 70 Q92 96 60 96 Q28 96 28 70 Q28 30 60 20 Z;M60 30 Q98 36 96 74 Q96 98 60 98 Q24 98 24 74 Q22 36 60 30 Z;M60 12 Q88 26 88 68 Q88 94 60 94 Q32 94 32 68 Q32 26 60 12 Z;M60 20 Q92 30 92 70 Q92 96 60 96 Q28 96 28 70 Q28 30 60 20 Z`})}),H(`path`,{d:`M46 90 L46 80 M60 92 L60 82 M74 90 L74 80`,opacity:`0.5`,stroke:`oklch(28% 0.10 155)`,strokeLinecap:`round`,strokeWidth:`2.4`}),H(`circle`,{cx:`60`,cy:`6`,fill:B.moss,r:`3`,children:H(`animate`,{attributeName:`cy`,dur:`3s`,repeatCount:`indefinite`,values:`8;3;8`})}),H(K,{blink:`4.6s`,ex:60,ey:54,ink:`oklch(16% 0.08 160)`,max:3.4,r:8.5})]})}function ua(){return H(y,{children:[H(`path`,{fill:B.rose,children:H(`animate`,{attributeName:`d`,dur:`2.6s`,repeatCount:`indefinite`,values:`M60 14 Q84 44 80 76 Q78 98 60 98 Q42 98 40 76 Q36 44 60 14 Z;M52 18 Q86 40 82 76 Q80 98 60 98 Q40 98 38 76 Q32 46 52 18 Z;M68 18 Q88 46 82 76 Q80 98 60 98 Q40 98 38 76 Q34 40 68 18 Z;M60 14 Q84 44 80 76 Q78 98 60 98 Q42 98 40 76 Q36 44 60 14 Z`})}),H(`path`,{d:`M40 20 Q60 6 80 20`,fill:`none`,opacity:`0.55`,stroke:B.rose,strokeLinecap:`round`,strokeWidth:`3`,children:H(`animate`,{attributeName:`opacity`,dur:`2.6s`,repeatCount:`indefinite`,values:`0.55;0.15;0.55`})}),H(K,{blink:`3.8s`,ex:60,ey:62,ink:`oklch(22% 0.10 18)`,max:3.2,r:8}),H(`circle`,{cx:`60`,cy:`82`,fill:`oklch(22% 0.10 18)`,r:`2.6`})]})}function da(){return H(y,{children:[H(`path`,{fill:B.ember,children:H(`animate`,{attributeName:`d`,dur:`4s`,repeatCount:`indefinite`,values:`M60 34 Q100 38 100 64 Q100 92 60 94 Q20 92 20 64 Q20 38 60 34 Z;M60 40 Q110 40 108 66 Q108 96 60 96 Q12 96 12 66 Q10 40 60 40 Z;M60 28 Q92 36 92 62 Q92 88 60 90 Q28 88 28 62 Q28 36 60 28 Z;M60 34 Q100 38 100 64 Q100 92 60 94 Q20 92 20 64 Q20 38 60 34 Z`})}),H(`g`,{fill:`none`,opacity:`0.45`,stroke:`oklch(40% 0.16 30)`,strokeWidth:`2.2`,children:[H(`path`,{d:`M28 54 Q60 48 92 54`,children:H(`animate`,{attributeName:`d`,dur:`4s`,repeatCount:`indefinite`,values:`M28 54 Q60 48 92 54;M20 56 Q60 50 100 56;M32 52 Q60 46 88 52;M28 54 Q60 48 92 54`})}),H(`path`,{d:`M26 70 Q60 64 94 70`,children:H(`animate`,{attributeName:`d`,dur:`4s`,repeatCount:`indefinite`,values:`M26 70 Q60 64 94 70;M18 72 Q60 66 102 72;M30 68 Q60 62 90 68;M26 70 Q60 64 94 70`})})]}),H(K,{blink:`4.2s`,ex:66,ey:58,ink:`oklch(24% 0.10 30)`,max:3.2,r:8})]})}function eo(){return H(y,{children:[H(`path`,{fill:B.teal,children:H(`animate`,{attributeName:`d`,dur:`3.8s`,repeatCount:`indefinite`,values:`M48 96 Q24 92 26 68 Q28 44 52 38 Q78 32 88 50 Q98 66 84 84 Q70 100 48 96 Z;M46 98 Q20 92 24 66 Q28 40 54 36 Q80 30 90 50 Q100 68 84 86 Q68 102 46 98 Z;M50 94 Q28 90 28 68 Q30 46 52 40 Q76 34 86 50 Q94 64 82 82 Q72 98 50 94 Z;M48 96 Q24 92 26 68 Q28 44 52 38 Q78 32 88 50 Q98 66 84 84 Q70 100 48 96 Z`})}),H(`circle`,{cx:`32`,cy:`94`,fill:B.teal,opacity:`0.4`,r:`4`,children:H(`animate`,{attributeName:`cx`,dur:`3.8s`,repeatCount:`indefinite`,values:`32;27;32`})}),H(K,{blink:`4.8s`,ex:70,ey:58,ink:`oklch(18% 0.08 200)`,max:3.4,r:8})]})}function to(){return H(y,{children:[H(`path`,{fill:B.slate,children:H(`animate`,{attributeName:`d`,dur:`4.6s`,repeatCount:`indefinite`,values:`M60 96 Q20 96 18 78 Q16 60 46 56 Q78 52 98 62 Q110 72 104 86 Q98 96 60 96 Z;M60 98 Q14 98 14 78 Q14 58 46 54 Q80 50 102 62 Q114 74 106 88 Q98 98 60 98 Z;M60 94 Q26 94 22 78 Q20 62 46 58 Q76 54 94 62 Q106 70 100 84 Q94 94 60 94 Z;M60 96 Q20 96 18 78 Q16 60 46 56 Q78 52 98 62 Q110 72 104 86 Q98 96 60 96 Z`})}),H(`g`,{fill:`oklch(30% 0.05 244)`,opacity:`0.32`,children:[H(`circle`,{cx:`42`,cy:`76`,r:`3`}),H(`circle`,{cx:`56`,cy:`86`,r:`2.2`}),H(`circle`,{cx:`86`,cy:`80`,r:`2.6`})]}),H(K,{blink:`5.6s`,ex:68,ey:72,ink:`oklch(20% 0.06 244)`,max:3,r:7.5})]})}function no(){return H(y,{children:[H(`g`,{fill:B.citron,children:[H(`ellipse`,{cx:`48`,cy:`34`,rx:`6`,ry:`10`,children:H(`animate`,{attributeName:`cy`,dur:`3.2s`,repeatCount:`indefinite`,values:`34;30;34`})}),H(`ellipse`,{cx:`72`,cy:`32`,rx:`5.5`,ry:`9`,children:H(`animate`,{attributeName:`cy`,begin:`0.5s`,dur:`3.2s`,repeatCount:`indefinite`,values:`32;28;32`})})]}),H(`path`,{fill:B.citron,children:H(`animate`,{attributeName:`d`,dur:`3.2s`,repeatCount:`indefinite`,values:`M60 100 Q28 98 28 72 Q28 46 60 44 Q92 46 92 72 Q92 98 60 100 Z;M60 102 Q24 100 24 72 Q24 42 60 40 Q96 42 96 72 Q96 100 60 102 Z;M60 98 Q32 96 32 72 Q32 50 60 48 Q88 50 88 72 Q88 96 60 98 Z;M60 100 Q28 98 28 72 Q28 46 60 44 Q92 46 92 72 Q92 98 60 100 Z`})}),H(K,{blink:`4.2s`,ex:60,ey:68,ink:`oklch(24% 0.09 108)`,max:3.4,r:8.5})]})}function ro(){return H(y,{children:[H(`path`,{fill:B.violet,children:H(`animate`,{attributeName:`d`,dur:`4s`,repeatCount:`indefinite`,values:`M60 102 Q36 100 38 78 Q40 58 42 44 Q44 26 60 24 Q76 26 78 44 Q80 58 82 78 Q84 100 60 102 Z;M60 104 Q32 102 36 78 Q40 56 40 42 Q40 22 60 20 Q80 22 80 42 Q80 56 84 78 Q88 102 60 104 Z;M60 100 Q40 98 40 78 Q42 60 44 46 Q46 30 60 28 Q74 30 76 46 Q78 60 80 78 Q80 98 60 100 Z;M60 102 Q36 100 38 78 Q40 58 42 44 Q44 26 60 24 Q76 26 78 44 Q80 58 82 78 Q84 100 60 102 Z`})}),H(`g`,{fill:`none`,opacity:`0.4`,stroke:`oklch(28% 0.10 308)`,strokeLinecap:`round`,strokeWidth:`2.2`,children:[H(`path`,{d:`M42 74 Q60 70 78 74`}),H(`path`,{d:`M40 88 Q60 84 80 88`})]}),H(K,{blink:`5s`,ex:60,ey:52,ink:`oklch(20% 0.09 308)`,max:3.2,r:8})]})}function io(){return H(y,{children:[H(`path`,{fill:B.magenta,children:H(`animate`,{attributeName:`d`,dur:`2.9s`,repeatCount:`indefinite`,values:`M60 30 Q74 40 86 70 Q96 92 78 98 Q60 102 42 98 Q24 92 34 70 Q46 40 60 30 Z;M60 24 Q78 38 90 70 Q100 94 78 100 Q60 104 42 100 Q20 94 30 70 Q42 38 60 24 Z;M60 34 Q72 44 82 70 Q92 90 76 96 Q60 100 44 96 Q28 90 38 70 Q48 44 60 34 Z;M60 30 Q74 40 86 70 Q96 92 78 98 Q60 102 42 98 Q24 92 34 70 Q46 40 60 30 Z`})}),H(`path`,{d:`M52 22 Q60 14 68 22`,fill:`none`,opacity:`0.5`,stroke:B.magenta,strokeLinecap:`round`,strokeWidth:`3`,children:H(`animate`,{attributeName:`opacity`,dur:`2.9s`,repeatCount:`indefinite`,values:`0.5;0.12;0.5`})}),H(K,{blink:`3.6s`,ex:60,ey:70,ink:`oklch(22% 0.10 345)`,max:3.2,r:8})]})}var ao={round:{ex:68,ey:58,max:3.4},drop:{ex:60,ey:56,max:3.2},dome:{ex:60,ey:54,max:3.4},flame:{ex:60,ey:62,max:3.2},oval:{ex:66,ey:58,max:3.2},bean:{ex:70,ey:58,max:3.4},pebble:{ex:68,ey:72,max:3},sprout:{ex:60,ey:68,max:3.4},tower:{ex:60,ey:52,max:3.2},wedge:{ex:60,ey:70,max:3.2}},oo={round:{cy:108,rx:26,dur:`3.6s`},drop:{cy:106,rx:24,dur:`4.4s`},dome:{cy:104,rx:27,dur:`3s`},flame:{cy:106,rx:22,dur:`2.6s`},oval:{cy:102,rx:32,dur:`4s`},bean:{cy:102,rx:26,dur:`3.8s`},pebble:{cy:102,rx:34,dur:`4.6s`},sprout:{cy:106,rx:26,dur:`3.2s`},tower:{cy:108,rx:20,dur:`4s`},wedge:{cy:106,rx:28,dur:`2.9s`}};function so({kind:e}){switch(e){case`drop`:return H(ca,{});case`dome`:return H(la,{});case`flame`:return H(ua,{});case`oval`:return H(da,{});case`bean`:return H(eo,{});case`pebble`:return H(to,{});case`sprout`:return H(no,{});case`tower`:return H(ro,{});case`wedge`:return H(io,{});default:return H(oa,{})}}function co({animated:e=!0,goggles:t=!1,kind:n=`round`,size:r=160,className:i}){let a=L(null),o=ao[n],s=oo[n];return aa(a,o,e),st(()=>{let t=a.current;if(!t)return;let n=typeof window<`u`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;e&&!n?t.unpauseAnimations():(t.pauseAnimations(),t.setCurrentTime(0))},[e]),H(`svg`,{"aria-hidden":`true`,className:i,height:r,overflow:`visible`,ref:a,style:{display:`block`},viewBox:`0 0 120 120`,width:r,children:[H(`ellipse`,{className:`e-shadow`,cx:`60`,cy:s.cy,fill:`#000`,opacity:`0.14`,rx:s.rx,ry:`4.5`,children:H(`animate`,{attributeName:`rx`,dur:s.dur,repeatCount:`indefinite`,values:`${s.rx};${s.rx*.8};${s.rx}`})}),H(`g`,{className:`e-lean`,children:[H(so,{kind:n}),t?H(ci,{kind:n}):null]})]})}var lo=new Map,J=null,uo=new WeakMap;function es(e){let t=lo.get(e);if(t)return t;if(!J){let e=document.createElement(`canvas`);e.width=1,e.height=1,J=e.getContext(`2d`,{willReadFrequently:!0})}let n=[.5,.5,.5];if(J){J.clearRect(0,0,1,1),J.fillStyle=`#808080`,J.fillStyle=e,J.fillRect(0,0,1,1);let[t,r,i]=J.getImageData(0,0,1,1).data;n=[t/255,r/255,i/255]}return lo.set(e,n),n}function ts(e,t){let n=uo.get(e);return n||((n=document.createElement(`span`)).setAttribute(`aria-hidden`,`true`),n.style.cssText=`position:absolute;width:0;height:0;overflow:hidden;visibility:hidden`,e.appendChild(n),uo.set(e,n)),n.style.color=``,n.style.color=t,es(getComputedStyle(n).color||`#808080`)}var ns=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n];function rs(e,t){let n=ts(e,B[rr[t]]),r=Math.max(...n),i=[Math.min(1,n[0]+n[0]/(r||1)*.45),Math.min(1,n[1]+n[1]/(r||1)*.45),Math.min(1,n[2]+n[2]/(r||1)*.45)];return{body:ns(n,[1,1,1],.12),deep:ns(n,[.03,.02,.06],.62),tip:ns(i,[1,1,1],.12)}}var e=`#version 300 es
precision highp float;
#define BLOBS ${ar}
#define EXTRAS ${sr}
#define VIEW ${152 .toFixed(1)}
#define ORIGIN ${(-16).toFixed(1)}
#define TAU 6.2831853
uniform vec2 uResolution;
uniform float uTime;
uniform vec4 uBlobs[BLOBS];
uniform float uFalloff;
uniform float uScale;
uniform float uFur;
uniform float uPeriod;
uniform float uInflate;
uniform float uDensity;
uniform float uThick;
uniform vec2 uLean;
uniform vec2 uTurn;
uniform float uGoggles;
uniform vec3 uLight;
uniform vec3 uBody;
uniform vec3 uDeep;
uniform vec3 uTip;
uniform vec3 uEye;
uniform float uWind;
uniform vec2 uGaze;
uniform vec4 uExtras[EXTRAS];
uniform vec4 uExtraMeta[EXTRAS];
uniform vec2 uWobble;
uniform float uClarity;
uniform float uSoftness;
uniform vec4 uPull;
#ifdef JELLY_COAT

vec3 deformJelly(vec3 p) {
  vec3 q=p-vec3(60.0,60.0,0.0);
  vec3 local=q/max(uScale,1.0);
  float softness=clamp(uSoftness,0.0,1.5);
  float phase=TAU*uTime/uPeriod;
  vec2 lag=clamp(uWobble,vec2(-7.0),vec2(7.0));
  float squash=softness*(sin(phase)*0.08+sin(phase*1.7)*0.012+lag.y*0.012);
  q.xz*=inversesqrt(1.0+squash);
  q.y*=1.0+squash;
  float top=clamp(1.0-p.y/125.0,0.0,1.0);
  q.x+=softness*(lag.x*1.15*top*top+sin(phase*0.8+local.y*2.5)*0.8);
  float wave=sin(local.x*3.1+uTime*1.15)*sin(local.y*2.7-uTime*0.85)*sin(local.z*2.6+uTime*0.65);
  vec3 d1=local-vec3(-0.42,-0.32,0.72);
  vec3 d2=local-vec3(0.45,0.46,0.7);
  float dents=-3.2*exp(-dot(d1,d1)*8.0)-2.1*exp(-dot(d2,d2)*9.0);
  float face=1.0-0.8*exp(-dot(p.xy-uEye.xy,p.xy-uEye.xy)/(uEye.z*uEye.z*3.0));
  q+=normalize(local+vec3(0.0,0.001,0.0))*softness*face*(wave*3.2+dents);
  vec2 grab=(p.xy-uPull.xy)/max(uScale*0.65,1.0);
  float influence=exp(-dot(grab,grab)*2.0)*smoothstep(-0.2,0.65,local.z);
  q.xy+=uPull.zw*softness*influence;
  q.z-=length(uPull.zw)*softness*influence*0.15;
  return q+vec3(60.0,60.0,0.0);
}

#endif
vec2 eyeCentre() { return uEye.xy; }
float bodyK(vec2 p) {
  float sum=0.0;
  for(int i=0;i<BLOBS;i++){
    vec4 b=uBlobs[i];if(b.z<=0.0)continue;
    vec2 q=(p-b.xy)/b.zw;sum+=exp(-uFalloff*dot(q,q));
  }
  return sqrt(max(0.0,-log(max(sum,1e-8))/uFalloff));
}
float sdBody(vec2 p){return (bodyK(p)-1.0)*uScale;}
vec3 rotateCoat(vec3 p) {
  vec3 q=vec3(p.x,cos(uTurn.y)*p.y-sin(uTurn.y)*p.z,sin(uTurn.y)*p.y+cos(uTurn.y)*p.z);
  return vec3(cos(uTurn.x)*q.x+sin(uTurn.x)*q.z,q.y,-sin(uTurn.x)*q.x+cos(uTurn.x)*q.z);
}
vec3 bodyStretch(){float s=sin(TAU*uTime/uPeriod)*0.018;return vec3(1.0+s,1.0-s,1.0/(1.0-s*s));}
vec3 poseCoat(vec3 p) {
  float w=TAU*uTime/uPeriod;
#ifdef JELLY_COAT
  p=deformJelly(p);
#endif
  vec3 q=(p-vec3(60.0,60.0,0.0))*bodyStretch();
  q.xy+=uLean*(1.15-p.y/120.0)*0.3;

  q=rotateCoat(q);
  q.xy+=vec2(60.0+sin(w)*1.5,60.0+cos(w*0.8)*1.1);
  return q;
}
vec3 poseNormal(vec3 p,vec3 normal){
#ifdef JELLY_COAT
  vec3 tangent=normalize(cross(normal,abs(normal.y)>0.9?vec3(1.0,0.0,0.0):vec3(0.0,1.0,0.0)));
  vec3 bitangent=cross(normal,tangent);
  vec3 t=poseCoat(p+tangent*0.12)-poseCoat(p-tangent*0.12);
  vec3 b=poseCoat(p+bitangent*0.12)-poseCoat(p-bitangent*0.12);
  return normalize(cross(t,b));
#else
  return rotateCoat(normalize(normal/bodyStretch()));
#endif
}
float coatZoom(){
  float extent=0.0;
  for(int i=0;i<BLOBS;i++){
    vec4 b=uBlobs[i];if(b.z<=0.0)continue;
    extent=max(extent,max(max(abs(b.x-60.0)+b.z,abs(b.y-60.0)+b.w),b.z*uInflate/30.0));
  }
  return min(1.0,65.0/(extent+uFur*1.2+3.0));
}
vec4 projectCoat(vec3 p){
  float zoom=coatZoom();
  vec2 screen=(p.xy-60.0)*zoom+60.0;
  return vec4((screen.x-ORIGIN)/VIEW*2.0-1.0,1.0-(screen.y-ORIGIN)/VIEW*2.0,-p.z*zoom/150.0,1.0);
}
float sdArc(vec2 q,float r,float span){float a=clamp(atan(q.x,-q.y),-span,span);return length(q-vec2(sin(a),-cos(a))*r);}
vec4 extrasOver(vec2 p,vec3 ink,vec3 bodyCol,float aa){
  vec4 acc=vec4(0.0);
  for(int i=0;i<EXTRAS;i++){
    vec4 m=uExtraMeta[i],g=uExtras[i];int kind=int(m.x+0.5);
    if(kind==0||kind==2||(kind==3&&m.w>0.5))continue;
    vec2 q=p-g.xy;float distance=1000.0,hw=m.z*0.5;
    if(kind==1){distance=length(q)-g.z;hw=0.0;}
    else if(kind==3)distance=sdArc(q,g.z,g.w);
    else if(kind==4)distance=length(vec2(q.x,max(abs(q.y)-g.z,0.0)));
    else if(kind==5){
      // On this page the drop keeps smiling (elsewhere its mouth wavers into an S).
      float s=0.0;
      float x=clamp(q.x,0.0,g.z),u=x/g.z;
      float y=g.w*mix(2.0*sin(TAU*0.5*u)-1.8*u*u,-sin(TAU*u),s);
      float dy=g.w/g.z*mix(TAU*cos(TAU*0.5*u)-3.6*u,-TAU*cos(TAU*u),s);
      vec2 d=q-vec2(x,y);distance=length(vec2(d.x,d.y/sqrt(1.0+dy*dy)));
    }
    else if(kind==6){float x=clamp(q.x,0.0,g.z);distance=length(q-vec2(x,g.w*sin(TAU*0.5*x/g.z)));}
    float a=(1.0-smoothstep(hw-aa,hw+aa,distance))*m.y;
    vec3 color=mix(ink,bodyCol*0.45,0.2);
    acc=vec4(color*a,a)+acc*(1.0-a);
  }
  return acc;
}

vec4 gogglesOver(vec2 p, float aa, float front) {
  if (uGoggles < 0.5) return vec4(0.0);
  vec2 q = p - eyeCentre();
  float er = uEye.z * 1.35;
  float d = length(q);
  float outer = er * 1.27;
  float bandY = q.y + 1.7 * pow(q.x / max(uScale, 1.0), 2.0);
  float band = 1.0 - smoothstep(uEye.z * 0.31 - aa, uEye.z * 0.31 + aa, abs(bandY));
  // Taper into the surface; fine irregular coverage lets fur cover the strap ends.
  float skin = -sdBody(p);
  float grain = sin(p.x * 7.3 + sin(p.y * 4.1)) * 0.6;
  float tuck = smoothstep(0.5, 6.0, skin + grain);
  band *= tuck * mix(1.0, smoothstep(outer - aa, outer + aa, d), front);
  float curve = clamp(skin / max(uScale, 1.0), 0.0, 1.0);
  vec3 leather = mix(vec3(0.12, 0.055, 0.025), vec3(0.43, 0.24, 0.1), curve);
  float seam = 1.0 - smoothstep(0.12, 0.35, abs(abs(bandY) - uEye.z * 0.22));
  leather += vec3(0.11, 0.065, 0.025) * seam * step(0.4, fract(p.x * 0.65));
  vec4 acc = vec4(leather * band, band);
  return acc;
}

`;function is(e){let t=[];for(let n=0;n<e.extraMeta.length/4;n++){let[r,,i,a]=e.extraMeta.slice(n*4,n*4+4);if(r!==2&&!(r===3&&a>.5))continue;let[o,s,c,l]=e.extras.slice(n*4,n*4+4),u=r===2?16:32,d=(e,t)=>{let a=e/u*(r===2?Math.PI:l*2)-(r===2?0:l),d=t/16*Math.PI*2,f=r===2?[Math.sin(a)*Math.cos(d),-Math.cos(a),Math.sin(a)*Math.sin(d)]:[Math.sin(a)*Math.cos(d),-Math.cos(a)*Math.cos(d),Math.sin(d)],p=r===2?[o,s,0]:[o+Math.sin(a)*c,s-Math.cos(a)*c,0],m=r===2?c:i*.5;return[...p.map((e,t)=>e+f[t]*m),...f,n]},f=(e,n,r)=>{let i=n.map((t,n)=>t-e[n]),a=r.map((t,n)=>t-e[n]),o=[i[1]*a[2]-i[2]*a[1],i[2]*a[0]-i[0]*a[2],i[0]*a[1]-i[1]*a[0]].reduce((t,n,r)=>t+n*e[r+3],0)<0?[e,r,n]:[e,n,r];for(let e of o)t.push(...e)};for(let e=0;e<u;e++)for(let t=0;t<16;t++){let n=d(e,t),r=d(e+1,t),i=d(e+1,t+1),a=d(e,t+1);f(n,r,i),f(n,i,a)}}return new Float32Array(t)}function as(e,t){let n=new Map,r=[[`aPosition`,3,0],[`aNormal`,3,12],[`aExtra`,1,24]];return{draw(i){let a=`${i.extras.join(`,`)}:${i.extraMeta.join(`,`)}`,o=n.get(a);if(!o){let t=e.createBuffer();if(!t)throw Error(`figure: accessory allocation failed`);let r=is(i);if(e.bindBuffer(e.ARRAY_BUFFER,t),e.bufferData(e.ARRAY_BUFFER,r,e.STATIC_DRAW),o={buffer:t,count:r.length/7},n.set(a,o),n.size>24){let t=n.entries().next().value;t&&(e.deleteBuffer(t[1].buffer),n.delete(t[0]))}}e.bindBuffer(e.ARRAY_BUFFER,o.buffer);for(let[n,i,a]of r){let r=e.getAttribLocation(t,n);e.enableVertexAttribArray(r),e.vertexAttribPointer(r,i,e.FLOAT,!1,28,a)}e.drawArrays(e.TRIANGLES,0,o.count)},dispose(){for(let t of n.values())e.deleteBuffer(t.buffer);n.clear()}}}var os=`${e}
in vec3 aPosition;
in vec3 aNormal;
in float aExtra;
out vec3 vNormal;
out float vAlpha;
void main(){
  int index=int(aExtra+0.5);
  vec3 p=aPosition;
  p.y+=sin(uTime*1.5+float(index)*1.7)*1.2;
  p.x+=cos(uTime*1.1+float(index))*0.5;
  vNormal=rotateCoat(aNormal);
  vAlpha=mix(uExtraMeta[index].y,1.0,0.65);
  gl_Position=projectCoat(poseCoat(p));
}
`,ss=`${e}
in vec3 vNormal;
in float vAlpha;
out vec4 outColor;
void main(){
  vec3 n=normalize(vNormal),light=normalize(uLight);
  float diffuse=max(dot(n,light),0.0);
  vec3 color=mix(uDeep,uBody,0.55+diffuse*0.45)*(0.7+diffuse*0.45);
  vec3 halfLight=normalize(light+vec3(0.0,0.0,1.0));
  color+=vec3(0.85)*pow(max(dot(n,halfLight),0.0),48.0);
  color+=uTip*pow(1.0-abs(n.z),3.0)*0.2;
  outColor=vec4(color*vAlpha,vAlpha);
}
`,cs={inflate:27,softness:.05,clarity:.15},ls=`uResolution.uTime.uBlobs.uFalloff.uScale.uFur.uPeriod.uInflate.uDensity.uThick.uLean.uLight.uBody.uDeep.uTip.uEye.uWind.uGaze.uTurn.uGoggles.uExtras.uExtraMeta.uWobble.uClarity.uSoftness.uPull`.split(`.`);function us(e,t,n){let r=e.createShader(t);if(!r)throw Error(`figure fur: could not create shader`);if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS)){let t=e.getShaderInfoLog(r);throw e.deleteShader(r),Error(`figure fur: shader compile failed — ${t}`)}return r}function X(e,t,n){let r=e.getContext(`webgl2`,{alpha:!0,antialias:!0,depth:!0,premultipliedAlpha:!0,preserveDrawingBuffer:!1,stencil:!1});if(!r)return null;let i=null;try{let e=us(r,r.VERTEX_SHADER,n.vertex),a=us(r,r.FRAGMENT_SHADER,t);if(!(i=r.createProgram()))throw Error(`figure fur: could not create program`);if(r.attachShader(i,e),r.attachShader(i,a),r.linkProgram(i),r.deleteShader(e),r.deleteShader(a),!r.getProgramParameter(i,r.LINK_STATUS))throw Error(`figure fur: link failed — ${r.getProgramInfoLog(i)}`)}catch(e){return i&&r.deleteProgram(i),console.error(e),null}let a={};for(let e of ls)a[e]=r.getUniformLocation(i,e);let o=r.createVertexArray();r.bindVertexArray(o);let s=n.geometry(r,i),c=r.useProgram.bind(r);r.enable(r.BLEND),r.blendFunc(r.ONE,r.ONE_MINUS_SRC_ALPHA);let l=!1,u=1;return{dispose(){l||(l=!0,s.dispose(),r.deleteVertexArray(o),r.deleteProgram(i))},render(e){l||(c(i),r.bindVertexArray(o),r.uniform2f(a.uResolution,u,u),r.uniform1f(a.uTime,e.time),r.uniform4fv(a.uBlobs,e.blobs),r.uniform1f(a.uFalloff,e.falloff),r.uniform1f(a.uScale,e.scale),r.uniform1f(a.uFur,e.fur),r.uniform1f(a.uPeriod,e.period),r.uniform1f(a.uInflate,e.inflate),r.uniform1f(a.uDensity,e.density),r.uniform1f(a.uThick,e.thick),r.uniform1f(a.uClarity,e.clarity),r.uniform1f(a.uSoftness,e.softness??cs.softness),r.uniform4fv(a.uPull,e.pull??[60,60,0,0]),r.uniform2fv(a.uLean,e.lean),r.uniform3fv(a.uLight,e.light),r.uniform3fv(a.uBody,e.body),r.uniform3fv(a.uDeep,e.deep),r.uniform3fv(a.uTip,e.tip),r.uniform3fv(a.uEye,e.eye),r.uniform1f(a.uWind,e.wind),r.uniform2fv(a.uGaze,e.gaze),r.uniform2fv(a.uTurn,e.turn??[0,0]),r.uniform1f(a.uGoggles,+!!e.goggles),r.uniform4fv(a.uExtras,e.extras),r.uniform4fv(a.uExtraMeta,e.extraMeta),r.uniform2fv(a.uWobble,e.wobble),r.enable(r.SCISSOR_TEST),r.scissor(0,0,u,u),r.enable(r.DEPTH_TEST),r.depthFunc(r.LEQUAL),r.depthMask(!0),r.frontFace(r.CW),n.doubleSided?r.disable(r.CULL_FACE):(r.enable(r.CULL_FACE),r.cullFace(r.BACK)),n.clear!==!1&&(r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT|r.DEPTH_BUFFER_BIT)),r.depthMask(n.depthWrite!==!1),s.draw(e))},viewport(e){l||(u=e,r.viewport(0,0,e,e))}}}var ds=new Map,ec=[[0,5,1,6],[0,1,2,6],[0,2,3,6],[0,3,7,6],[0,7,4,6],[0,4,5,6]];function tc(e){return`${e.blobs.join(`,`)}:${e.falloff}:${e.inflate}`}function nc(e,t){let n=0,r=[0,0,0];for(let i=0;i<t.blobs.length;i+=4){let a=t.blobs[i+2],o=t.blobs[i+3];if(a<=0||o<=0)continue;let s=a*t.inflate/30,c=e[0]-t.blobs[i],l=e[1]-t.blobs[i+1],u=e[2],d=Math.exp(-t.falloff*(c*c/(a*a)+l*l/(o*o)+u*u/(s*s)));n+=d,r[0]+=d*c/(a*a),r[1]+=d*l/(o*o),r[2]+=d*u/(s*s)}let i=Math.hypot(...r)||1;return{value:n,normal:[r[0]/i,r[1]/i,r[2]/i]}}function rc(e){let t=tc(e),n=ds.get(t);if(n)return n;let r=[1/0,1/0,1/0],i=[-1/0,-1/0,-1/0];for(let t=0;t<e.blobs.length;t+=4){if(e.blobs[t+2]<=0)continue;let n=[e.blobs[t],e.blobs[t+1],0],a=[e.blobs[t+2],e.blobs[t+3],e.blobs[t+2]*e.inflate/30];for(let e=0;e<3;e++)r[e]=Math.min(r[e],n[e]-a[e]*1.5),i[e]=Math.max(i[e],n[e]+a[e]*1.5)}let[a,o,s]=i.map((e,t)=>Math.ceil((e-r[t])/2.7)+1),c=[],l=[];for(let t=0;t<s;t++)for(let n=0;n<o;n++)for(let i=0;i<a;i++){let a=[r[0]+i*2.7,r[1]+n*2.7,r[2]+t*2.7];c.push(a),l.push(nc(a,e).value)}let u=Math.exp(-e.falloff),d=[],f=0,p=(e,t)=>{let n=(u-l[e])/(l[t]-l[e]);return[0,1,2].map(r=>c[e][r]+(c[t][r]-c[e][r])*n)},m=(t,n,r)=>{let i=n.map((e,n)=>e-t[n]),a=r.map((e,n)=>e-t[n]),o=[i[1]*a[2]-i[2]*a[1],i[2]*a[0]-i[0]*a[2],i[0]*a[1]-i[1]*a[0]],s=Math.hypot(...o)*.5;if(s<1e-9)return;let c=nc(t,e).normal,l=o.reduce((e,t,n)=>e+t*c[n],0)<0?[t,r,n]:[t,n,r];for(let t of l)d.push(...t,...nc(t,e).normal);f+=s};for(let e=0;e<s-1;e++)for(let t=0;t<o-1;t++)for(let n=0;n<a-1;n++){let r=n+a*(t+o*e),i=a*o,s=[r,r+1,r+a+1,r+a,r+i,r+i+1,r+i+a+1,r+i+a];if(!(s.every(e=>l[e]<u)||s.every(e=>l[e]>=u)))for(let e of ec){let t=e.map(e=>s[e]).filter(e=>l[e]>=u),n=e.map(e=>s[e]).filter(e=>l[e]<u);if(t.length===1)m(...n.map(e=>p(t[0],e)));else if(t.length===3)m(...t.map(e=>p(n[0],e)));else if(t.length===2){let e=p(t[0],n[0]),r=p(t[0],n[1]),i=p(t[1],n[0]),a=p(t[1],n[1]);m(e,r,i),m(r,a,i)}}}let h={vertices:new Float32Array(d),area:f};if(ds.set(t,h),ds.size>24){let e=ds.keys().next().value;e&&ds.delete(e)}return h}function ic(e,t,n){let r=0,i=200;for(let a=0;a<24;a++){let a=(r+i)/2,o=0;for(let r=0;r<e.blobs.length;r+=4){let[i,s,c,l]=e.blobs.slice(r,r+4);c<=0||(o+=Math.exp(-e.falloff*(((t-i)/c)**2+((n-s)/l)**2+(a/(c*e.inflate/30))**2)))}o>Math.exp(-e.falloff)?r=a:i=a}return(r+i)/2}function ac(e){let t=[],[n,r,i]=e.eye,a=i*1.35,o=ic(e,n,r),s=(e,n,r)=>{let i=n.map((t,n)=>t-e[n]),a=r.map((t,n)=>t-e[n]),o=[i[1]*a[2]-i[2]*a[1],i[2]*a[0]-i[0]*a[2],i[0]*a[1]-i[1]*a[0]];for(let i of o.reduce((t,n,r)=>t+n*e[r+3],0)<0?[e,r,n]:[e,n,r])t.push(...i)},c=(e,t,n)=>{for(let r=0;r<e;r++)for(let i=0;i<t;i++){let a=n(r/e,i/t),o=n((r+1)/e,i/t),c=n((r+1)/e,(i+1)/t),l=n(r/e,(i+1)/t);s(a,o,c),s(a,c,l)}},l=(e,t,i,a,s)=>c(96,16,(c,l)=>{let u=c*Math.PI*2,d=l*Math.PI*2,f=Math.cos(u)*Math.cos(d)/t,p=Math.sin(u)*Math.cos(d)/t,m=Math.sin(d)/a,h=Math.hypot(f,p,m);return[n+Math.cos(u)*(e+Math.cos(d)*t),r+Math.sin(u)*(e+Math.cos(d)*t),o+i+Math.sin(d)*a,f/h,p/h,m/h,s]});l(a*1.14,a*.2,.3,1.5,0),l(a*1.13,a*.14,2.1,1.8,1);for(let e=0;e<4;e++){let t=Math.PI/4+e*Math.PI/2,i=n+Math.cos(t)*a*1.13,s=r+Math.sin(t)*a*1.13;c(10,12,(e,t)=>{let n=e*Math.PI,r=t*Math.PI*2,a=[Math.sin(n)*Math.cos(r),Math.sin(n)*Math.sin(r),Math.cos(n)];return[i+a[0]*.65,s+a[1]*.65,o+3.9+a[2]*.4,...a,2]})}return c(18,96,(e,t)=>{let i=t*Math.PI*2,s=Math.cos(i)*e,c=Math.sin(i)*e,l=[s*.45,c*.45,1],u=Math.hypot(...l);return[n+s*a,r+c*a,o+2.4+2.3*(1-e*e),l[0]/u,l[1]/u,l[2]/u,3]}),new Float32Array(t)}function oc(e,t){let n=new Map,r=[[`aPosition`,3,0],[`aNormal`,3,12],[`aMaterial`,1,24]];return{draw(i){if(!i.goggles)return;let a=`${tc(i)}:${i.eye.join(`,`)}`,o=n.get(a);if(!o){let t=e.createBuffer();if(!t)throw Error(`figure: goggle allocation failed`);let r=ac(i);if(e.bindBuffer(e.ARRAY_BUFFER,t),e.bufferData(e.ARRAY_BUFFER,r,e.STATIC_DRAW),o={buffer:t,count:r.length/7},n.set(a,o),n.size>24){let t=n.entries().next().value;t&&(e.deleteBuffer(t[1].buffer),n.delete(t[0]))}}e.bindBuffer(e.ARRAY_BUFFER,o.buffer);for(let[n,i,a]of r){let r=e.getAttribLocation(t,n);e.enableVertexAttribArray(r),e.vertexAttribPointer(r,i,e.FLOAT,!1,28,a)}e.drawArrays(e.TRIANGLES,0,o.count)},dispose(){for(let{buffer:t}of n.values())e.deleteBuffer(t);n.clear()}}}var sc=`${e}
in vec3 aPosition;
in vec3 aNormal;
in float aMaterial;
out vec3 vNormal;
flat out int vMaterial;
void main(){
  vNormal=poseNormal(aPosition,aNormal);
  vMaterial=int(aMaterial+0.5);
  gl_Position=projectCoat(poseCoat(aPosition));
}
`,cc=`${e}
in vec3 vNormal;
flat in int vMaterial;
out vec4 outColor;
void main(){
  vec3 n=normalize(vNormal),light=normalize(uLight),view=vec3(0.0,0.0,1.0);
  float diffuse=max(dot(n,light),0.0);
  float spec=pow(max(dot(n,normalize(light+view)),0.0),48.0);
  if(vMaterial==3){
    float fres=0.025+0.975*pow(1.0-max(dot(n,view),0.0),5.0);
    float shine=pow(max(dot(n,normalize(light+view)),0.0),100.0);
    float alpha=0.045+fres*0.3+shine*0.38;
    vec3 glass=mix(vec3(0.35,0.65,0.73),vec3(1.0),clamp(shine*3.0,0.0,1.0));
    outColor=vec4(glass*alpha,alpha);return;
  }
  vec3 base=vMaterial==0?vec3(0.1,0.065,0.04):vMaterial==2?vec3(0.3,0.18,0.07):vec3(0.68,0.4,0.12);
  vec3 reflected=mix(vec3(0.1,0.065,0.04),vec3(1.0,0.85,0.52),smoothstep(-0.7,0.8,-reflect(-view,n).y));
  vec3 color=base*(0.4+diffuse*0.75)+reflected*(vMaterial==0?0.04:0.27)+vec3(1.0,0.9,0.65)*spec*(vMaterial==0?0.1:0.8);
  outColor=vec4(color,1.0);
}
`,lc=[`round`,`dome`,`drop`];function uc(e){return lc.some(t=>t===e)}var dc={round:{width:1,height:1,depth:1,offsetY:0,taper:0,crownLift:0},dome:{width:.9,height:.9,depth:.94,offsetY:0,taper:0,crownLift:10},drop:{width:.84,height:.94,depth:.86,offsetY:-5,taper:.22,crownLift:9}},el=Math.PI*2,Z=function(){let e=[],t=(t,n,r)=>{let i=[n[0]-t[0],n[1]-t[1],n[2]-t[2]],a=[r[0]-t[0],r[1]-t[1],r[2]-t[2]],o=[i[1]*a[2]-i[2]*a[1],i[2]*a[0]-i[0]*a[2],i[0]*a[1]-i[1]*a[0]],s=o[0]*t[3]+o[1]*t[4]+o[2]*t[5]<0?[t,r,n]:[t,n,r];for(let t of s)e.push(...t)},n=(e,n,r)=>{for(let i=0;i<e;i++)for(let a=0;a<n;a++){let o=r(i/e,a/n),s=r((i+1)/e,a/n),c=r((i+1)/e,(a+1)/n),l=r(i/e,(a+1)/n);t(o,s,c),t(o,c,l)}},r=(e,t,n,r=44,i=48,a=44)=>{let o=Math.sin(e)*Math.sin(t),s=-Math.cos(e),c=Math.sin(e)*Math.cos(t),l=[o/r,s/i,c/a],u=Math.hypot(...l);return[60+r*o,61+i*s,a*c,l[0]/u,l[1]/u,l[2]/u,n]},i=e=>1.34+.13*Math.abs(Math.sin(e))+.14*Math.max(0,-Math.cos(e));n(34,112,(e,t)=>{let n=t*el;return r(.002+e*i(n),n,0,46,51,45)}),n(3,112,(e,t)=>{let n=t*el;return r(i(n)+e*.045,n,1,46.2,51.2,45.2)});for(let e of[0,Math.PI])n(28,4,(t,n)=>r(.03+t*1.3,e+(n-.5)*.105,2,47.6,52.4,46.6));let a=(e,t,r,i,a,o,s)=>{n(16,28,(n,c)=>{let l=.001+n*(Math.PI-.002),u=c*el,d=Math.sin(l)*Math.sin(u),f=-Math.cos(l),p=Math.sin(l)*Math.cos(u),m=[d/i,f/a,p/o],h=Math.hypot(...m);return[e+d*i,t+f*a,r+p*o,m[0]/h,m[1]/h,m[2]/h,s]})};a(60,9,5,5,3,6,0);for(let e of[-1,1])a(60+e*41,64,3,10.5,19,13.5,0),a(60+e*40,66,15,8.5,16,10.5,3),a(60+e*44,71,28,8.5,21,8,4),a(60+e*38,70,30,5,17,5.5,3),a(60+e*46,66,31,8,12,9.5,4),a(60+e*47,66,38,5.2,7.8,4.6,8),a(60+e*48,66,42,2.5,3.2,1.9,9);let o=(e,t,n,r=0)=>{let i=t*2-1,a=Math.min(e,1-e),o=Math.max(0,(.3-a)/.3),s=45-10*(1-Math.sqrt(Math.max(0,1-o*o))),c=40.8+6.4*i*i,l=84.4-8.3*i*i,u=60+i*s,d=c+(l-c)*e,f=1-(e*2-1)**2,p=51.4+5.7*(1-i*i)+1.7*f+r,m=[.28*i,.13*(e*2-1),1],h=Math.hypot(...m);return[u,d,p,m[0]/h,m[1]/h,m[2]/h,n]};n(22,72,(e,t)=>o(e,t,5));for(let[e,t]of[[0,.045],[.965,1]])n(2,72,(n,r)=>o(e+n*(t-e),r,6,.95));for(let e of[0,1])n(16,2,(t,n)=>o(t,e===0?n*.018:1-n*.018,6,.95));for(let e of[0,1])n(2,72,(t,n)=>o(e,n,6,t*1.4)),n(2,24,(t,n)=>o(n,e,6,t*1.4));return n(1,72,(e,t)=>o(e*.014,t,7,1.28)),new Float32Array(e)}();function tl(e){let t=dc[e];if(e===`round`)return Z;let n=new Float32Array(Z.length);for(let e=0;e<n.length;e+=7){let r=Z[e+1],i=1-t.taper*Math.max(0,(61-r)/48),a=t.width*i,o=t.depth*i,s=Math.min(1,Math.max(0,(47-r)/34)),c=t.crownLift*s*s*(3-2*s);n[e]=60+(Z[e]-60)*a,n[e+1]=61+(r-61)*t.height+t.offsetY-c,n[e+2]=Z[e+2]*o;let l=Z[e+3]/a,u=Z[e+4]/t.height,d=Z[e+5]/o,f=Math.hypot(l,u,d);n[e+3]=l/f,n[e+4]=u/f,n[e+5]=d/f,n[e+6]=Z[e+6]}return n}function nl(e,t){let n=new Map;for(let t of lc){let r=e.createBuffer();if(!r){for(let t of n.values())e.deleteBuffer(t);throw Error(`figure: helmet allocation failed`)}e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,tl(t),e.STATIC_DRAW),n.set(t,r)}let r=[[`aPosition`,3,0],[`aNormal`,3,12],[`aMaterial`,1,24]];return{draw(i){if(!(i.gooseHelmet&&i.helmetKind))return;let a=n.get(i.helmetKind);if(!a)throw Error(`figure: helmet shape is missing`);e.bindBuffer(e.ARRAY_BUFFER,a);for(let[n,i,a]of r){let r=e.getAttribLocation(t,n);e.enableVertexAttribArray(r),e.vertexAttribPointer(r,i,e.FLOAT,!1,28,a)}e.drawArrays(e.TRIANGLES,0,Z.length/7)},dispose(){for(let t of n.values())e.deleteBuffer(t)}}}var rl=`${e}
in vec3 aPosition;
in vec3 aNormal;
in float aMaterial;
out vec3 vNormal;
out vec3 vLocal;
flat out int vMaterial;

// Flight gear is rigid: it follows the head without inheriting jelly dents.
vec3 poseHelmet(vec3 p) {
  float w = TAU * uTime / uPeriod;
  vec3 q = p - vec3(60.0, 60.0, 0.0);
  q.xy += uLean * (1.15 - p.y / 120.0) * 0.3;
  q = rotateCoat(q);
  q.xy += vec2(60.0 + sin(w) * 1.5, 60.0 + cos(w * 0.8) * 1.1);
  return q;
}

void main() {
  vNormal = rotateCoat(aNormal);
  vLocal = aPosition;
  vMaterial = int(aMaterial + 0.5);
  gl_Position = projectCoat(poseHelmet(aPosition));
}
`,il=`${e}
in vec3 vNormal;
in vec3 vLocal;
flat in int vMaterial;
out vec4 outColor;

float stripe(float offset, float halfWidth) {
  float aa = max(fwidth(offset) * 0.8, 0.4);
  return 1.0 - smoothstep(halfWidth - aa, halfWidth + aa, abs(offset));
}

vec3 enamel(vec3 paint, vec3 normal, vec3 light, vec3 view) {
  vec3 halfVector = normalize(light + view);
  float key = max(dot(normal, light), 0.0);
  float bounce = max(dot(normal, normalize(vec3(0.6, 0.38, 0.7))), 0.0);
  float broad = pow(max(dot(normal, halfVector), 0.0), 18.0);
  float sharp = pow(max(dot(normal, halfVector), 0.0), 88.0);
  float edge = pow(1.0 - max(dot(normal, view), 0.0), 3.0);
  vec3 shaded = paint * (0.27 + 0.66 * key + 0.14 * bounce);
  shaded += vec3(1.0, 0.66, 0.54) * broad * 0.19;
  shaded += vec3(1.0, 0.88, 0.77) * sharp * 0.52;
  return shaded + paint * edge * 0.18;
}

void main() {
  vec3 normal = normalize(vNormal);
  vec3 light = normalize(uLight);
  vec3 view = vec3(0.0, 0.0, 1.0);
  float facing = clamp(dot(normal, view), 0.0, 1.0);
  vec3 red = vec3(0.97, 0.018, 0.022);
  vec3 color;
  vec3 surfaceReflection = vec3(0.0);
  float alpha = 1.0;

  if (vMaterial == 0) {
    // Angular racing graphics follow the dome into the sides, not the screen.
    float azimuth = atan(abs(vLocal.x - 60.0), max(vLocal.z, 1.0));
    float front = smoothstep(-8.0, 3.0, vLocal.z);
    float wing = smoothstep(0.12, 0.24, azimuth) * front;
    // Two abrupt angle changes form a painted lightning wing on each temple.
    float kink = 9.0 * clamp((azimuth - 0.36) / 0.08, 0.0, 1.0)
      - 9.5 * clamp((azimuth - 0.7) / 0.09, 0.0, 1.0);
    float sweep = 23.0 + 11.2 * azimuth + kink;
    float blue = stripe(vLocal.y - sweep, 3.6) * wing;
    float white = stripe(vLocal.y - (sweep + 5.9), 2.7) * wing;
    float lowerBolt = stripe(vLocal.y - (sweep + 12.0), 2.8)
      * smoothstep(0.48, 0.6, azimuth) * front;
    float lowerEdge = stripe(vLocal.y - (sweep + 16.4), 1.35)
      * smoothstep(0.52, 0.64, azimuth) * front;
    float crownFlash = stripe(vLocal.y - (sweep - 10.5), 2.7)
      * smoothstep(0.65, 0.75, azimuth)
      * (1.0 - smoothstep(1.23, 1.38, azimuth)) * front;
    vec3 paint = mix(red, vec3(0.012, 0.13, 0.75), blue);
    paint = mix(paint, vec3(0.97, 0.96, 0.91), white);
    paint = mix(paint, vec3(0.018, 0.15, 0.72), lowerBolt);
    paint = mix(paint, vec3(0.97, 0.96, 0.91), lowerEdge);
    paint = mix(paint, vec3(0.015, 0.13, 0.69), crownFlash);
    color = enamel(paint, normal, light, view);
  } else if (vMaterial == 2 || vMaterial == 4 || vMaterial == 8) {
    color = enamel(vMaterial == 2 ? vec3(0.92, 0.025, 0.027) : red,
      normal, light, view);
    if (vMaterial == 2) {
      float spine = 1.0 - smoothstep(0.3, 1.6, abs(vLocal.x - 60.0));
      color += vec3(1.0, 0.19, 0.12) * spine * 0.11;
    }
  } else if (vMaterial == 1 || vMaterial == 3 || vMaterial == 6) {
    // Visor seal and ear padding are separate dark, softly reflective rubber.
    vec3 rubber = vMaterial == 3
      ? vec3(0.012, 0.015, 0.019)
      : vec3(0.018, 0.022, 0.028);
    float diffuse = max(dot(normal, light), 0.0);
    float glint = pow(max(dot(normal, normalize(light + view)), 0.0), 48.0);
    color = rubber * (0.52 + 0.65 * diffuse)
      + vec3(0.11, 0.14, 0.18) * glint * (vMaterial == 3 ? 0.22 : 0.5);
  } else if (vMaterial == 7 || vMaterial == 9) {
    float diffuse = max(dot(normal, light), 0.0);
    float glint = pow(max(dot(normal, normalize(light + view)), 0.0), 45.0);
    color = vec3(0.28, 0.31, 0.35) * (0.4 + 0.75 * diffuse)
      + vec3(0.91, 0.93, 0.94) * glint * 0.7;
  } else {
    // Convex smoke shield: clear enough over the single eye, dense at its rim.
    // The visor's shallow optical curvature needs an explicit edge density;
    // angle-only Fresnel would disappear at this small rendered size.
    float sideEdge = smoothstep(0.72, 1.02, abs(vLocal.x - 60.0) / 45.0);
    float edge = clamp(pow(1.0 - facing, 0.7) * 1.9
      + sideEdge * 0.65, 0.0, 1.0);
    vec2 eyeDistance = (vLocal.xy - uEye.xy) / vec2(22.0, 19.0);
    float eyeWindow = exp(-dot(eyeDistance, eyeDistance) * 1.7);
    float upperSmoke = 1.0 - smoothstep(43.0, 69.0, vLocal.y);
    float lowerClearing = smoothstep(50.0, 78.0, vLocal.y);
    alpha = clamp(0.64 + edge * 0.21 + upperSmoke * 0.08
      - lowerClearing * 0.11 - eyeWindow * 0.42, 0.21, 0.88);

    // Broad studio-like sweeps read as curved glass, without veiling the pupil.
    float upperSweep = exp(-pow((vLocal.y - 49.0
      - 0.08 * abs(vLocal.x - 60.0)) / 9.0, 2.0));
    float leftSweep = exp(-pow((vLocal.x - 29.0
      - 0.25 * (vLocal.y - 53.0)) / 12.0, 2.0));
    float rightSweep = exp(-pow((vLocal.x - 91.0
      + 0.18 * (vLocal.y - 52.0)) / 12.0, 2.0));
    float glint = pow(max(dot(normal, normalize(light + view)), 0.0), 64.0);
    float upperHalf = 1.0 - smoothstep(55.0, 74.0, vLocal.y);
    float reflection = (upperSweep * 0.48
      + leftSweep * 0.2 * upperHalf
      + rightSweep * 0.28 * upperHalf
      + glint * 0.2) * (1.0 - eyeWindow * 0.9);
    color = vec3(0.018, 0.036, 0.062);
    color += vec3(0.07, 0.12, 0.18) * edge * 0.7;
    // Reflected light sits on the glass; it must not vanish when transmission
    // becomes clear over the eye, as a premultiplied tint alone would.
    surfaceReflection = vec3(0.72, 0.82, 0.92) * reflection;
  }
  outColor = vec4(color * alpha + surfaceReflection, alpha);
}
`,al=`${e}
in vec3 aPosition;
in vec3 aNormal;
out vec3 vLocal;
out vec3 vNormal;
void main(){
  vLocal=aPosition;
  vNormal=poseNormal(aPosition,aNormal);
  gl_Position=projectCoat(poseCoat(aPosition));
}
`,t=`
in vec3 vLocal;
in vec3 vNormal;
out vec4 outColor;
`,sl=`${e}${t}
void main(){
  vec2 p=vLocal.xy;
  vec3 n=normalize(vNormal),light=normalize(uLight);
  float aa=max(fwidth(p.x),fwidth(p.y))*0.7;
  float lit=max(dot(n,light),0.0);
  vec3 color=mix(uDeep,uBody,0.48)*(0.65+0.5*lit);
  float front=smoothstep(0.0,2.0,vLocal.z);
  vec2 ep=p-uEye.xy;
  float er=uEye.z*1.35;
  color*=mix(0.7,1.0,smoothstep(er*0.9,er*1.35,length(ep))*front+(1.0-front));
  float phase=fract(uTime/5.4);
  float blink=smoothstep(0.955,0.972,phase)-smoothstep(0.972,0.99,phase);
  ep.y/=max(1.0-blink,0.035);
  float lens=(1.0-smoothstep(er-aa,er+aa,length(ep)))*front;
  vec3 eyeNormal=rotateCoat(vec3(ep/er,sqrt(max(0.0,1.0-dot(ep,ep)/(er*er)))));
  vec3 eyeColor=mix(vec3(0.78,0.83,0.92),vec3(1.0),0.5+max(dot(eyeNormal,light),0.0)*0.5);
  vec2 pupil=ep-uGaze/max(1.0,length(uGaze))*er*0.42;
  float iris=1.0-smoothstep(er*0.43-aa,er*0.43+aa,length(pupil));
  eyeColor=mix(eyeColor,vec3(0.075,0.06,0.13),iris);
  float glint=1.0-smoothstep(er*0.1,er*0.16,length(pupil+vec2(er*0.14,er*0.17)));
  eyeColor=mix(eyeColor,vec3(1.0),glint*iris);
  // Directional contact shade from the irregular fur fringe, strongest above.
  float angle=atan(ep.y,ep.x);
  float edge=length(ep)/er+sin(angle*19.0)*0.025+sin(angle*37.0)*0.015;
  float contact=smoothstep(0.72,1.02,edge)*(0.25+0.3*clamp(-ep.y/er,0.0,1.0));
  eyeColor*=1.0-contact;
  color=mix(color,eyeColor,lens);
  vec4 extras=extrasOver(p,uDeep*0.55,uBody,aa)*front*(1.0-lens);
  color=color*(1.0-extras.a)+extras.rgb;
  vec4 goggles=gogglesOver(p,aa,front);
  outColor=vec4(goggles.rgb+color*(1.0-goggles.a),1.0);
}
`,cl=`${e}${t}
/** Luminance, for turning a reflection into coverage. */
float lum(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }

/**
 * Coverage of a soft rectangular window seen in direction \`r\`, sitting in
 * the key direction \`w\`. \`soft\` is the blur of the lobe reflecting it.
 */
float windowLobe(vec3 r, vec3 w, float soft, bool panes) {
  float facing = dot(r, w);
  if (facing <= 0.0) { return 0.0; }
  // Tangent frame around the window direction.
  vec3 ax = normalize(cross(w, vec3(0.0, 0.0, 1.0)));
  vec3 ay = cross(w, ax);
  vec2 q = vec2(dot(r, ax), dot(r, ay)) / facing;
  vec2 half_ = vec2(0.26, 0.42);
  vec2 cov = smoothstep(half_ + soft, half_ - soft, abs(q));
  float win = cov.x * cov.y;
  if (panes) {
    // Mullions: two columns, three rows. The grid is what makes a bright
    // patch read as a window and the surface as glass.
    float bar = 0.018;
    float mx = 1.0 - smoothstep(bar, bar + soft, abs(q.x));
    float my = 1.0 - smoothstep(bar, bar + soft, abs(abs(q.y) - 0.14));
    win *= 1.0 - 0.85 * max(mx, my);
  }
  return win;
}

void main(){
  vec2 p=vLocal.xy;
  vec3 n=normalize(vNormal);
  float front=smoothstep(0.0,2.0,vLocal.z);
  float aaPx=max(fwidth(p.x),fwidth(p.y))*0.75;
  vec4 extras=extrasOver(p,uDeep*0.55,uBody,aaPx)*front;
  vec3 light = normalize(uLight);
  vec3 view = vec3(0.0, 0.0, 1.0);
  // 1 at the thick centre, 0 at the rim.
  float ndv = clamp(n.z, 0.0, 1.0);

  // Wavelength-dependent absorption keeps thick gel saturated and its rim clear.
  vec3 skin=mix(uBody,vec3(1.0),0.18);
  vec3 sigma=-log(max(uBody,0.025)/max(skin,0.026));
  float side=clamp(-dot(n.xy,light.xy),-1.0,1.0);
  float chord=ndv*(1.3+0.4*side);
  vec3 gel=skin*exp(-sigma*chord*1.6);
  float wrap=clamp((dot(n,light)+0.6)/1.6,0.0,1.0);
  vec3 col=mix(uDeep*0.5,gel,0.42+wrap*0.58)*(0.75+wrap*0.35);
  // A soft transmitted lobe brightens the side opposite the key light.
  float transmitted=pow(max(dot(n,normalize(vec3(-light.xy,0.45))),0.0),5.0);
  col+=mix(uBody,uTip,0.4)*transmitted*(0.32+0.55*(1.0-ndv));
  vec3 refracted=refract(-view,n,1.0/1.36);
  float focus=pow(max(dot(normalize(vec3(-refracted.xy,ndv)),light),0.0),12.0);
  col+=uBody*focus*0.28;

  // Soft, restrained studio reflections follow the deformed surface normal.
  float f0=0.023;
  float fres=f0+(1.0-f0)*pow(1.0-ndv,5.0);
  vec3 r=reflect(-view,n);
  float windowHdr=5.0;
  vec3 room=mix(vec3(0.075,0.07,0.1),vec3(0.65,0.68,0.73),smoothstep(-0.8,0.8,-r.y));
  float key=windowLobe(r,light,0.11,false);
  float fill=windowLobe(r,normalize(vec3(0.85,0.12,0.35)),0.14,false);
  vec3 coat=vec3(1.0)*key*(0.12+fres*0.24);
  vec3 reflection=room*fres*0.24+coat+vec3(0.65,0.84,1.0)*fill*(0.05+fres*0.12);
  reflection+=uTip*pow(1.0-ndv,7.0)*0.06;
  reflection=1.0-exp(-reflection*1.8);
  col=col*(1.0-fres*0.45)+reflection;
  // Approximate transmission into the host background; the shared canvas does
  // not sample DOM pixels, so this deliberately avoids claiming scene refraction.
  float clarity=mix(0.55,0.24,smoothstep(0.0,0.85,ndv))*uClarity;
  float alpha=min(1.0,1.0-clarity+lum(reflection)*0.65);
  vec4 acc=vec4(min(col,vec3(1.0))*alpha,alpha);

  // ─── eye, in the gel ───────────────────────────────────────────────────────
  float phase = fract(uTime / 5.4);
  float blink = smoothstep(0.955, 0.972, phase) - smoothstep(0.972, 0.99, phase);
  vec2 ep = p - eyeCentre();
  ep.y /= max(1.0 - blink, 0.06);
  float er = uEye.z * 1.35;
  float aa = er * 0.06;
  // A soft dark socket under the lens, as if it sits a little inside the gel.
  acc.rgb *= mix(1.0, mix(0.7, 1.0, smoothstep(er * 0.95, er * 1.4, length(ep))), front);

  float lens = smoothstep(er + aa, er - aa, length(ep)) * front;
  if (lens > 0.0) {
    // ─── glass eye ─────────────────────────────────────────────────────────
    // The lens is a dome set into the gel and the pupil a dark glass bead on
    // it: each has its own hemisphere normal and is shaded like the body —
    // window reflection, Fresnel rim, a little light leaking through the
    // bead's far side — rather than painted flat.
    vec2 el = ep / er;
    float ez = sqrt(max(0.0, 1.0 - dot(el, el)));
    vec3 en = rotateCoat(vec3(el, ez));
    float ndlE = max(dot(en, light), 0.0);
    // Sclera: milky glass, darker where the dome meets the socket.
    vec3 eyeCol = vec3(0.93, 0.94, 0.97) * (0.62 + 0.38 * ndlE) * mix(0.55, 1.0, smoothstep(0.0, 0.5, ez));

    vec2 pupilAt = uGaze * er * 0.45;
    float pr = er * 0.42;
    vec2 pl = (ep - pupilAt) / pr;
    float pz = sqrt(max(0.0, 1.0 - dot(pl, pl)));
    vec3 pn = vec3(pl, pz);
    float pupil = smoothstep(pr + aa, pr - aa, length(ep - pupilAt));
    if (pupil > 0.0) {
      vec3 bead = mix(vec3(0.05, 0.04, 0.10), vec3(0.16, 0.13, 0.24), pow(1.0 - pz, 2.0));
      // The bead is transparent too: light entering at the top leaves at the
      // bottom edge, warmed by the iris.
      float leak = pow(max(dot(pn, normalize(vec3(-light.xy, 0.2))), 0.0), 4.0) * (1.0 - pz);
      bead += mix(uTip, vec3(1.0), 0.4) * leak * 0.55;
      vec3 pr_ = reflect(-view, pn);
      float pf = 0.03 + 0.97 * pow(1.0 - pz, 5.0);
      // A bead this small would show the window as a speck; a flatter
      // reflection normal spreads it to the broad soft patch a glass eye has.
      vec3 prw = reflect(-view, normalize(vec3(pl * 0.4, pz)));
      vec3 pref = (mix(vec3(0.12), vec3(0.6), smoothstep(-0.7, 0.9, -pr_.y)) * pf * 2.0)
        + vec3(1.0) * windowLobe(prw, light, 0.1, true) * windowHdr * (0.05 + pf * 0.5);
      bead += 1.0 - exp(-pref);
      eyeCol = mix(eyeCol, min(bead, vec3(1.0)), pupil);
    }

    // Wet skin over the whole lens.
    vec3 er_ = reflect(-view, en);
    float ef = 0.022 + 0.978 * pow(1.0 - ez, 5.0);
    vec3 lensRef = vec3(0.7, 0.72, 0.8) * ef * 1.6
      + vec3(1.0) * windowLobe(er_, light, 0.06, true) * windowHdr * (0.02 + ef * 0.3);
    eyeCol += 1.0 - exp(-lensRef);

    acc.rgb = acc.rgb * (1.0 - lens) + min(eyeCol, vec3(1.0)) * lens;
    acc.a = acc.a * (1.0 - lens) + lens;
  }

  // Decals sit in the gel: slightly softened by the coat's own alpha, and the
  // wet skin's reflection lies over them.
  float da = extras.a * 0.92;
  acc.rgb = acc.rgb * (1.0 - da) + (extras.rgb + coat * extras.a * 0.5) * 0.92;
  acc.a = acc.a * (1.0 - da) + da;

  vec4 goggles = gogglesOver(p, aaPx, front);
  outColor = goggles + acc * (1.0 - goggles.a);
}
`,Q=8,ll=256;function ul(e,t,n,r,i){let a=-Math.sin(n[0]),o=Math.cos(n[0])*Math.sin(n[1]),s=Math.cos(n[0])*Math.cos(n[1]),c=1/0,l=-1/0;for(let t=0;t<e.length;t+=Q){let n=e[t]*a+e[t+1]*o+e[t+2]*s;c=Math.min(c,n),l=Math.max(l,n)}i.fill(0);let u=255/Math.max(l-c,.001);for(let t=0;t<r.length;t++){let n=t*Q,l=e[n]*a+e[n+1]*o+e[n+2]*s,d=Math.min(255,Math.max(0,Math.floor((l-c)*u)));r[t]=d,i[d]++}let d=0;for(let e=0;e<ll;e++){let t=i[e];i[e]=d,d+=t}for(let n=0;n<r.length;n++){let a=i[r[n]]++*Q;for(let r=0;r<Q;r++)t[a+r]=e[n*Q+r]}}function dl(e){return{roots:e,sorted:new Float32Array(e.length),buckets:new Uint16Array(e.length/Q),counts:new Uint32Array(ll),yaw:NaN,pitch:NaN}}function eu(e){let t=rc(e),n=781,r=()=>(n=(n*1664525+0x3c6ef35f)%4294967296)/4294967296,i=[],a=Math.min(200,Math.max(10,e.density))**2/4e3,o=t.vertices;for(let e=0;e<o.length;e+=18){let t=[o[e+6]-o[e],o[e+7]-o[e+1],o[e+8]-o[e+2]],n=[o[e+12]-o[e],o[e+13]-o[e+1],o[e+14]-o[e+2]],s=Math.hypot(t[1]*n[2]-t[2]*n[1],t[2]*n[0]-t[0]*n[2],t[0]*n[1]-t[1]*n[0])*.5*a,c=Math.floor(s)+ +(r()<s%1);for(let t=0;t<c;t++){let t=Math.sqrt(r()),n=r(),a=[1-t,t*(1-n),t*n],s=Array.from({length:6},(t,n)=>a.reduce((t,r,i)=>t+r*o[e+i*6+n],0)),c=Math.hypot(s[3],s[4],s[5]);i.push(s[0],s[1],s[2],s[3]/c,s[4]/c,s[5]/c,r(),r())}}return new Float32Array(i)}function tu(e,t){let n=new Map,r=e.getAttribLocation(t,`aRoot`),i=e.getAttribLocation(t,`aNormal`),a=e.getAttribLocation(t,`aRandom`);return{draw(t){let o=`${tc(t)}:${t.density}`,s=n.get(o);if(!s){let r=e.createBuffer();if(!r)throw Error(`figure: strand allocation failed`);let i=eu(t);if(e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,i,e.DYNAMIC_DRAW),s={buffer:r,count:i.length/8,order:dl(i)},n.set(o,s),n.size>24){let t=n.entries().next().value;t&&(e.deleteBuffer(t[1].buffer),n.delete(t[0]))}}e.bindBuffer(e.ARRAY_BUFFER,s.buffer);let c=t.turn??[0,0],l=s.order;(l.yaw!==c[0]||l.pitch!==c[1])&&(ul(l.roots,l.sorted,c,l.buckets,l.counts),e.bufferSubData(e.ARRAY_BUFFER,0,l.sorted),l.yaw=c[0],l.pitch=c[1]);for(let[t,n,o]of[[r,3,0],[i,3,12],[a,2,24]])e.enableVertexAttribArray(t),e.vertexAttribPointer(t,n,e.FLOAT,!1,32,o),e.vertexAttribDivisor(t,1);e.drawArraysInstanced(e.TRIANGLE_STRIP,0,18,s.count)},dispose(){for(let t of n.values())e.deleteBuffer(t.buffer);n.clear()}}}var nu=`${e}
in vec3 aRoot;
in vec3 aNormal;
in vec2 aRandom;
out vec3 vColor;
out float vAcross;
out float vCoverage;
void main(){
  float t=float(gl_VertexID/2)/8.0;
  float side=float(gl_VertexID%2)*2.0-1.0;
  float eyeDistance=length(aRoot.xy-uEye.xy);
  float front=smoothstep(0.0,2.0,aRoot.z);
  float eyeAngle=atan(aRoot.y-uEye.y,aRoot.x-uEye.x);
  float rim=uEye.z*1.35;
  float fringe=sin(eyeAngle*19.0)*0.025+sin(eyeAngle*37.0)*0.015;
  float socket=mix(1.0,smoothstep(rim*(0.88+fringe),rim*(1.08+fringe),eyeDistance),front);
  socket=mix(socket,mix(1.0,smoothstep(rim*1.22,rim*1.4,eyeDistance),front),uGoggles);
  float bandY=aRoot.y-uEye.y+1.7*pow((aRoot.x-uEye.x)/max(uScale,1.0),2.0);
  float strap=(1.0-smoothstep(uEye.z*0.3,uEye.z*0.5,abs(bandY)))*uGoggles*smoothstep(0.5,6.0,-sdBody(aRoot.xy));
  // Compress the pile only on the facing surface; side tufts cover strap ends.
  strap*=smoothstep(0.45,0.8,abs(aNormal.z));
  float underfur=1.0-step(0.36,aRandom.x);
  float len=uFur*mix(0.55+aRandom.x*0.55,0.3+aRandom.x*0.5,underfur)*socket*(1.0-strap*0.75);
  vec3 tangent=normalize(cross(aNormal,abs(aNormal.y)>0.9?vec3(1.0,0.0,0.0):vec3(0.0,1.0,0.0)));
  vec3 flow=aNormal*0.95+tangent*(aRandom.y-0.5)*0.5+vec3(0.04,0.12,0.0);
  float nearEye=front*(1.0-smoothstep(rim, rim*1.5,eyeDistance));
  flow.xy-=normalize(aRoot.xy-uEye.xy+vec2(0.001))*nearEye*0.7;
  float wave=sin(uTime*1.8+aRoot.y*0.09+aRandom.x*TAU);
  vec3 bend=vec3(wave*uWind*0.12,0.07+aRandom.y*0.12,0.0);
  vec3 centre=poseCoat(aRoot+len*(flow*t+bend*t*t));
  vec3 direction=rotateCoat(flow+2.0*bend*t);
  vec2 across=normalize(vec2(-direction.y,direction.x)+vec2(0.00001));
  float radius=uThick*(0.1+aRandom.y*0.09)*mix(1.0,1.8,underfur)*pow(1.0-t,0.8);
  float pixel=VIEW/uResolution.x/coatZoom();
  centre.xy+=across*side*max(radius,pixel*0.7);
  gl_Position=projectCoat(centre);
  vec3 n=normalize(rotateCoat(aNormal/bodyStretch()));
  float lit=max(dot(n,normalize(uLight)),0.0);
  vColor=mix(uDeep,uBody,0.52+t*0.48)*(0.6+lit*0.65);
  vColor+=uTip*pow(1.0-abs(n.z),3.0)*(0.08+t*0.22);
  vColor*=0.82+aRandom.y*0.32;
  vColor+=vec3(0.08)*pow(lit,12.0)*t;
  vAcross=side;
  vCoverage=min(1.0,radius/(pixel*0.7))*socket*(1.0-strap*0.85);
}
`,ru=`#version 300 es
precision highp float;
in vec3 vColor;
in float vAcross;
in float vCoverage;
out vec4 outColor;
void main(){
  float alpha=(1.0-smoothstep(0.35,1.0,abs(vAcross)))*vCoverage;
  if(alpha<0.025)discard;
  outColor=vec4(vColor*alpha,alpha);
}
`;function iu(e,t){let n=new Map,r=e.getAttribLocation(t,`aPosition`),i=e.getAttribLocation(t,`aNormal`);return{draw(t){let a=tc(t),o=n.get(a);if(!o){let r=e.createBuffer();if(!r)throw Error(`figure: body allocation failed`);let i=rc(t);if(e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,i.vertices,e.STATIC_DRAW),o={buffer:r,count:i.vertices.length/6},n.set(a,o),n.size>24){let t=n.entries().next().value;t&&(e.deleteBuffer(t[1].buffer),n.delete(t[0]))}}e.bindBuffer(e.ARRAY_BUFFER,o.buffer);for(let[t,n]of[[r,0],[i,12]])e.enableVertexAttribArray(t),e.vertexAttribPointer(t,3,e.FLOAT,!1,24,n);e.drawArrays(e.TRIANGLES,0,o.count)},dispose(){for(let t of n.values())e.deleteBuffer(t.buffer);n.clear()}}}function au(e,t){let n=X(e,t===`fur`?sl:cl,{vertex:t===`fur`?al:al.replace(`#version 300 es`,`#version 300 es
#define JELLY_COAT`),geometry:iu});if(!n)return null;let r=[n];if(t===`fur`){let t=X(e,ru,{vertex:nu,geometry:tu,clear:!1,doubleSided:!0,depthWrite:!1});if(!t)return n.dispose(),null;r.push(t)}let i=X(e,ss,{vertex:os,geometry:as,clear:!1});if(!i){for(let e of r)e.dispose();return null}r.push(i);let a=X(e,cc,{vertex:t===`jelly`?sc.replace(`#version 300 es`,`#version 300 es
#define JELLY_COAT`):sc,geometry:oc,clear:!1});if(!a){for(let e of r)e.dispose();return null}r.push(a);let o=X(e,il,{vertex:rl,geometry:nl,clear:!1,doubleSided:!0});if(!o){for(let e of r)e.dispose();return null}return r.push(o),{render(e){for(let t of r)t.render(e)},viewport(e){for(let t of r)t.viewport(e)},dispose(){for(let e of r)e.dispose()}}}var $=new Map,ou=new Set;function su(e){if(ou.has(e)||typeof document>`u`)return null;let t=document.createElement(`canvas`);t.width=1,t.height=1;let n=au(t,e);return n?(t.addEventListener(`webglcontextlost`,t=>{t.preventDefault(),$.delete(e)}),{canvas:t,refs:0,renderer:n,size:0}):(ou.add(e),null)}function cu(e=`fur`){let t=$.get(e);if(!t){let n=su(e);if(!n)return null;$.set(e,n),t=n}let n=t;n.refs+=1;let r=!1;return{drawInto(t,i,a){if(r||$.get(e)!==n)return;let o=i;o>n.size&&(n.size=o,n.canvas.width=o,n.canvas.height=o),n.renderer.viewport(o),n.renderer.render(a),t.clearRect(0,0,t.canvas.width,t.canvas.height),t.drawImage(n.canvas,0,n.canvas.height-o,o,o,0,0,t.canvas.width,t.canvas.height)},release(){r||(r=!0,--n.refs,n.refs<=0&&$.get(e)===n&&(n.renderer.dispose(),$.delete(e)))}}}var lu=Math.PI/18;function uu(e,t){let n=lu/Math.max(1,Math.hypot(e,t));return[e*n,t===0?0:-t*n]}function du(e,t,n){if(n<=0)return;let r=Math.sqrt(95.56),i=Math.exp(-3.8*n),a=Math.cos(r*n),o=Math.sin(r*n);for(let[n,s,c]of[[`x`,`vx`,t[0]],[`y`,`vy`,t[1]]]){let t=e[n]-c,l=e[s];e[n]=c+i*(t*a+(l+3.8*t)/r*o),e[s]=i*(l*a-(3.8*l+110*t)/r*o)}}function ed(e,t){let n={x:0,y:0,vx:0,vy:0},r=[60,60],i=null,a=[0,0],o=!1,s=n=>{if(!t()||n.button!==0||i!==null)return;let s=e.getBoundingClientRect(),c=(n.clientX-s.left)/s.width*152+-16,l=(n.clientY-s.top)/s.height*152+-16;Math.hypot(c-60,l-60)>48||(r[0]=c,r[1]=l,a=[n.clientX,n.clientY],i=n.pointerId,o=!1,e.setPointerCapture(i))},c=r=>{if(r.pointerId!==i)return;if(!t()){l(r);return}let s=e.getBoundingClientRect(),c=(r.clientX-a[0])/s.width*152,u=(r.clientY-a[1])/s.height*152,d=Math.min(1,18/(Math.hypot(c,u)||1));n.x=c*d,n.y=u*d,n.vx=0,n.vy=0,o||=Math.hypot(r.clientX-a[0],r.clientY-a[1])>4},l=t=>{t.pointerId===i&&(i=null,e.hasPointerCapture(t.pointerId)&&e.releasePointerCapture(t.pointerId))},u=e=>{o&&=(e.preventDefault(),e.stopPropagation(),!1)};return e.addEventListener(`pointerdown`,s),e.addEventListener(`pointermove`,c),e.addEventListener(`pointerup`,l),e.addEventListener(`pointercancel`,l),e.addEventListener(`lostpointercapture`,l),e.addEventListener(`click`,u,!0),{step(e){return i===null&&du(n,[0,0],e),[r[0],r[1],n.x,n.y]},dispose(){i!==null&&e.hasPointerCapture(i)&&e.releasePointerCapture(i),e.removeEventListener(`pointerdown`,s),e.removeEventListener(`pointermove`,c),e.removeEventListener(`pointerup`,l),e.removeEventListener(`pointercancel`,l),e.removeEventListener(`lostpointercapture`,l),e.removeEventListener(`click`,u,!0)}}}var td={x:0,y:0},nd=new Set,rd=!1;function id(e){td.x=e.clientX,td.y=e.clientY;for(let e of nd)e()}function ad(){return td}function od(e){return!rd&&typeof window<`u`&&(rd=!0,td.x=window.innerWidth*.62,td.y=window.innerHeight*.28,window.addEventListener(`pointermove`,id,{passive:!0})),nd.add(e),()=>{nd.delete(e)}}var sd={high:{density:68,dprCap:2,thick:1},low:{density:40,dprCap:1,thick:1.15},medium:{density:55,dprCap:1.5,thick:1.05}},cd=1.7,ld=0,ud=2.399963,dd=[-.42,-.72,.75],ef=30,tf=.5,nf=e=>(e- -16)/152*100;function rf({className:e,motion:t=`auto`,animationSpeed:n=1,turn:r,coat:i=`fur`,goggles:a=!1,gooseHelmet:o=!1,interactive:s=!0,look:c=null,kind:l=`round`,overrides:u,quality:d=`high`,size:f=260}){let p=L(null),m=L(null),h=L(0);h.current===0&&(ld+=1,h.current=ld*ud);let g=L(null),[_,v]=at(!0),y=o&&uc(l)?l:void 0,b=R(()=>{let e=V[l];return y?{...e,eye:{...e.eye,y:y===`round`?65:64},extras:[...V.round.extras??[],{type:`smile`,x:53,y:y===`round`?91:88,len:14,amp:2.5,width:1.7}]}:e},[y,l]),x=R(()=>or(b),[b]),S=R(()=>lr(b),[b]),C=R(()=>ir(b),[b]),w=L({animationSpeed:n,motion:t,turn:r,goggles:a,helmetKind:y,blobs:x,extras:S,form:b,interactive:s,kind:l,look:c,overrides:u,quality:d,scale:C,size:f});return w.current={animationSpeed:n,motion:t,turn:r,goggles:a,helmetKind:y,blobs:x,extras:S,form:b,interactive:s,kind:l,look:c,overrides:u,quality:d,scale:C,size:f},st(()=>{p.current?.()},[l,u,d,f,s,c,a,y,t,n,r]),st(()=>{let e=m.current,t=g.current;if(!(e&&t))return;let n=e.getContext(`2d`),r=n?cu(i):null;if(!(n&&r)){v(!1);return}let a=h.current,o=window.matchMedia(`(prefers-reduced-motion: reduce)`),s={x:0,y:0},c={x:0,y:0},l={vx:0,vy:0,x:0,y:0},u=0,d=!0,f=0,_=0,y=i===`jelly`?ed(t,()=>w.current.interactive&&w.current.motion!==`pause`&&(w.current.motion===`play`||!o.matches)):null,b=p=>{u=0;let m=w.current,h=sd[m.quality],g=m.motion===`pause`||m.motion===`auto`&&o.matches,v=g?0:Math.min((p-(_||p))/1e3,.1);f+=v*Math.max(.1,Math.min(2,m.animationSpeed)),_=p;let x=Math.min(window.devicePixelRatio||1,h.dprCap),S=Math.max(1,Math.round(m.size*x));e.width!==S&&(e.width=S,e.height=S);let C=120*S/(cd*152),T=m.overrides?.fur??m.form.fur;if((m.interactive||m.look)&&!g){let e,n,r,i;if(m.look)e=m.look.x,n=m.look.y,r=Math.hypot(e,n)||1,i=Math.min(1,r);else{let a=t.getBoundingClientRect(),o=ad();e=o.x-(a.left+a.width*.5),n=o.y-(a.top+a.height*.48),r=Math.hypot(e,n)||1,i=.35+Math.min(1,r/(a.width*2.4||1))*.65}s.x+=(e/r*5.5*i-s.x)*.16,s.y+=(n/r*3.5*i-s.y)*.16,c.x+=(e/r*i-c.x)*.24,c.y+=(n/r*.9*i-c.y)*.24}du(l,[s.x,s.y],v*Math.max(.1,Math.min(2,m.animationSpeed)));let E=rs(t,m.helmetKind?`round`:m.kind);r.drawInto(n,S,{blobs:m.blobs,clarity:m.overrides?.clarity??cs.clarity,softness:m.overrides?.softness??cs.softness,pull:y?.step(v*Math.max(.1,Math.min(2,m.animationSpeed))),body:E.body,deep:E.deep,density:Math.min(m.overrides?.density??h.density,C),extraMeta:m.extras.meta,extras:m.extras.geometry,eye:[m.form.eye.x,m.form.eye.y,m.form.eye.r],gaze:[c.x,c.y],goggles:m.goggles&&!m.helmetKind,gooseHelmet:!!m.helmetKind,helmetKind:m.helmetKind,turn:m.turn?uu(m.turn.yaw/lu,m.turn.pitch/lu):uu(c.x,c.y),fur:T,inflate:m.overrides?.inflate??(i===`jelly`?cs.inflate:ef),lean:[s.x,s.y],light:dd,period:m.form.period,scale:m.scale,falloff:m.form.falloff,thick:m.overrides?.thick??h.thick,time:f+a,tip:E.tip,wind:m.overrides?.wind??tf,wobble:[l.x-s.x,l.y-s.y]}),d&&!g&&(u=requestAnimationFrame(b))},x=()=>{u||=(_=0,requestAnimationFrame(b))},S=new IntersectionObserver(([e])=>{(d=e?.isIntersecting??!0)?x():u&&=(cancelAnimationFrame(u),0)},{rootMargin:`120px`});S.observe(t),p.current=x;let C=od(x);return o.addEventListener(`change`,x),x(),()=>{p.current=null,S.disconnect(),y?.dispose(),C(),o.removeEventListener(`change`,x),u&&cancelAnimationFrame(u),r.release()}},[i]),_?H(`div`,{"aria-hidden":`true`,className:e,ref:g,style:{height:f,position:`relative`,width:f},children:[H(`div`,{style:{background:`radial-gradient(closest-side, rgb(0 0 0 / 0.2), transparent)`,filter:`blur(4px)`,height:`${b.shadowRx*50/152}%`,left:`50%`,position:`absolute`,top:`${nf(110)}%`,transform:`translate(-50%, -50%)`,width:`${b.shadowRx*2.5*100/152}%`}}),H(`canvas`,{ref:m,style:{display:`block`,height:f,width:f,touchAction:i===`jelly`&&s&&t!==`pause`?`none`:void 0,cursor:i===`jelly`&&s?`grab`:void 0}})]}):H(co,{className:e,goggles:a&&!y,kind:l,size:f})}if(!matchMedia(`(prefers-reduced-motion: reduce)`).matches&&document.createElement(`canvas`).getContext(`webgl2`)!==null)for(let e of document.querySelectorAll(`[data-figure]`)){let t=e.querySelector(`img`),n=document.createElement(`span`);e.append(n);let r=e.dataset.figure;new ResizeObserver(()=>N(H(rf,{kind:r,quality:`medium`,size:e.clientWidth}),n)).observe(e),setTimeout(()=>t?.remove(),250)}})();