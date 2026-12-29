(function dartProgram(){function copyProperties(a,b){var s=Object.keys(a)
for(var r=0;r<s.length;r++){var q=s[r]
b[q]=a[q]}}function mixinPropertiesHard(a,b){var s=Object.keys(a)
for(var r=0;r<s.length;r++){var q=s[r]
if(!b.hasOwnProperty(q)){b[q]=a[q]}}}function mixinPropertiesEasy(a,b){Object.assign(b,a)}var z=function(){var s=function(){}
s.prototype={p:{}}
var r=new s()
if(!(Object.getPrototypeOf(r)&&Object.getPrototypeOf(r).p===s.prototype.p))return false
try{if(typeof navigator!="undefined"&&typeof navigator.userAgent=="string"&&navigator.userAgent.indexOf("Chrome/")>=0)return true
if(typeof version=="function"&&version.length==0){var q=version()
if(/^\d+\.\d+\.\d+\.\d+$/.test(q))return true}}catch(p){}return false}()
function inherit(a,b){a.prototype.constructor=a
a.prototype["$i"+a.name]=a
if(b!=null){if(z){Object.setPrototypeOf(a.prototype,b.prototype)
return}var s=Object.create(b.prototype)
copyProperties(a.prototype,s)
a.prototype=s}}function inheritMany(a,b){for(var s=0;s<b.length;s++){inherit(b[s],a)}}function mixinEasy(a,b){mixinPropertiesEasy(b.prototype,a.prototype)
a.prototype.constructor=a}function mixinHard(a,b){mixinPropertiesHard(b.prototype,a.prototype)
a.prototype.constructor=a}function lazy(a,b,c,d){var s=a
a[b]=s
a[c]=function(){if(a[b]===s){a[b]=d()}a[c]=function(){return this[b]}
return a[b]}}function lazyFinal(a,b,c,d){var s=a
a[b]=s
a[c]=function(){if(a[b]===s){var r=d()
if(a[b]!==s){A.rX(b)}a[b]=r}var q=a[b]
a[c]=function(){return q}
return q}}function makeConstList(a,b){if(b!=null)A.b(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var s=0;s<a.length;++s){convertToFastObject(a[s])}}var y=0
function instanceTearOffGetter(a,b){var s=null
return a?function(c){if(s===null)s=A.kV(b)
return new s(c,this)}:function(){if(s===null)s=A.kV(b)
return new s(this,null)}}function staticTearOffGetter(a){var s=null
return function(){if(s===null)s=A.kV(a).prototype
return s}}var x=0
function tearOffParameters(a,b,c,d,e,f,g,h,i,j){if(typeof h=="number"){h+=x}return{co:a,iS:b,iI:c,rC:d,dV:e,cs:f,fs:g,fT:h,aI:i||0,nDA:j}}function installStaticTearOff(a,b,c,d,e,f,g,h){var s=tearOffParameters(a,true,false,c,d,e,f,g,h,false)
var r=staticTearOffGetter(s)
a[b]=r}function installInstanceTearOff(a,b,c,d,e,f,g,h,i,j){c=!!c
var s=tearOffParameters(a,false,c,d,e,f,g,h,i,!!j)
var r=instanceTearOffGetter(c,s)
a[b]=r}function setOrUpdateInterceptorsByTag(a){var s=v.interceptorsByTag
if(!s){v.interceptorsByTag=a
return}copyProperties(a,s)}function setOrUpdateLeafTags(a){var s=v.leafTags
if(!s){v.leafTags=a
return}copyProperties(a,s)}function updateTypes(a){var s=v.types
var r=s.length
s.push.apply(s,a)
return r}function updateHolder(a,b){copyProperties(b,a)
return a}var hunkHelpers=function(){var s=function(a,b,c,d,e){return function(f,g,h,i){return installInstanceTearOff(f,g,a,b,c,d,[h],i,e,false)}},r=function(a,b,c,d){return function(e,f,g,h){return installStaticTearOff(e,f,a,b,c,[g],h,d)}}
return{inherit:inherit,inheritMany:inheritMany,mixin:mixinEasy,mixinHard:mixinHard,installStaticTearOff:installStaticTearOff,installInstanceTearOff:installInstanceTearOff,_instance_0u:s(0,0,null,["$0"],0),_instance_1u:s(0,1,null,["$1"],0),_instance_2u:s(0,2,null,["$2"],0),_instance_0i:s(1,0,null,["$0"],0),_instance_1i:s(1,1,null,["$1"],0),_instance_2i:s(1,2,null,["$2"],0),_static_0:r(0,null,["$0"],0),_static_1:r(1,null,["$1"],0),_static_2:r(2,null,["$2"],0),makeConstList:makeConstList,lazy:lazy,lazyFinal:lazyFinal,updateHolder:updateHolder,convertToFastObject:convertToFastObject,updateTypes:updateTypes,setOrUpdateInterceptorsByTag:setOrUpdateInterceptorsByTag,setOrUpdateLeafTags:setOrUpdateLeafTags}}()
function initializeDeferredHunk(a){x=v.types.length
a(hunkHelpers,v,w,$)}var J={
l2(a,b,c,d){return{i:a,p:b,e:c,x:d}},
js(a){var s,r,q,p,o,n="_$dart_js",m=a[v.dispatchPropertyName]
if(m==null)if($.l0==null){A.rr()
m=a[v.dispatchPropertyName]}if(m!=null){s=m.p
if(!1===s)return m.i
if(!0===s)return a
r=Object.getPrototypeOf(a)
if(s===r)return m.i
if(m.e===r)throw A.c(A.m8("Return interceptor for "+A.u(s(a,m))))}q=a.constructor
if(q==null)p=null
else{o=$.il
if(o==null)o=$.il=A.jr(n)
p=q[o]}if(p!=null)return p
p=A.rx(a)
if(p!=null)return p
if(typeof a=="function")return B.br
s=Object.getPrototypeOf(a)
if(s==null)return B.ah
if(s===Object.prototype)return B.ah
if(typeof q=="function"){o=$.il
if(o==null)o=$.il=A.jr(n)
Object.defineProperty(q,o,{value:B.U,enumerable:false,writable:true,configurable:true})
return B.U}return B.U},
kr(a,b){if(a<0||a>4294967295)throw A.c(A.J(a,0,4294967295,"length",null))
return J.os(new Array(a),b)},
fS(a,b){if(a<0)throw A.c(A.b6("Length must be a non-negative integer: "+a,null))
return A.b(new Array(a),b.h("n<0>"))},
cQ(a,b){if(a<0)throw A.c(A.b6("Length must be a non-negative integer: "+a,null))
return A.b(new Array(a),b.h("n<0>"))},
os(a,b){var s=A.b(a,b.h("n<0>"))
s.$flags=1
return s},
ot(a,b){return J.lk(a,b)},
lD(a){if(a<256)switch(a){case 9:case 10:case 11:case 12:case 13:case 32:case 133:case 160:return!0
default:return!1}switch(a){case 5760:case 8192:case 8193:case 8194:case 8195:case 8196:case 8197:case 8198:case 8199:case 8200:case 8201:case 8202:case 8232:case 8233:case 8239:case 8287:case 12288:case 65279:return!0
default:return!1}},
ou(a,b){var s,r
for(s=a.length;b<s;){r=a.charCodeAt(b)
if(r!==32&&r!==13&&!J.lD(r))break;++b}return b},
lE(a,b){var s,r
for(;b>0;b=s){s=b-1
r=a.charCodeAt(s)
if(r!==32&&r!==13&&!J.lD(r))break}return b},
bU(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.cR.prototype
return J.e9.prototype}if(typeof a=="string")return J.b9.prototype
if(a==null)return J.cS.prototype
if(typeof a=="boolean")return J.e8.prototype
if(Array.isArray(a))return J.n.prototype
if(typeof a!="object"){if(typeof a=="function")return J.aR.prototype
if(typeof a=="symbol")return J.c3.prototype
if(typeof a=="bigint")return J.c2.prototype
return a}if(a instanceof A.k)return a
return J.js(a)},
L(a){if(typeof a=="string")return J.b9.prototype
if(a==null)return a
if(Array.isArray(a))return J.n.prototype
if(typeof a!="object"){if(typeof a=="function")return J.aR.prototype
if(typeof a=="symbol")return J.c3.prototype
if(typeof a=="bigint")return J.c2.prototype
return a}if(a instanceof A.k)return a
return J.js(a)},
aL(a){if(a==null)return a
if(Array.isArray(a))return J.n.prototype
if(typeof a!="object"){if(typeof a=="function")return J.aR.prototype
if(typeof a=="symbol")return J.c3.prototype
if(typeof a=="bigint")return J.c2.prototype
return a}if(a instanceof A.k)return a
return J.js(a)},
rl(a){if(typeof a=="number")return J.bu.prototype
if(a==null)return a
if(!(a instanceof A.k))return J.bg.prototype
return a},
rm(a){if(typeof a=="number")return J.bu.prototype
if(typeof a=="string")return J.b9.prototype
if(a==null)return a
if(!(a instanceof A.k))return J.bg.prototype
return a},
rn(a){if(typeof a=="string")return J.b9.prototype
if(a==null)return a
if(!(a instanceof A.k))return J.bg.prototype
return a},
f5(a){if(a==null)return a
if(typeof a!="object"){if(typeof a=="function")return J.aR.prototype
if(typeof a=="symbol")return J.c3.prototype
if(typeof a=="bigint")return J.c2.prototype
return a}if(a instanceof A.k)return a
return J.js(a)},
Y(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.bU(a).F(a,b)},
nP(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.n7(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.L(a).k(a,b)},
nQ(a,b,c){if(typeof b==="number")if((Array.isArray(a)||A.n7(a,a[v.dispatchPropertyName]))&&!(a.$flags&2)&&b>>>0===b&&b<a.length)return a[b]=c
return J.aL(a).t(a,b,c)},
lj(a,b){return J.rn(a).bQ(a,b)},
nR(a,b,c){return J.f5(a).d_(a,b,c)},
z(a,b,c){return J.f5(a).d0(a,b,c)},
fa(a,b,c){return J.f5(a).d1(a,b,c)},
nS(a,b,c){return J.f5(a).d2(a,b,c)},
ah(a,b){return J.aL(a).bo(a,b)},
lk(a,b){return J.rm(a).T(a,b)},
fb(a,b){return J.aL(a).P(a,b)},
nT(a){return J.f5(a).gu(a)},
nU(a){return J.aL(a).gJ(a)},
E(a){return J.bU(a).gA(a)},
ll(a){return J.L(a).gI(a)},
nV(a){return J.L(a).gai(a)},
a2(a){return J.aL(a).gq(a)},
aN(a){return J.L(a).gm(a)},
nW(a){return J.bU(a).gK(a)},
nX(a,b){return J.aL(a).N(a,b)},
nY(a){return J.rl(a).E(a)},
nZ(a,b,c,d,e){return J.aL(a).W(a,b,c,d,e)},
kh(a,b){return J.aL(a).a2(a,b)},
o_(a,b){return J.aL(a).ab(a,b)},
b5(a){return J.bU(a).l(a)},
e6:function e6(){},
e8:function e8(){},
cS:function cS(){},
cU:function cU(){},
ba:function ba(){},
ek:function ek(){},
bg:function bg(){},
aR:function aR(){},
c2:function c2(){},
c3:function c3(){},
n:function n(a){this.$ti=a},
e7:function e7(){},
fT:function fT(a){this.$ti=a},
bX:function bX(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bu:function bu(){},
cR:function cR(){},
e9:function e9(){},
b9:function b9(){}},A={kt:function kt(){},
dV(a,b,c){if(t.O.b(a))return new A.dn(a,b.h("@<0>").Z(c).h("dn<1,2>"))
return new A.bo(a,b.h("@<0>").Z(c).h("bo<1,2>"))},
lG(a){return new A.cX("Field '"+a+"' has been assigned during initialization.")},
ov(a){return new A.cX("Field '"+a+"' has not been initialized.")},
jt(a){var s,r=a^48
if(r<=9)return r
s=a|32
if(97<=s&&s<=102)return s-87
return-1},
O(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
de(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
am(a,b,c){return a},
l1(a){var s,r
for(s=$.bT.length,r=0;r<s;++r)if(a===$.bT[r])return!0
return!1},
a4(a,b,c,d){A.W(b,"start")
if(c!=null){A.W(c,"end")
if(b>c)A.an(A.J(b,0,c,"start",null))}return new A.bK(a,b,c,d.h("bK<0>"))},
kw(a,b,c,d){if(t.O.b(a))return new A.cI(a,b,c.h("@<0>").Z(d).h("cI<1,2>"))
return new A.bv(a,b,c.h("@<0>").Z(d).h("bv<1,2>"))},
m5(a,b,c){var s="takeCount"
A.dQ(b,s)
A.W(b,s)
if(t.O.b(a))return new A.cJ(a,b,c.h("cJ<0>"))
return new A.bL(a,b,c.h("bL<0>"))},
m_(a,b,c){var s="count"
if(t.O.b(a)){A.dQ(b,s)
A.W(b,s)
return new A.c_(a,b,c.h("c_<0>"))}A.dQ(b,s)
A.W(b,s)
return new A.aW(a,b,c.h("aW<0>"))},
cP(){return new A.bf("No element")},
lC(){return new A.bf("Too few elements")},
m0(a,b,c,d){var s,r,q,p,o
for(s=b+1,r=J.L(a);s<=c;++s){q=r.k(a,s)
p=s
for(;;){if(!(p>b&&d.$2(r.k(a,p-1),q)>0))break
o=p-1
r.t(a,p,r.k(a,o))
p=o}r.t(a,p,q)}},
bi:function bi(){},
dW:function dW(a,b){this.a=a
this.$ti=b},
bo:function bo(a,b){this.a=a
this.$ti=b},
dn:function dn(a,b){this.a=a
this.$ti=b},
dk:function dk(){},
aO:function aO(a,b){this.a=a
this.$ti=b},
cX:function cX(a){this.a=a},
dX:function dX(a){this.a=a},
jM:function jM(){},
hu:function hu(){},
j:function j(){},
x:function x(){},
bK:function bK(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
v:function v(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bv:function bv(a,b,c){this.a=a
this.b=b
this.$ti=c},
cI:function cI(a,b,c){this.a=a
this.b=b
this.$ti=c},
ee:function ee(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
cY:function cY(a,b,c){this.a=a
this.b=b
this.$ti=c},
af:function af(a,b,c){this.a=a
this.b=b
this.$ti=c},
dh:function dh(a,b){this.a=a
this.b=b},
bL:function bL(a,b,c){this.a=a
this.b=b
this.$ti=c},
cJ:function cJ(a,b,c){this.a=a
this.b=b
this.$ti=c},
es:function es(a,b,c){this.a=a
this.b=b
this.$ti=c},
bM:function bM(a,b,c){this.a=a
this.b=b
this.$ti=c},
et:function et(a,b,c){var _=this
_.a=a
_.b=b
_.c=!1
_.$ti=c},
aW:function aW(a,b,c){this.a=a
this.b=b
this.$ti=c},
c_:function c_(a,b,c){this.a=a
this.b=b
this.$ti=c},
ep:function ep(a,b){this.a=a
this.b=b},
cK:function cK(a){this.$ti=a},
e1:function e1(){},
c0:function c0(){},
df:function df(){},
cg:function cg(){},
d8:function d8(a,b){this.a=a
this.$ti=b},
dH:function dH(){},
og(){throw A.c(A.b_("Cannot modify constant Set"))},
nk(a){var s=A.nj(a)
if(s!=null)return s
return"minified:"+a},
n7(a,b){var s
if(b!=null){s=b.x
if(s!=null)return s}return t.aU.b(a)},
u(a){var s
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
s=J.b5(a)
return s},
cb(a){var s,r=$.lT
if(r==null)r=$.lT=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
bC(a,b){var s,r,q,p,o,n=null,m=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
if(m==null)return n
s=m[3]
if(b==null){if(s!=null)return parseInt(a,10)
if(m[2]!=null)return parseInt(a,16)
return n}if(b<2||b>36)throw A.c(A.J(b,2,36,"radix",n))
if(b===10&&s!=null)return parseInt(a,10)
if(b<10||s==null){r=b<=10?47+b:86+b
q=m[1]
for(p=q.length,o=0;o<p;++o)if((q.charCodeAt(o)|32)>r)return n}return parseInt(a,b)},
oQ(a){var s,r
if(!/^\s*[+-]?(?:Infinity|NaN|(?:\.\d+|\d+(?:\.\d*)?)(?:[eE][+-]?\d+)?)\s*$/.test(a))return null
s=parseFloat(a)
if(isNaN(s)){r=B.b.a1(a)
if(r==="NaN"||r==="+NaN"||r==="-NaN")return s
return null}return s},
el(a){var s,r,q,p
if(a instanceof A.k)return A.ag(A.aD(a),null)
s=J.bU(a)
if(s===B.bq||s===B.bs||t.ak.b(a)){r=B.a0(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.ag(A.aD(a),null)},
lX(a){var s,r,q
if(a==null||typeof a=="number"||A.kP(a))return J.b5(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.bp)return a.l(0)
if(a instanceof A.cm)return a.cW(!0)
s=$.nK()
for(r=0;r<1;++r){q=s[r].fn(a)
if(q!=null)return q}return"Instance of '"+A.el(a)+"'"},
oJ(){return Date.now()},
oP(){var s,r
if($.hh!==0)return
$.hh=1000
if(typeof window=="undefined")return
s=window
if(s==null)return
if(!!s.dartUseDateNowForTicks)return
r=s.performance
if(r==null)return
if(typeof r.now!="function")return
$.hh=1e6
$.kz=new A.hg(r)},
oR(a,b,c){var s,r,q,p
if(c<=500&&b===0&&c===a.length)return String.fromCharCode.apply(null,a)
for(s=b,r="";s<c;s=q){q=s+500
p=q<c?q:c
r+=String.fromCharCode.apply(null,a.subarray(s,p))}return r},
o(a){var s
if(0<=a){if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){s=a-65536
return String.fromCharCode((B.a.i(s,10)|55296)>>>0,s&1023|56320)}}throw A.c(A.J(a,0,1114111,null,null))},
oS(a,b,c,d,e,f,g,h,i){var s,r,q,p=b-1
if(0<=a&&a<100){a+=400
p-=4800}s=B.a.C(h,1000)
r=new Date(a,p,c,d,e,f,g+B.a.v(h-s,1000)).valueOf()
q=!0
if(!isNaN(r))if(!(r<-864e13))if(!(r>864e13))q=r===864e13&&s!==0
if(q)return null
return r},
ca(a){if(a.date===void 0)a.date=new Date(a.a)
return a.date},
lW(a){var s=A.ca(a).getFullYear()+0
return s},
lV(a){var s=A.ca(a).getMonth()+1
return s},
lU(a){var s=A.ca(a).getDate()+0
return s},
oL(a){var s=A.ca(a).getHours()+0
return s},
oN(a){var s=A.ca(a).getMinutes()+0
return s},
oO(a){var s=A.ca(a).getSeconds()+0
return s},
oM(a){var s=A.ca(a).getMilliseconds()+0
return s},
oK(a){var s=a.$thrownJsError
if(s==null)return null
return A.a1(s)},
kA(a,b){var s
if(a.$thrownJsError==null){s=new Error()
A.M(a,s)
a.$thrownJsError=s
s.stack=b.l(0)}},
kW(a,b){var s,r="index"
if(!A.mK(b))return new A.ar(!0,b,r,null)
s=J.aN(a)
if(b<0||b>=s)return A.fO(b,s,a,r)
return A.lY(b,r)},
rd(a,b,c){if(a>c)return A.J(a,0,c,"start",null)
if(b!=null)if(b<a||b>c)return A.J(b,a,c,"end",null)
return new A.ar(!0,b,"end",null)},
kU(a){return new A.ar(!0,a,null,null)},
n2(a){return a},
c(a){return A.M(a,new Error())},
M(a,b){var s
if(a==null)a=new A.aY()
b.dartException=a
s=A.rY
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
rY(){return J.b5(this.dartException)},
an(a,b){throw A.M(a,b==null?new Error():b)},
l(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.an(A.q7(a,b,c),s)},
q7(a,b,c){var s,r,q,p,o,n,m,l,k
if(typeof b=="string")s=b
else{r="[]=;add;removeWhere;retainWhere;removeRange;setRange;setInt8;setInt16;setInt32;setUint8;setUint16;setUint32;setFloat32;setFloat64".split(";")
q=r.length
p=b
if(p>q){c=p/q|0
p%=q}s=r[p]}o=typeof c=="string"?c:"modify;remove from;add to".split(";")[c]
n=t.j.b(a)?"list":"ByteData"
m=a.$flags|0
l="a "
if((m&4)!==0)k="constant "
else if((m&2)!==0){k="unmodifiable "
l="an "}else k=(m&1)!==0?"fixed-length ":""
return new A.dg("'"+s+"': Cannot "+o+" "+l+k+n)},
r(a){throw A.c(A.a7(a))},
aZ(a){var s,r,q,p,o,n
a=A.ng(a.replace(String({}),"$receiver$"))
s=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(s==null)s=A.b([],t.s)
r=s.indexOf("\\$arguments\\$")
q=s.indexOf("\\$argumentsExpr\\$")
p=s.indexOf("\\$expr\\$")
o=s.indexOf("\\$method\\$")
n=s.indexOf("\\$receiver\\$")
return new A.hJ(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),r,q,p,o,n)},
hK(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(s){return s.message}}(a)},
m7(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
ku(a,b){var s=b==null,r=s?null:b.method
return new A.ea(a,r,s?null:b.receiver)},
U(a){if(a==null)return new A.h4(a)
if(a instanceof A.cM)return A.bn(a,a.a)
if(typeof a!=="object")return a
if("dartException" in a)return A.bn(a,a.dartException)
return A.qY(a)},
bn(a,b){if(t.C.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
qY(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.a.i(r,16)&8191)===10)switch(q){case 438:return A.bn(a,A.ku(A.u(s)+" (Error "+q+")",null))
case 445:case 5007:A.u(s)
return A.bn(a,new A.d6())}}if(a instanceof TypeError){p=$.nu()
o=$.nv()
n=$.nw()
m=$.nx()
l=$.nA()
k=$.nB()
j=$.nz()
$.ny()
i=$.nD()
h=$.nC()
g=p.aa(s)
if(g!=null)return A.bn(a,A.ku(s,g))
else{g=o.aa(s)
if(g!=null){g.method="call"
return A.bn(a,A.ku(s,g))}else if(n.aa(s)!=null||m.aa(s)!=null||l.aa(s)!=null||k.aa(s)!=null||j.aa(s)!=null||m.aa(s)!=null||i.aa(s)!=null||h.aa(s)!=null)return A.bn(a,new A.d6())}return A.bn(a,new A.ev(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.dd()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.bn(a,new A.ar(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.dd()
return a},
a1(a){var s
if(a instanceof A.cM)return a.b
if(a==null)return new A.dy(a)
s=a.$cachedTrace
if(s!=null)return s
s=new A.dy(a)
if(typeof a==="object")a.$cachedTrace=s
return s},
l3(a){if(a==null)return J.E(a)
if(typeof a=="object")return A.cb(a)
return J.E(a)},
r9(a){if(typeof a=="number")return B.d.gA(a)
if(a instanceof A.eY)return A.cb(a)
if(a instanceof A.cm)return a.gA(a)
return A.l3(a)},
n4(a,b){var s,r,q,p=a.length
for(s=0;s<p;s=q){r=s+1
q=r+1
b.t(0,a[s],a[r])}return b},
rg(a,b){var s,r=a.length
for(s=0;s<r;++s)b.a4(0,a[s])
return b},
qi(a,b,c,d,e,f){switch(b){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.c(new A.i5("Unsupported number of arguments for wrapped closure"))},
cv(a,b){var s=a.$identity
if(!!s)return s
s=A.ra(a,b)
a.$identity=s
return s},
ra(a,b){var s
switch(b){case 0:s=a.$0
break
case 1:s=a.$1
break
case 2:s=a.$2
break
case 3:s=a.$3
break
case 4:s=a.$4
break
default:s=null}if(s!=null)return s.bind(a)
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.qi)},
of(a2){var s,r,q,p,o,n,m,l,k,j,i=a2.co,h=a2.iS,g=a2.iI,f=a2.nDA,e=a2.aI,d=a2.fs,c=a2.cs,b=d[0],a=c[0],a0=i[b],a1=a2.fT
a1.toString
s=h?Object.create(new A.hx().constructor.prototype):Object.create(new A.cC(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.lx(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.ob(a1,h,g)
s[a]=p
for(o=p,n=1;n<d.length;++n){m=d[n]
if(typeof m=="string"){l=i[m]
k=m
m=l}else k=""
j=c[n]
if(j!=null){if(q)m=A.lx(k,m,g,f)
s[j]=m}if(n===e)o=m}s.$C=o
s.$R=a2.rC
s.$D=a2.dV
return r},
ob(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.c("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.o3)}throw A.c("Error in functionType of tearoff")},
oc(a,b,c,d){var s=A.lu
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
lx(a,b,c,d){if(c)return A.oe(a,b,d)
return A.oc(b.length,d,a,b)},
od(a,b,c,d){var s=A.lu,r=A.o4
switch(b?-1:a){case 0:throw A.c(new A.en("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,r,s)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,r,s)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,r,s)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,r,s)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,r,s)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,r,s)
default:return function(e,f,g){return function(){var q=[g(this)]
Array.prototype.push.apply(q,arguments)
return e.apply(f(this),q)}}(d,r,s)}},
oe(a,b,c){var s,r
if($.ls==null)$.ls=A.lr("interceptor")
if($.lt==null)$.lt=A.lr("receiver")
s=b.length
r=A.od(s,c,a,b)
return r},
kV(a){return A.of(a)},
o3(a,b){return A.dE(v.typeUniverse,A.aD(a.a),b)},
lu(a){return a.a},
o4(a){return a.b},
lr(a){var s,r,q,p=new A.cC("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.c(A.b6("Field name "+a+" not found.",null))},
jr(a){return v.getIsolateTag(a)},
tU(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
rx(a){var s,r,q,p,o,n=$.n5.$1(a),m=$.j7[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.jA[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=$.n0.$2(a,n)
if(q!=null){m=$.j7[q]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.jA[q]
if(s!=null)return s
r=v.interceptorsByTag[q]
n=q}}if(r==null)return null
s=r.prototype
p=n[0]
if(p==="!"){m=A.jH(s)
$.j7[n]=m
Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}if(p==="~"){$.jA[n]=s
return s}if(p==="-"){o=A.jH(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}if(p==="+")return A.nc(a,s)
if(p==="*")throw A.c(A.m8(n))
if(v.leafTags[n]===true){o=A.jH(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.nc(a,s)},
nc(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.l2(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
jH(a){return J.l2(a,!1,null,!!a.$iac)},
rz(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.jH(s)
else return J.l2(s,c,null,null)},
rr(){if(!0===$.l0)return
$.l0=!0
A.rs()},
rs(){var s,r,q,p,o,n,m,l
$.j7=Object.create(null)
$.jA=Object.create(null)
A.rq()
s=v.interceptorsByTag
r=Object.getOwnPropertyNames(s)
if(typeof window!="undefined"){window
q=function(){}
for(p=0;p<r.length;++p){o=r[p]
n=$.ne.$1(o)
if(n!=null){m=A.rz(o,s[o],n)
if(m!=null){Object.defineProperty(n,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
q.prototype=n}}}}for(p=0;p<r.length;++p){o=r[p]
if(/^[A-Za-z_]/.test(o)){l=s[o]
s["!"+o]=l
s["~"+o]=l
s["-"+o]=l
s["+"+o]=l
s["*"+o]=l}}},
rq(){var s,r,q,p,o,n,m=B.aI()
m=A.cu(B.aJ,A.cu(B.aK,A.cu(B.a1,A.cu(B.a1,A.cu(B.aL,A.cu(B.aM,A.cu(B.aN(B.a0),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.n5=new A.jx(p)
$.n0=new A.jy(o)
$.ne=new A.jz(n)},
cu(a,b){return a(b)||b},
ps(a,b){var s
for(s=0;s<a.length;++s)if(!J.Y(a[s],b[s]))return!1
return!0},
rc(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
ks(a,b,c,d,e,f){var s=b?"m":"",r=c?"":"i",q=d?"u":"",p=e?"s":"",o=function(g,h){try{return new RegExp(g,h)}catch(n){return n}}(a,s+r+q+p+f)
if(o instanceof RegExp)return o
throw A.c(A.R("Illegal RegExp pattern ("+String(o)+")",a,null))},
rP(a,b,c){var s=a.indexOf(b,c)
return s>=0},
kX(a){if(a.indexOf("$",0)>=0)return a.replace(/\$/g,"$$$$")
return a},
rT(a,b,c,d){var s=b.cA(a,d)
if(s==null)return a
return A.ni(a,s.b.index,s.gaK(),c)},
ng(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
aM(a,b,c){var s
if(typeof b=="string")return A.rS(a,b,c)
if(b instanceof A.cT){s=b.gcH()
s.lastIndex=0
return a.replace(s,A.kX(c))}return A.rR(a,b,c)},
rR(a,b,c){var s,r,q,p
for(s=J.lj(b,a),s=s.gq(s),r=0,q="";s.j();){p=s.gn()
q=q+a.substring(r,p.gbz())+c
r=p.gaK()}s=q+a.substring(r)
return s.charCodeAt(0)==0?s:s},
rS(a,b,c){var s,r,q
if(b===""){if(a==="")return c
s=a.length
for(r=c,q=0;q<s;++q)r=r+a[q]+c
return r.charCodeAt(0)==0?r:r}if(a.indexOf(b,0)<0)return a
if(a.length<500||c.indexOf("$",0)>=0)return a.split(b).join(c)
return a.replace(new RegExp(A.ng(b),"g"),A.kX(c))},
n_(a){return a},
rQ(a,b,c,d){var s,r,q,p,o,n,m
for(s=b.bQ(0,a),s=new A.eA(s.a,s.b,s.c),r=t.F,q=0,p="";s.j();){o=s.d
if(o==null)o=r.a(o)
n=o.b
m=n.index
p=p+A.u(A.n_(B.b.p(a,q,m)))+A.u(c.$1(o))
q=m+n[0].length}s=p+A.u(A.n_(B.b.O(a,q)))
return s.charCodeAt(0)==0?s:s},
nh(a,b,c,d){return d===0?a.replace(b.b,A.kX(c)):A.rT(a,b,c,d)},
ni(a,b,c,d){return a.substring(0,b)+d+a.substring(c)},
d:function d(a,b){this.a=a
this.b=b},
bR:function bR(a,b,c){this.a=a
this.b=b
this.c=c},
bS:function bS(a){this.a=a},
bZ:function bZ(){},
aF:function aF(a,b,c){this.a=a
this.b=b
this.$ti=c},
dq:function dq(a,b){this.a=a
this.$ti=b},
cj:function cj(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
cN:function cN(a,b){this.a=a
this.$ti=b},
cG:function cG(){},
cH:function cH(a,b,c){this.a=a
this.b=b
this.$ti=c},
fP:function fP(){},
bt:function bt(a,b){this.a=a
this.$ti=b},
hg:function hg(a){this.a=a},
da:function da(){},
hJ:function hJ(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
d6:function d6(){},
ea:function ea(a,b,c){this.a=a
this.b=b
this.c=c},
ev:function ev(a){this.a=a},
h4:function h4(a){this.a=a},
cM:function cM(a,b){this.a=a
this.b=b},
dy:function dy(a){this.a=a
this.b=null},
bp:function bp(){},
fA:function fA(){},
fB:function fB(){},
hH:function hH(){},
hx:function hx(){},
cC:function cC(a,b){this.a=a
this.b=b},
en:function en(a){this.a=a},
aS:function aS(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
fX:function fX(a,b){this.a=a
this.b=b
this.c=null},
Z:function Z(a,b){this.a=a
this.$ti=b},
ec:function ec(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
aT:function aT(a,b){this.a=a
this.$ti=b},
ed:function ed(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
ad:function ad(a,b){this.a=a
this.$ti=b},
c4:function c4(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
cV:function cV(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
jx:function jx(a){this.a=a},
jy:function jy(a){this.a=a},
jz:function jz(a){this.a=a},
cm:function cm(){},
eR:function eR(){},
eS:function eS(){},
eT:function eT(){},
cT:function cT(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=null},
ck:function ck(a){this.b=a},
ez:function ez(a,b,c){this.a=a
this.b=b
this.c=c},
eA:function eA(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
er:function er(a,b){this.a=a
this.c=b},
eW:function eW(a,b,c){this.a=a
this.b=b
this.c=c},
iy:function iy(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
dK(a,b,c){},
iO(a){return a},
oA(a,b,c){var s
A.dK(a,b,c)
s=new DataView(a,b,c)
return s},
oB(a){return new Float32Array(a)},
lJ(a,b,c){A.dK(a,b,c)
if(c==null)c=B.a.v(a.byteLength-b,4)
return new Float32Array(a,b,c)},
d0(a){return new Float64Array(a)},
oC(a){return new Uint8Array(a)},
lK(a,b,c){A.dK(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
aB(a,b,c){if(a>>>0!==a||a>=c)throw A.c(A.kW(b,a))},
q4(a,b,c){var s
if(!(a>>>0!==a))s=b>>>0!==b||a>b||b>c
else s=!0
if(s)throw A.c(A.rd(a,b,c))
return b},
c7:function c7(){},
c6:function c6(){},
au:function au(a){this.a=a},
f_:function f_(a){this.a=a},
d4:function d4(){},
f0:function f0(a){this.a=a},
ef:function ef(){},
c8:function c8(){},
bc:function bc(){},
ae:function ae(){},
cZ:function cZ(){},
d_:function d_(){},
d1:function d1(){},
d2:function d2(){},
d3:function d3(){},
eg:function eg(){},
eh:function eh(){},
d5:function d5(){},
bx:function bx(){},
bb:function bb(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
eP:function eP(){},
eQ:function eQ(){},
dt:function dt(){},
du:function du(){},
dv:function dv(){},
dw:function dw(){},
f2:function f2(){},
kB(a,b){var s=b.c
return s==null?b.c=A.dC(a,"B",[b.x]):s},
lZ(a){var s=a.w
if(s===6||s===7)return A.lZ(a.x)
return s===11||s===12},
oX(a){return a.as},
rD(a,b){var s,r=b.length
for(s=0;s<r;++s)if(!a[s].b(b[s]))return!1
return!0},
K(a){return A.iB(v.typeUniverse,a,!1)},
ru(a,b){var s,r,q,p,o
if(a==null)return null
s=b.y
r=a.Q
if(r==null)r=a.Q=new Map()
q=b.as
p=r.get(q)
if(p!=null)return p
o=A.bm(v.typeUniverse,a.x,s,0)
r.set(q,o)
return o},
bm(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.bm(a1,s,a3,a4)
if(r===s)return a2
return A.ml(a1,r,!0)
case 7:s=a2.x
r=A.bm(a1,s,a3,a4)
if(r===s)return a2
return A.mk(a1,r,!0)
case 8:q=a2.y
p=A.ct(a1,q,a3,a4)
if(p===q)return a2
return A.dC(a1,a2.x,p)
case 9:o=a2.x
n=A.bm(a1,o,a3,a4)
m=a2.y
l=A.ct(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.kI(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.ct(a1,j,a3,a4)
if(i===j)return a2
return A.mm(a1,k,i)
case 11:h=a2.x
g=A.bm(a1,h,a3,a4)
f=a2.y
e=A.qU(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.mj(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.ct(a1,d,a3,a4)
o=a2.x
n=A.bm(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.kJ(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.c(A.dS("Attempted to substitute unexpected RTI kind "+a0))}},
ct(a,b,c,d){var s,r,q,p,o=b.length,n=A.iF(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.bm(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
qV(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.iF(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.bm(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
qU(a,b,c,d){var s,r=b.a,q=A.ct(a,r,c,d),p=b.b,o=A.ct(a,p,c,d),n=b.c,m=A.qV(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.eJ()
s.a=q
s.b=o
s.c=m
return s},
b(a,b){a[v.arrayRti]=b
return a},
j6(a){var s=a.$S
if(s!=null){if(typeof s=="number")return A.rp(s)
return a.$S()}return null},
rt(a,b){var s
if(A.lZ(b))if(a instanceof A.bp){s=A.j6(a)
if(s!=null)return s}return A.aD(a)},
aD(a){if(a instanceof A.k)return A.q(a)
if(Array.isArray(a))return A.a0(a)
return A.kO(J.bU(a))},
a0(a){var s=a[v.arrayRti],r=t.gn
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
q(a){var s=a.$ti
return s!=null?s:A.kO(a)},
kO(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.qg(a,s)},
qg(a,b){var s=a instanceof A.bp?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.pB(v.typeUniverse,s.name)
b.$ccache=r
return r},
rp(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.iB(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
ro(a){return A.b3(A.q(a))},
kZ(a){var s=A.j6(a)
return A.b3(s==null?A.aD(a):s)},
kT(a){var s
if(a instanceof A.cm)return A.re(a.$r,a.be())
s=a instanceof A.bp?A.j6(a):null
if(s!=null)return s
if(t.dm.b(a))return J.nW(a).a
if(Array.isArray(a))return A.a0(a)
return A.aD(a)},
b3(a){var s=a.r
return s==null?a.r=new A.eY(a):s},
re(a,b){var s,r,q=b,p=q.length
if(p===0)return t.bQ
s=A.dE(v.typeUniverse,A.kT(q[0]),"@<0>")
for(r=1;r<p;++r)s=A.mo(v.typeUniverse,s,A.kT(q[r]))
return A.dE(v.typeUniverse,s,a)},
ap(a){return A.b3(A.iB(v.typeUniverse,a,!1))},
qf(a){var s=this
s.b=A.qQ(s)
return s.b(a)},
qQ(a){var s,r,q,p
if(a===t.K)return A.qo
if(A.bV(a))return A.qs
s=a.w
if(s===6)return A.qc
if(s===1)return A.mM
if(s===7)return A.qj
r=A.qO(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.bV)){a.f="$i"+q
if(q==="f")return A.qm
if(a===t.m)return A.ql
return A.qr}}else if(s===10){p=A.rc(a.x,a.y)
return p==null?A.mM:p}return A.qa},
qO(a){if(a.w===8){if(a===t.S)return A.mK
if(a===t.i||a===t.q)return A.qn
if(a===t.N)return A.qq
if(a===t.y)return A.kP}return null},
qe(a){var s=this,r=A.q9
if(A.bV(s))r=A.q0
else if(s===t.K)r=A.pZ
else if(A.cw(s)){r=A.qb
if(s===t.h6)r=A.iH
else if(s===t.B)r=A.q_
else if(s===t.fQ)r=A.pT
else if(s===t.cg)r=A.pY
else if(s===t.fW)r=A.pV
else if(s===t.bX)r=A.pX}else if(s===t.S)r=A.b1
else if(s===t.N)r=A.a9
else if(s===t.y)r=A.dI
else if(s===t.q)r=A.mz
else if(s===t.i)r=A.pU
else if(s===t.m)r=A.pW
s.a=r
return s.a(a)},
qa(a){var s=this
if(a==null)return A.cw(s)
return A.rv(v.typeUniverse,A.rt(a,s),s)},
qc(a){if(a==null)return!0
return this.x.b(a)},
qr(a){var s,r=this
if(a==null)return A.cw(r)
s=r.f
if(a instanceof A.k)return!!a[s]
return!!J.bU(a)[s]},
qm(a){var s,r=this
if(a==null)return A.cw(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.k)return!!a[s]
return!!J.bU(a)[s]},
ql(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.k)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
mL(a){if(typeof a=="object"){if(a instanceof A.k)return t.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
q9(a){var s=this
if(a==null){if(A.cw(s))return a}else if(s.b(a))return a
throw A.M(A.mE(a,s),new Error())},
qb(a){var s=this
if(a==null||s.b(a))return a
throw A.M(A.mE(a,s),new Error())},
mE(a,b){return new A.dA("TypeError: "+A.mb(a,A.ag(b,null)))},
mb(a,b){return A.e3(a)+": type '"+A.ag(A.kT(a),null)+"' is not a subtype of type '"+b+"'"},
ak(a,b){return new A.dA("TypeError: "+A.mb(a,b))},
qj(a){var s=this
return s.x.b(a)||A.kB(v.typeUniverse,s).b(a)},
qo(a){return a!=null},
pZ(a){if(a!=null)return a
throw A.M(A.ak(a,"Object"),new Error())},
qs(a){return!0},
q0(a){return a},
mM(a){return!1},
kP(a){return!0===a||!1===a},
dI(a){if(!0===a)return!0
if(!1===a)return!1
throw A.M(A.ak(a,"bool"),new Error())},
pT(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.M(A.ak(a,"bool?"),new Error())},
pU(a){if(typeof a=="number")return a
throw A.M(A.ak(a,"double"),new Error())},
pV(a){if(typeof a=="number")return a
if(a==null)return a
throw A.M(A.ak(a,"double?"),new Error())},
mK(a){return typeof a=="number"&&Math.floor(a)===a},
b1(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.M(A.ak(a,"int"),new Error())},
iH(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.M(A.ak(a,"int?"),new Error())},
qn(a){return typeof a=="number"},
mz(a){if(typeof a=="number")return a
throw A.M(A.ak(a,"num"),new Error())},
pY(a){if(typeof a=="number")return a
if(a==null)return a
throw A.M(A.ak(a,"num?"),new Error())},
qq(a){return typeof a=="string"},
a9(a){if(typeof a=="string")return a
throw A.M(A.ak(a,"String"),new Error())},
q_(a){if(typeof a=="string")return a
if(a==null)return a
throw A.M(A.ak(a,"String?"),new Error())},
pW(a){if(A.mL(a))return a
throw A.M(A.ak(a,"JSObject"),new Error())},
pX(a){if(a==null)return a
if(A.mL(a))return a
throw A.M(A.ak(a,"JSObject?"),new Error())},
mV(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.ag(a[q],b)
return s},
qL(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.mV(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.ag(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
mH(a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=", ",a0=null
if(a3!=null){s=a3.length
if(a2==null)a2=A.b([],t.s)
else a0=a2.length
r=a2.length
for(q=s;q>0;--q)a2.push("T"+(r+q))
for(p=t.X,o="<",n="",q=0;q<s;++q,n=a){o=o+n+a2[a2.length-1-q]
m=a3[q]
l=m.w
if(!(l===2||l===3||l===4||l===5||m===p))o+=" extends "+A.ag(m,a2)}o+=">"}else o=""
p=a1.x
k=a1.y
j=k.a
i=j.length
h=k.b
g=h.length
f=k.c
e=f.length
d=A.ag(p,a2)
for(c="",b="",q=0;q<i;++q,b=a)c+=b+A.ag(j[q],a2)
if(g>0){c+=b+"["
for(b="",q=0;q<g;++q,b=a)c+=b+A.ag(h[q],a2)
c+="]"}if(e>0){c+=b+"{"
for(b="",q=0;q<e;q+=3,b=a){c+=b
if(f[q+1])c+="required "
c+=A.ag(f[q+2],a2)+" "+f[q]}c+="}"}if(a0!=null){a2.toString
a2.length=a0}return o+"("+c+") => "+d},
ag(a,b){var s,r,q,p,o,n,m=a.w
if(m===5)return"erased"
if(m===2)return"dynamic"
if(m===3)return"void"
if(m===1)return"Never"
if(m===4)return"any"
if(m===6){s=a.x
r=A.ag(s,b)
q=s.w
return(q===11||q===12?"("+r+")":r)+"?"}if(m===7)return"FutureOr<"+A.ag(a.x,b)+">"
if(m===8){p=A.qX(a.x)
o=a.y
return o.length>0?p+("<"+A.mV(o,b)+">"):p}if(m===10)return A.qL(a,b)
if(m===11)return A.mH(a,b,null)
if(m===12)return A.mH(a.x,b,a.y)
if(m===13){n=a.x
return b[b.length-1-n]}return"?"},
qX(a){var s=A.nj(a)
if(s!=null)return s
return"minified:"+a},
pC(a,b){var s=a.tR[b]
while(typeof s=="string")s=a.tR[s]
return s},
pB(a,b){var s,r,q,p,o,n=a.eT,m=n[b]
if(m==null)return A.iB(a,b,!1)
else if(typeof m=="number"){s=m
r=A.dD(a,5,"#")
q=A.iF(s)
for(p=0;p<s;++p)q[p]=r
o=A.dC(a,b,q)
n[b]=o
return o}else return m},
pA(a,b){return A.mx(a.tR,b)},
pz(a,b){return A.mx(a.eT,b)},
iB(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.mn(a,null,b,!1)
r.set(b,s)
return s},
dE(a,b,c){var s,r,q=b.z
if(q==null)q=b.z=new Map()
s=q.get(c)
if(s!=null)return s
r=A.mn(a,b,c,!0)
q.set(c,r)
return r},
mo(a,b,c){var s,r,q,p=b.Q
if(p==null)p=b.Q=new Map()
s=c.as
r=p.get(s)
if(r!=null)return r
q=A.kI(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
mn(a,b,c,d){return A.pq(A.pk(a,b,c,d))},
bl(a,b){b.a=A.qe
b.b=A.qf
return b},
dD(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.av(null,null)
s.w=b
s.as=c
r=A.bl(a,s)
a.eC.set(c,r)
return r},
ml(a,b,c){var s,r=b.as+"?",q=a.eC.get(r)
if(q!=null)return q
s=A.px(a,b,r,c)
a.eC.set(r,s)
return s},
px(a,b,c,d){var s,r,q
if(d){s=b.w
r=!0
if(!A.bV(b))if(!(b===t.P||b===t.T))if(s!==6)r=s===7&&A.cw(b.x)
if(r)return b
else if(s===1)return t.P}q=new A.av(null,null)
q.w=6
q.x=b
q.as=c
return A.bl(a,q)},
mk(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.pv(a,b,r,c)
a.eC.set(r,s)
return s},
pv(a,b,c,d){var s,r
if(d){s=b.w
if(A.bV(b)||b===t.K)return b
else if(s===1)return A.dC(a,"B",[b])
else if(b===t.P||b===t.T)return t.eH}r=new A.av(null,null)
r.w=7
r.x=b
r.as=c
return A.bl(a,r)},
py(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.av(null,null)
s.w=13
s.x=b
s.as=q
r=A.bl(a,s)
a.eC.set(q,r)
return r},
dB(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
pu(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
dC(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.dB(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.av(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.bl(a,r)
a.eC.set(p,q)
return q},
kI(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.dB(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.av(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.bl(a,o)
a.eC.set(q,n)
return n},
mm(a,b,c){var s,r,q="+"+(b+"("+A.dB(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.av(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.bl(a,s)
a.eC.set(q,r)
return r},
mj(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.dB(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.dB(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.pu(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.av(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.bl(a,p)
a.eC.set(r,o)
return o},
kJ(a,b,c,d){var s,r=b.as+("<"+A.dB(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.pw(a,b,c,r,d)
a.eC.set(r,s)
return s},
pw(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.iF(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.bm(a,b,r,0)
m=A.ct(a,c,r,0)
return A.kJ(a,n,m,c!==m)}}l=new A.av(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.bl(a,l)},
pk(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
pq(a){var s,r,q,p,o,n,m,l=a.r,k=a.s
for(s=l.length,r=0;r<s;){q=l.charCodeAt(r)
if(q>=48&&q<=57)r=A.pm(r+1,q,l,k)
else if((((q|32)>>>0)-97&65535)<26||q===95||q===36||q===124)r=A.mf(a,r,l,k,!1)
else if(q===46)r=A.mf(a,r,l,k,!0)
else{++r
switch(q){case 44:break
case 58:k.push(!1)
break
case 33:k.push(!0)
break
case 59:k.push(A.bQ(a.u,a.e,k.pop()))
break
case 94:k.push(A.py(a.u,k.pop()))
break
case 35:k.push(A.dD(a.u,5,"#"))
break
case 64:k.push(A.dD(a.u,2,"@"))
break
case 126:k.push(A.dD(a.u,3,"~"))
break
case 60:k.push(a.p)
a.p=k.length
break
case 62:A.po(a,k)
break
case 38:A.pn(a,k)
break
case 63:p=a.u
k.push(A.ml(p,A.bQ(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.mk(p,A.bQ(p,a.e,k.pop()),a.n))
break
case 40:k.push(-3)
k.push(a.p)
a.p=k.length
break
case 41:A.pl(a,k)
break
case 91:k.push(a.p)
a.p=k.length
break
case 93:o=k.splice(a.p)
A.mg(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-1)
break
case 123:k.push(a.p)
a.p=k.length
break
case 125:o=k.splice(a.p)
A.pr(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-2)
break
case 43:n=l.indexOf("(",r)
k.push(l.substring(r,n))
k.push(-4)
k.push(a.p)
a.p=k.length
r=n+1
break
default:throw"Bad character "+q}}}m=k.pop()
return A.bQ(a.u,a.e,m)},
pm(a,b,c,d){var s,r,q=b-48
for(s=c.length;a<s;++a){r=c.charCodeAt(a)
if(!(r>=48&&r<=57))break
q=q*10+(r-48)}d.push(q)
return a},
mf(a,b,c,d,e){var s,r,q,p,o,n,m=b+1
for(s=c.length;m<s;++m){r=c.charCodeAt(m)
if(r===46){if(e)break
e=!0}else{if(!((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124))q=r>=48&&r<=57
else q=!0
if(!q)break}}p=c.substring(b,m)
if(e){s=a.u
o=a.e
if(o.w===9)o=o.x
n=A.pC(s,o.x)[p]
if(n==null)A.an('No "'+p+'" in "'+A.oX(o)+'"')
d.push(A.dE(s,o,n))}else d.push(p)
return m},
po(a,b){var s,r=a.u,q=A.me(a,b),p=b.pop()
if(typeof p=="string")b.push(A.dC(r,p,q))
else{s=A.bQ(r,a.e,p)
switch(s.w){case 11:b.push(A.kJ(r,s,q,a.n))
break
default:b.push(A.kI(r,s,q))
break}}},
pl(a,b){var s,r,q,p=a.u,o=b.pop(),n=null,m=null
if(typeof o=="number")switch(o){case-1:n=b.pop()
break
case-2:m=b.pop()
break
default:b.push(o)
break}else b.push(o)
s=A.me(a,b)
o=b.pop()
switch(o){case-3:o=b.pop()
if(n==null)n=p.sEA
if(m==null)m=p.sEA
r=A.bQ(p,a.e,o)
q=new A.eJ()
q.a=s
q.b=n
q.c=m
b.push(A.mj(p,r,q))
return
case-4:b.push(A.mm(p,b.pop(),s))
return
default:throw A.c(A.dS("Unexpected state under `()`: "+A.u(o)))}},
pn(a,b){var s=b.pop()
if(0===s){b.push(A.dD(a.u,1,"0&"))
return}if(1===s){b.push(A.dD(a.u,4,"1&"))
return}throw A.c(A.dS("Unexpected extended operation "+A.u(s)))},
me(a,b){var s=b.splice(a.p)
A.mg(a.u,a.e,s)
a.p=b.pop()
return s},
bQ(a,b,c){if(typeof c=="string")return A.dC(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.pp(a,b,c)}else return c},
mg(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.bQ(a,b,c[s])},
pr(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.bQ(a,b,c[s])},
pp(a,b,c){var s,r,q=b.w
if(q===9){if(c===0)return b.x
s=b.y
r=s.length
if(c<=r)return s[c-1]
c-=r
b=b.x
q=b.w}else if(c===0)return b
if(q!==8)throw A.c(A.dS("Indexed base must be an interface type"))
s=b.y
if(c<=s.length)return s[c-1]
throw A.c(A.dS("Bad index "+c+" for "+b.l(0)))},
rv(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.P(a,b,null,c,null)
r.set(c,s)}return s},
P(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.bV(d))return!0
s=b.w
if(s===4)return!0
if(A.bV(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.P(a,c[b.x],c,d,e))return!0
q=d.w
p=t.P
if(b===p||b===t.T){if(q===7)return A.P(a,b,c,d.x,e)
return d===p||d===t.T||q===6}if(d===t.K){if(s===7)return A.P(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.P(a,b.x,c,d,e))return!1
return A.P(a,A.kB(a,b),c,d,e)}if(s===6)return A.P(a,p,c,d,e)&&A.P(a,b.x,c,d,e)
if(q===7){if(A.P(a,b,c,d.x,e))return!0
return A.P(a,b,c,A.kB(a,d),e)}if(q===6)return A.P(a,b,c,p,e)||A.P(a,b,c,d.x,e)
if(r)return!1
p=s!==11
if((!p||s===12)&&d===t.Z)return!0
o=s===10
if(o&&d===t.gT)return!0
if(q===12){if(b===t.g)return!0
if(s!==12)return!1
n=b.y
m=d.y
l=n.length
if(l!==m.length)return!1
c=c==null?n:n.concat(c)
e=e==null?m:m.concat(e)
for(k=0;k<l;++k){j=n[k]
i=m[k]
if(!A.P(a,j,c,i,e)||!A.P(a,i,e,j,c))return!1}return A.mJ(a,b.x,c,d.x,e)}if(q===11){if(b===t.g)return!0
if(p)return!1
return A.mJ(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.qk(a,b,c,d,e)}if(o&&q===10)return A.qp(a,b,c,d,e)
return!1},
mJ(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
if(!A.P(a3,a4.x,a5,a6.x,a7))return!1
s=a4.y
r=a6.y
q=s.a
p=r.a
o=q.length
n=p.length
if(o>n)return!1
m=n-o
l=s.b
k=r.b
j=l.length
i=k.length
if(o+j<n+i)return!1
for(h=0;h<o;++h){g=q[h]
if(!A.P(a3,p[h],a7,g,a5))return!1}for(h=0;h<m;++h){g=l[h]
if(!A.P(a3,p[o+h],a7,g,a5))return!1}for(h=0;h<i;++h){g=l[m+h]
if(!A.P(a3,k[h],a7,g,a5))return!1}f=s.c
e=r.c
d=f.length
c=e.length
for(b=0,a=0;a<c;a+=3){a0=e[a]
for(;;){if(b>=d)return!1
a1=f[b]
b+=3
if(a0<a1)return!1
a2=f[b-2]
if(a1<a0){if(a2)return!1
continue}g=e[a+1]
if(a2&&!g)return!1
g=f[b-1]
if(!A.P(a3,e[a+2],a7,g,a5))return!1
break}}while(b<d){if(f[b+1])return!1
b+=3}return!0},
qk(a,b,c,d,e){var s,r,q,p,o,n=b.x,m=d.x
while(n!==m){s=a.tR[n]
if(s==null)return!1
if(typeof s=="string"){n=s
continue}r=s[m]
if(r==null)return!1
q=r.length
p=q>0?new Array(q):v.typeUniverse.sEA
for(o=0;o<q;++o)p[o]=A.dE(a,b,r[o])
return A.my(a,p,null,c,d.y,e)}return A.my(a,b.y,null,c,d.y,e)},
my(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.P(a,b[s],d,e[s],f))return!1
return!0},
qp(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.P(a,r[s],c,q[s],e))return!1
return!0},
cw(a){var s=a.w,r=!0
if(!(a===t.P||a===t.T))if(!A.bV(a))if(s!==6)r=s===7&&A.cw(a.x)
return r},
bV(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.X},
mx(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
iF(a){return a>0?new Array(a):v.typeUniverse.sEA},
av:function av(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
eJ:function eJ(){this.c=this.b=this.a=null},
eY:function eY(a){this.a=a},
eI:function eI(){},
dA:function dA(a){this.a=a},
pb(){var s,r,q
if(self.scheduleImmediate!=null)return A.r_()
if(self.MutationObserver!=null&&self.document!=null){s={}
r=self.document.createElement("div")
q=self.document.createElement("span")
s.a=null
new self.MutationObserver(A.cv(new A.hT(s),1)).observe(r,{childList:true})
return new A.hS(s,r,q)}else if(self.setImmediate!=null)return A.r0()
return A.r1()},
pc(a){self.scheduleImmediate(A.cv(new A.hU(a),0))},
pd(a){self.setImmediate(A.cv(new A.hV(a),0))},
pe(a){A.kF(B.a2,a)},
kF(a,b){return A.pt(a.a/1000|0,b)},
pt(a,b){var s=new A.iz()
s.dN(a,b)
return s},
aC(a){return new A.eB(new A.p($.t,a.h("p<0>")),a.h("eB<0>"))},
aA(a,b){a.$2(0,null)
b.b=!0
return b.a},
a5(a,b){A.mA(a,b)},
az(a,b){b.bV(a)},
ay(a,b){b.bW(A.U(a),A.a1(a))},
mA(a,b){var s,r,q=new A.iK(b),p=new A.iL(b)
if(a instanceof A.p)a.cU(q,p,t.z)
else{s=t.z
if(a instanceof A.p)a.bx(q,p,s)
else{r=new A.p($.t,t._)
r.a=8
r.c=a
r.cU(q,p,s)}}},
al(a){var s=function(b,c){return function(d,e){while(true){try{b(d,e)
break}catch(r){e=r
d=c}}}}(a,1)
return $.t.c8(new A.j1(s))},
dJ(a,b,c){var s,r,q,p
if(b===0){s=c.c
if(s!=null)s.aV(null)
else{s=c.a
s===$&&A.a6()
s.bU()}return}else if(b===1){s=c.c
if(s!=null){r=A.U(a)
q=A.a1(a)
s.al(new A.I(r,q))}else{s=A.U(a)
r=A.a1(a)
q=c.a
q===$&&A.a6()
q.cY(s,r)
c.a.bU()}return}if(a instanceof A.dp){if(c.c!=null){b.$2(2,null)
return}s=a.b
if(s===0){s=a.a
r=c.a
r===$&&A.a6()
if(r.b>=4)A.an(r.ar())
r.b8(s)
A.jR(new A.iI(c,b))
return}else if(s===1){p=a.a
s=c.a
s===$&&A.a6()
s.eA(p,!1).dt(new A.iJ(c,b),t.P)
return}}A.mA(a,b)},
qT(a){var s=a.a
s===$&&A.a6()
return new A.ch(s,A.q(s).h("ch<1>"))},
pf(a,b){var s=new A.eD(b.h("eD<0>"))
s.dM(a,b)
return s},
qy(a,b){return A.pf(a,b)},
md(a){return new A.dp(a,1)},
mc(a){return new A.dp(a,0)},
mi(a,b,c){return 0},
cz(a){var s
if(t.C.b(a)){s=a.gaQ()
if(s!=null)return s}return B.A},
lB(a,b){var s
b.a(a)
s=new A.p($.t,b.h("p<0>"))
s.ac(a)
return s},
om(a,b){var s
if(!b.b(null))throw A.c(A.ki(null,"computation","The type parameter is not nullable"))
s=new A.p($.t,b.h("p<0>"))
A.m6(a,new A.fH(null,s,b))
return s},
iQ(a,b){if($.t===B.j)return null
return null},
mI(a,b){if($.t!==B.j)A.iQ(a,b)
if(b==null)if(t.C.b(a)){b=a.gaQ()
if(b==null){A.kA(a,B.A)
b=B.A}}else b=B.A
else if(t.C.b(a))A.kA(a,b)
return new A.I(a,b)},
ph(a,b,c){var s=new A.p(b,c.h("p<0>"))
s.a=8
s.c=a
return s},
i9(a,b,c){var s,r,q,p={},o=p.a=a
while(s=o.a,(s&4)!==0){o=o.c
p.a=o}if(o===b){s=A.m3()
b.aT(new A.I(new A.ar(!0,o,null,"Cannot complete a future with itself"),s))
return}r=b.a&1
s=o.a=s|r
if((s&24)===0){q=b.c
b.a=b.a&1|4
b.c=o
o.cM(q)
return}if(!c)if(b.c==null)o=(s&16)===0||r!==0
else o=!1
else o=!0
if(o){q=b.aW()
b.ba(p.a)
A.bO(b,q)
return}b.a^=2
A.b2(null,null,b.b,new A.ia(p,b))},
bO(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g={},f=g.a=a
for(;;){s={}
r=f.a
q=(r&16)===0
p=!q
if(b==null){if(p&&(r&1)===0){f=f.c
A.cs(f.a,f.b)}return}s.a=b
o=b.a
for(f=b;o!=null;f=o,o=n){f.a=null
A.bO(g.a,f)
s.a=o
n=o.a}r=g.a
m=r.c
s.b=p
s.c=m
if(q){l=f.c
l=(l&1)!==0||(l&15)===8}else l=!0
if(l){k=f.b.b
if(p){r=r.b===k
r=!(r||r)}else r=!1
if(r){A.cs(m.a,m.b)
return}j=$.t
if(j!==k)$.t=k
else j=null
f=f.c
if((f&15)===8)new A.ie(s,g,p).$0()
else if(q){if((f&1)!==0)new A.id(s,m).$0()}else if((f&2)!==0)new A.ic(g,s).$0()
if(j!=null)$.t=j
f=s.c
if(f instanceof A.p){r=s.a.$ti
r=r.h("B<2>").b(f)||!r.y[1].b(f)}else r=!1
if(r){i=s.a.b
if((f.a&24)!==0){h=i.c
i.c=null
b=i.bj(h)
i.a=f.a&30|i.a&1
i.c=f.c
g.a=f
continue}else A.i9(f,i,!0)
return}}i=s.a.b
h=i.c
i.c=null
b=i.bj(h)
f=s.b
r=s.c
if(!f){i.a=8
i.c=r}else{i.a=i.a&1|16
i.c=r}g.a=i
f=i}},
qM(a,b){if(t.R.b(a))return b.c8(a)
if(t.A.b(a))return a
throw A.c(A.ki(a,"onError",u.b))},
qA(){var s,r
for(s=$.cr;s!=null;s=$.cr){$.dM=null
r=s.b
$.cr=r
if(r==null)$.dL=null
s.a.$0()}},
qS(){$.kQ=!0
try{A.qA()}finally{$.dM=null
$.kQ=!1
if($.cr!=null)$.l9().$1(A.n1())}},
mX(a){var s=new A.eC(a),r=$.dL
if(r==null){$.cr=$.dL=s
if(!$.kQ)$.l9().$1(A.n1())}else $.dL=r.b=s},
qN(a){var s,r,q,p=$.cr
if(p==null){A.mX(a)
$.dM=$.dL
return}s=new A.eC(a)
r=$.dM
if(r==null){s.b=p
$.cr=$.dM=s}else{q=r.b
s.b=q
$.dM=r.b=s
if(q==null)$.dL=s}},
jR(a){var s=null,r=$.t
if(B.j===r){A.b2(s,s,B.j,a)
return}A.b2(s,s,r,r.bS(a))},
m4(a,b){return new A.dr(new A.hA(a,b),b.h("dr<0>"))},
tp(a){return new A.co(A.am(a,"stream",t.K))},
kS(a){var s,r,q
if(a==null)return
try{a.$0()}catch(q){s=A.U(q)
r=A.a1(q)
A.cs(s,r)}},
pa(a){return new A.hR(a)},
pg(a,b){if(b==null)b=A.r2()
if(t.E.b(b))return a.c8(b)
if(t.d5.b(b))return b
throw A.c(A.b6("handleError callback must take either an Object (the error), or both an Object (the error) and a StackTrace.",null))},
qD(a,b){A.cs(a,b)},
m6(a,b){var s=$.t
if(s===B.j)return A.kF(a,b)
return A.kF(a,s.bS(b))},
cs(a,b){A.qN(new A.iX(a,b))},
mS(a,b,c,d){var s,r=$.t
if(r===c)return d.$0()
$.t=c
s=r
try{r=d.$0()
return r}finally{$.t=s}},
mU(a,b,c,d,e){var s,r=$.t
if(r===c)return d.$1(e)
$.t=c
s=r
try{r=d.$1(e)
return r}finally{$.t=s}},
mT(a,b,c,d,e,f){var s,r=$.t
if(r===c)return d.$2(e,f)
$.t=c
s=r
try{r=d.$2(e,f)
return r}finally{$.t=s}},
b2(a,b,c,d){if(B.j!==c){d=c.bS(d)
d=d}A.mX(d)},
hT:function hT(a){this.a=a},
hS:function hS(a,b,c){this.a=a
this.b=b
this.c=c},
hU:function hU(a){this.a=a},
hV:function hV(a){this.a=a},
iz:function iz(){this.b=null},
iA:function iA(a,b){this.a=a
this.b=b},
eB:function eB(a,b){this.a=a
this.b=!1
this.$ti=b},
iK:function iK(a){this.a=a},
iL:function iL(a){this.a=a},
j1:function j1(a){this.a=a},
iI:function iI(a,b){this.a=a
this.b=b},
iJ:function iJ(a,b){this.a=a
this.b=b},
eD:function eD(a){var _=this
_.a=$
_.b=!1
_.c=null
_.$ti=a},
hX:function hX(a){this.a=a},
hY:function hY(a){this.a=a},
hZ:function hZ(a){this.a=a},
i_:function i_(a,b){this.a=a
this.b=b},
i0:function i0(a,b){this.a=a
this.b=b},
hW:function hW(a){this.a=a},
dp:function dp(a,b){this.a=a
this.b=b},
aK:function aK(a){var _=this
_.a=a
_.e=_.d=_.c=_.b=null},
aj:function aj(a,b){this.a=a
this.$ti=b},
I:function I(a,b){this.a=a
this.b=b},
fH:function fH(a,b,c){this.a=a
this.b=b
this.c=c},
hI:function hI(a,b){this.a=a
this.b=b},
eF:function eF(){},
di:function di(a,b){this.a=a
this.$ti=b},
bj:function bj(a,b,c,d,e){var _=this
_.a=null
_.b=a
_.c=b
_.d=c
_.e=d
_.$ti=e},
p:function p(a,b){var _=this
_.a=0
_.b=a
_.c=null
_.$ti=b},
i6:function i6(a,b){this.a=a
this.b=b},
ib:function ib(a,b){this.a=a
this.b=b},
ia:function ia(a,b){this.a=a
this.b=b},
i8:function i8(a,b){this.a=a
this.b=b},
i7:function i7(a,b){this.a=a
this.b=b},
ie:function ie(a,b,c){this.a=a
this.b=b
this.c=c},
ig:function ig(a,b){this.a=a
this.b=b},
ih:function ih(a){this.a=a},
id:function id(a,b){this.a=a
this.b=b},
ic:function ic(a,b){this.a=a
this.b=b},
ii:function ii(a,b){this.a=a
this.b=b},
ij:function ij(a,b,c){this.a=a
this.b=b
this.c=c},
ik:function ik(a,b){this.a=a
this.b=b},
eC:function eC(a){this.a=a
this.b=null},
ce:function ce(){},
hA:function hA(a,b){this.a=a
this.b=b},
hB:function hB(a,b,c){this.a=a
this.b=b
this.c=c},
hz:function hz(a,b,c){this.a=a
this.b=b
this.c=c},
hC:function hC(a,b){this.a=a
this.b=b},
hD:function hD(a,b){this.a=a
this.b=b},
cn:function cn(){},
ix:function ix(a){this.a=a},
iw:function iw(a){this.a=a},
eE:function eE(){},
bh:function bh(a,b,c,d,e){var _=this
_.a=null
_.b=0
_.c=null
_.d=a
_.e=b
_.f=c
_.r=d
_.$ti=e},
ch:function ch(a,b){this.a=a
this.$ti=b},
dl:function dl(a,b,c,d,e,f){var _=this
_.w=a
_.a=b
_.b=c
_.c=d
_.d=e
_.e=f
_.r=_.f=null},
ey:function ey(){},
hR:function hR(a){this.a=a},
hQ:function hQ(a){this.a=a},
eV:function eV(a,b,c){this.c=a
this.a=b
this.b=c},
dj:function dj(){},
i2:function i2(a,b,c){this.a=a
this.b=b
this.c=c},
i1:function i1(a){this.a=a},
dz:function dz(){},
eH:function eH(){},
ci:function ci(a){this.b=a
this.a=null},
dm:function dm(a,b){this.b=a
this.c=b
this.a=null},
i3:function i3(){},
cl:function cl(){this.a=0
this.c=this.b=null},
is:function is(a,b){this.a=a
this.b=b},
co:function co(a){this.a=null
this.b=a
this.c=!1},
dr:function dr(a,b){this.b=a
this.$ti=b},
ir:function ir(a,b){this.a=a
this.b=b},
ds:function ds(a,b,c,d,e){var _=this
_.a=null
_.b=0
_.c=null
_.d=a
_.e=b
_.f=c
_.r=d
_.$ti=e},
iG:function iG(){},
iu:function iu(){},
iv:function iv(a,b){this.a=a
this.b=b},
iX:function iX(a,b){this.a=a
this.b=b},
aU(a,b,c){return A.n4(a,new A.aS(b.h("@<0>").Z(c).h("aS<1,2>")))},
S(a,b){return new A.aS(a.h("@<0>").Z(b).h("aS<1,2>"))},
ow(a){return new A.b0(a.h("b0<0>"))},
c5(a){return new A.b0(a.h("b0<0>"))},
fY(a,b){return A.rg(a,new A.b0(b.h("b0<0>")))},
kH(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
oq(a){var s=J.a2(a.a)
if(new A.dh(s,a.b).j())return s.gn()
return null},
lH(a,b){var s=A.ow(b)
s.ao(0,a)
return s},
ox(a,b){var s=t.d
return J.lk(s.a(a),s.a(b))},
kv(a){var s,r
if(A.l1(a))return"{...}"
s=new A.X("")
try{r={}
$.bT.push(a)
s.a+="{"
r.a=!0
a.X(0,new A.h_(r,s))
s.a+="}"}finally{$.bT.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
b0:function b0(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
iq:function iq(a){this.a=a
this.b=null},
eO:function eO(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
m:function m(){},
H:function H(){},
fZ:function fZ(a){this.a=a},
h_:function h_(a,b){this.a=a
this.b=b},
be:function be(){},
dx:function dx(){},
qG(a,b){var s,r,q,p=null
try{p=JSON.parse(a)}catch(r){s=A.U(r)
q=A.R(String(s),null,null)
throw A.c(q)}q=A.iN(p)
return q},
iN(a){var s
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.eL(a,Object.create(null))
for(s=0;s<a.length;++s)a[s]=A.iN(a[s])
return a},
pO(a,b,c){var s,r,q,p=c-b
if(p<=4096)s=$.nH()
else s=new Uint8Array(p)
for(r=0;r<p;++r){q=a[b+r]
if((q&255)!==q)q=255
s[r]=q}return s},
pN(a,b,c,d){var s=a?$.nG():$.nF()
if(s==null)return null
if(0===c&&d===b.length)return A.mw(s,b)
return A.mw(s,b.subarray(c,d))},
mw(a,b){var s,r
try{s=a.decode(b)
return s}catch(r){}return null},
lm(a,b,c,d,e,f){if(B.a.C(f,4)!==0)throw A.c(A.R("Invalid base64 padding, padded length must be multiple of four, is "+f,a,c))
if(d+e!==f)throw A.c(A.R("Invalid base64 padding, '=' not at the end",a,b))
if(e>2)throw A.c(A.R("Invalid base64 padding, more than two '=' characters",a,b))},
lF(a,b,c){return new A.cW(a,b)},
q6(a){return a.a0()},
pi(a,b){return new A.im(a,[],A.rb())},
pj(a,b,c){var s,r=new A.X(""),q=A.pi(r,b)
q.by(a)
s=r.a
return s.charCodeAt(0)==0?s:s},
pP(a){switch(a){case 65:return"Missing extension byte"
case 67:return"Unexpected extension byte"
case 69:return"Invalid UTF-8 byte"
case 71:return"Overlong encoding"
case 73:return"Out of unicode range"
case 75:return"Encoded surrogate"
case 77:return"Unfinished UTF-8 octet sequence"
default:return""}},
eL:function eL(a,b){this.a=a
this.b=b
this.c=null},
eM:function eM(a){this.a=a},
iE:function iE(){},
iD:function iD(){},
fc:function fc(){},
fd:function fd(){},
dY:function dY(){},
e_:function e_(){},
cW:function cW(a,b){this.a=a
this.b=b},
eb:function eb(a,b){this.a=a
this.b=b},
fU:function fU(){},
fW:function fW(a){this.b=a},
fV:function fV(a){this.a=a},
io:function io(){},
ip:function ip(a,b){this.a=a
this.b=b},
im:function im(a,b,c){this.c=a
this.a=b
this.b=c},
hN:function hN(a){this.a=a},
iC:function iC(a){this.a=a
this.b=16
this.c=0},
b4(a,b){var s=A.bC(a,b)
if(s!=null)return s
throw A.c(A.R(a,null,null))},
ok(a,b){a=A.M(a,new Error())
a.stack=b.l(0)
throw a},
V(a,b,c,d){var s,r=c?J.fS(a,d):J.kr(a,d)
if(a!==0&&b!=null)for(s=0;s<r.length;++s)r[s]=b
return r},
oy(a,b,c){var s,r,q=A.b([],c.h("n<0>"))
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.r)(a),++r)q.push(a[r])
q.$flags=1
return q},
at(a,b){var s,r
if(Array.isArray(a))return A.b(a.slice(0),b.h("n<0>"))
s=A.b([],b.h("n<0>"))
for(r=J.a2(a);r.j();)s.push(r.gn())
return s},
oz(a,b,c){var s,r=J.fS(a,c)
for(s=0;s<a;++s)r[s]=b.$1(s)
return r},
lI(a,b){var s=A.oy(a,!1,b)
s.$flags=3
return s},
hE(a,b,c){var s,r
A.W(b,"start")
if(c!=null){s=c-b
if(s<0)throw A.c(A.J(c,b,null,"end",null))
if(s===0)return""}r=A.p0(a,b,c)
return r},
p0(a,b,c){var s=a.length
if(b>=s)return""
return A.oR(a,b,c==null||c>s?s:c)},
D(a,b){return new A.cT(a,A.ks(a,!1,b,!1,!1,""))},
kE(a,b,c){var s=J.a2(b)
if(!s.j())return a
if(c.length===0){do a+=A.u(s.gn())
while(s.j())}else{a+=A.u(s.gn())
while(s.j())a=a+c+A.u(s.gn())}return a},
m3(){return A.a1(new Error())},
ko(a,b,c,d,e,f){var s=A.oS(a,b,c,d,e,f,0,0,!1)
return new A.bq(s==null?new A.fC(a,b,c,d,e,f,0,0).$0():s,0,!1)},
oh(a){var s=Math.abs(a),r=a<0?"-":""
if(s>=1000)return""+a
if(s>=100)return r+"0"+s
if(s>=10)return r+"00"+s
return r+"000"+s},
ly(a){if(a>=100)return""+a
if(a>=10)return"0"+a
return"00"+a},
e0(a){if(a>=10)return""+a
return"0"+a},
e3(a){if(typeof a=="number"||A.kP(a)||a==null)return J.b5(a)
if(typeof a=="string")return JSON.stringify(a)
return A.lX(a)},
ol(a,b){A.am(a,"error",t.K)
A.am(b,"stackTrace",t.gm)
A.ok(a,b)},
dS(a){return new A.dR(a)},
b6(a,b){return new A.ar(!1,null,b,a)},
ki(a,b,c){return new A.ar(!0,a,b,c)},
dQ(a,b){return a},
oW(a){var s=null
return new A.cd(s,s,!1,s,s,a)},
lY(a,b){return new A.cd(null,null,!0,a,b,"Value not in range")},
J(a,b,c,d,e){return new A.cd(b,c,!0,a,d,"Invalid value")},
bd(a,b,c){if(0>a||a>c)throw A.c(A.J(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.c(A.J(b,a,c,"end",null))
return b}return c},
W(a,b){if(a<0)throw A.c(A.J(a,0,null,b,null))
return a},
fO(a,b,c,d){return new A.e5(b,!0,a,d,"Index out of range")},
b_(a){return new A.dg(a)},
m8(a){return new A.eu(a)},
bJ(a){return new A.bf(a)},
a7(a){return new A.dZ(a)},
R(a,b,c){return new A.as(a,b,c)},
or(a,b,c){var s,r
if(A.l1(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.b([],t.s)
$.bT.push(a)
try{A.qt(a,s)}finally{$.bT.pop()}r=A.kE(b,s,", ")+c
return r.charCodeAt(0)==0?r:r},
kq(a,b,c){var s,r
if(A.l1(a))return b+"..."+c
s=new A.X(b)
$.bT.push(a)
try{r=s
r.a=A.kE(r.a,a,", ")}finally{$.bT.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
qt(a,b){var s,r,q,p,o,n,m,l=a.gq(a),k=0,j=0
for(;;){if(!(k<80||j<3))break
if(!l.j())return
s=A.u(l.gn())
b.push(s)
k+=s.length+2;++j}if(!l.j()){if(j<=5)return
r=b.pop()
q=b.pop()}else{p=l.gn();++j
if(!l.j()){if(j<=4){b.push(A.u(p))
return}r=A.u(p)
q=b.pop()
k+=r.length+2}else{o=l.gn();++j
for(;l.j();p=o,o=n){n=l.gn();++j
if(j>100){for(;;){if(!(k>75&&j>3))break
k-=b.pop().length+2;--j}b.push("...")
return}}q=A.u(p)
r=A.u(o)
k+=r.length+q.length+4}}if(j>b.length+2){k+=5
m="..."}else m=null
for(;;){if(!(k>80&&b.length>3))break
k-=b.pop().length+2
if(m==null){k+=5
m="..."}}if(m!=null)b.push(m)
b.push(q)
b.push(r)},
by(a,b,c,d,e,f){var s
if(B.f===c){s=J.E(a)
b=J.E(b)
return A.de(A.O(A.O($.cy(),s),b))}if(B.f===d){s=J.E(a)
b=J.E(b)
c=J.E(c)
return A.de(A.O(A.O(A.O($.cy(),s),b),c))}if(B.f===e){s=J.E(a)
b=J.E(b)
c=J.E(c)
d=J.E(d)
return A.de(A.O(A.O(A.O(A.O($.cy(),s),b),c),d))}if(B.f===f){s=J.E(a)
b=J.E(b)
c=J.E(c)
d=J.E(d)
e=J.E(e)
return A.de(A.O(A.O(A.O(A.O(A.O($.cy(),s),b),c),d),e))}s=J.E(a)
b=J.E(b)
c=J.E(c)
d=J.E(d)
e=J.E(e)
f=J.E(f)
f=A.de(A.O(A.O(A.O(A.O(A.O(A.O($.cy(),s),b),c),d),e),f))
return f},
lL(a){var s,r,q=$.cy()
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.r)(a),++r)q=A.O(q,J.E(a[r]))
return A.de(q)},
kG(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=null,a4=a5.length
if(a4>=5){s=((a5.charCodeAt(4)^58)*3|a5.charCodeAt(0)^100|a5.charCodeAt(1)^97|a5.charCodeAt(2)^116|a5.charCodeAt(3)^97)>>>0
if(s===0)return A.m9(a4<a4?B.b.p(a5,0,a4):a5,5,a3).gdv()
else if(s===32)return A.m9(B.b.p(a5,5,a4),0,a3).gdv()}r=A.V(8,0,!1,t.S)
r[0]=0
r[1]=-1
r[2]=-1
r[7]=-1
r[3]=0
r[4]=0
r[5]=a4
r[6]=a4
if(A.mW(a5,0,a4,0,r)>=14)r[7]=a4
q=r[1]
if(q>=0)if(A.mW(a5,0,q,20,r)===20)r[7]=q
p=r[2]+1
o=r[3]
n=r[4]
m=r[5]
l=r[6]
if(l<m)m=l
if(n<p)n=m
else if(n<=q)n=q+1
if(o<p)o=n
k=r[7]<0
j=a3
if(k){k=!1
if(!(p>q+3)){i=o>0
if(!(i&&o+1===n)){if(!B.b.G(a5,"\\",n))if(p>0)h=B.b.G(a5,"\\",p-1)||B.b.G(a5,"\\",p-2)
else h=!1
else h=!0
if(!h){if(!(m<a4&&m===n+2&&B.b.G(a5,"..",n)))h=m>n+2&&B.b.G(a5,"/..",m-3)
else h=!0
if(!h)if(q===4){if(B.b.G(a5,"file",0)){if(p<=0){if(!B.b.G(a5,"/",n)){g="file:///"
s=3}else{g="file://"
s=2}a5=g+B.b.p(a5,n,a4)
m+=s
l+=s
a4=a5.length
p=7
o=7
n=7}else if(n===m){++l
f=m+1
a5=B.b.aD(a5,n,m,"/");++a4
m=f}j="file"}else if(B.b.G(a5,"http",0)){if(i&&o+3===n&&B.b.G(a5,"80",o+1)){l-=3
e=n-3
m-=3
a5=B.b.aD(a5,o,n,"")
a4-=3
n=e}j="http"}}else if(q===5&&B.b.G(a5,"https",0)){if(i&&o+4===n&&B.b.G(a5,"443",o+1)){l-=4
e=n-4
m-=4
a5=B.b.aD(a5,o,n,"")
a4-=3
n=e}j="https"}k=!h}}}}if(k)return new A.ai(a4<a5.length?B.b.p(a5,0,a4):a5,q,p,o,n,m,l,j)
if(j==null)if(q>0)j=A.kM(a5,0,q)
else{if(q===0)A.cp(a5,0,"Invalid empty scheme")
j=""}d=a3
if(p>0){c=q+3
b=c<p?A.pJ(a5,c,p-1):""
a=A.pG(a5,p,o,!1)
i=o+1
if(i<n){a0=A.bC(B.b.p(a5,i,n),a3)
d=A.kL(a0==null?A.an(A.R("Invalid port",a5,i)):a0,j)}}else{a=a3
b=""}a1=A.pH(a5,n,m,a3,j,a!=null)
a2=m<l?A.pI(a5,m+1,l,a3):a3
return A.f1(j,b,a,d,a1,a2,l<a4?A.pF(a5,l+1,a4):a3)},
ex(a,b,c){throw A.c(A.R("Illegal IPv4 address, "+a,b,c))},
p6(a,b,c,d,e){var s,r,q,p,o,n,m,l,k="invalid character"
for(s=d.$flags|0,r=b,q=r,p=0,o=0;;){n=q>=c?0:a.charCodeAt(q)
m=n^48
if(m<=9){if(o!==0||q===r){o=o*10+m
if(o<=255){++q
continue}A.ex("each part must be in the range 0..255",a,r)}A.ex("parts must not have leading zeros",a,r)}if(q===r){if(q===c)break
A.ex(k,a,q)}l=p+1
s&2&&A.l(d)
d[e+p]=o
if(n===46){if(l<4){++q
p=l
r=q
o=0
continue}break}if(q===c){if(l===4)return
break}A.ex(k,a,q)
p=l}A.ex("IPv4 address should contain exactly 4 parts",a,q)},
p7(a,b,c){var s
if(b===c)throw A.c(A.R("Empty IP address",a,b))
if(a.charCodeAt(b)===118){s=A.p8(a,b,c)
if(s!=null)throw A.c(s)
return!1}A.ma(a,b,c)
return!0},
p8(a,b,c){var s,r,q,p,o="Missing hex-digit in IPvFuture address";++b
for(s=b;;s=r){if(s<c){r=s+1
q=a.charCodeAt(s)
if((q^48)<=9)continue
p=q|32
if(p>=97&&p<=102)continue
if(q===46){if(r-1===b)return new A.as(o,a,r)
s=r
break}return new A.as("Unexpected character",a,r-1)}if(s-1===b)return new A.as(o,a,s)
return new A.as("Missing '.' in IPvFuture address",a,s)}if(s===c)return new A.as("Missing address in IPvFuture address, host, cursor",null,null)
for(;;){if((u.f.charCodeAt(a.charCodeAt(s))&16)!==0){++s
if(s<c)continue
return null}return new A.as("Invalid IPvFuture address character",a,s)}},
ma(a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a="an address must contain at most 8 parts",a0=new A.hM(a1)
if(a3-a2<2)a0.$2("address is too short",null)
s=new Uint8Array(16)
r=-1
q=0
if(a1.charCodeAt(a2)===58)if(a1.charCodeAt(a2+1)===58){p=a2+2
o=p
r=0
q=1}else{a0.$2("invalid start colon",a2)
p=a2
o=p}else{p=a2
o=p}for(n=0,m=!0;;){l=p>=a3?0:a1.charCodeAt(p)
A:{k=l^48
j=!1
if(k<=9)i=k
else{h=l|32
if(h>=97&&h<=102)i=h-87
else break A
m=j}if(p<o+4){n=n*16+i;++p
continue}a0.$2("an IPv6 part can contain a maximum of 4 hex digits",o)}if(p>o){if(l===46){if(m){if(q<=6){A.p6(a1,o,a3,s,q*2)
q+=2
p=a3
break}a0.$2(a,o)}break}g=q*2
s[g]=B.a.i(n,8)
s[g+1]=n&255;++q
if(l===58){if(q<8){++p
o=p
n=0
m=!0
continue}a0.$2(a,p)}break}if(l===58){if(r<0){f=q+1;++p
r=q
q=f
o=p
continue}a0.$2("only one wildcard `::` is allowed",p)}if(r!==q-1)a0.$2("missing part",p)
break}if(p<a3)a0.$2("invalid character",p)
if(q<8){if(r<0)a0.$2("an address without a wildcard must contain exactly 8 parts",a3)
e=r+1
d=q-e
if(d>0){c=e*2
b=16-d*2
B.v.W(s,b,16,s,c)
B.v.ah(s,c,b,0)}}return s},
f1(a,b,c,d,e,f,g){return new A.dF(a,b,c,d,e,f,g)},
mp(a){if(a==="http")return 80
if(a==="https")return 443
return 0},
cp(a,b,c){throw A.c(A.R(c,a,b))},
kL(a,b){if(a!=null&&a===A.mp(b))return null
return a},
pG(a,b,c,d){var s,r,q,p,o,n,m,l
if(b===c)return""
if(a.charCodeAt(b)===91){s=c-1
if(a.charCodeAt(s)!==93)A.cp(a,b,"Missing end `]` to match `[` in host")
r=b+1
q=""
if(a.charCodeAt(r)!==118){p=A.pE(a,r,s)
if(p<s){o=p+1
q=A.mv(a,B.b.G(a,"25",o)?p+3:o,s,"%25")}s=p}n=A.p7(a,r,s)
m=B.b.p(a,r,s)
return"["+(n?m.toLowerCase():m)+q+"]"}for(l=b;l<c;++l)if(a.charCodeAt(l)===58){s=B.b.aB(a,"%",b)
s=s>=b&&s<c?s:c
if(s<c){o=s+1
q=A.mv(a,B.b.G(a,"25",o)?s+3:o,c,"%25")}else q=""
A.ma(a,b,s)
return"["+B.b.p(a,b,s)+q+"]"}return A.pL(a,b,c)},
pE(a,b,c){var s=B.b.aB(a,"%",b)
return s>=b&&s<c?s:c},
mv(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i=d!==""?new A.X(d):null
for(s=b,r=s,q=!0;s<c;){p=a.charCodeAt(s)
if(p===37){o=A.kN(a,s,!0)
n=o==null
if(n&&q){s+=3
continue}if(i==null)i=new A.X("")
m=i.a+=B.b.p(a,r,s)
if(n)o=B.b.p(a,s,s+3)
else if(o==="%")A.cp(a,s,"ZoneID should not contain % anymore")
i.a=m+o
s+=3
r=s
q=!0}else if(p<127&&(u.f.charCodeAt(p)&1)!==0){if(q&&65<=p&&90>=p){if(i==null)i=new A.X("")
if(r<s){i.a+=B.b.p(a,r,s)
r=s}q=!1}++s}else{l=1
if((p&64512)===55296&&s+1<c){k=a.charCodeAt(s+1)
if((k&64512)===56320){p=65536+((p&1023)<<10)+(k&1023)
l=2}}j=B.b.p(a,r,s)
if(i==null){i=new A.X("")
n=i}else n=i
n.a+=j
m=A.kK(p)
n.a+=m
s+=l
r=s}}if(i==null)return B.b.p(a,b,c)
if(r<c){j=B.b.p(a,r,c)
i.a+=j}n=i.a
return n.charCodeAt(0)==0?n:n},
pL(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h=u.f
for(s=b,r=s,q=null,p=!0;s<c;){o=a.charCodeAt(s)
if(o===37){n=A.kN(a,s,!0)
m=n==null
if(m&&p){s+=3
continue}if(q==null)q=new A.X("")
l=B.b.p(a,r,s)
if(!p)l=l.toLowerCase()
k=q.a+=l
j=3
if(m)n=B.b.p(a,s,s+3)
else if(n==="%"){n="%25"
j=1}q.a=k+n
s+=j
r=s
p=!0}else if(o<127&&(h.charCodeAt(o)&32)!==0){if(p&&65<=o&&90>=o){if(q==null)q=new A.X("")
if(r<s){q.a+=B.b.p(a,r,s)
r=s}p=!1}++s}else if(o<=93&&(h.charCodeAt(o)&1024)!==0)A.cp(a,s,"Invalid character")
else{j=1
if((o&64512)===55296&&s+1<c){i=a.charCodeAt(s+1)
if((i&64512)===56320){o=65536+((o&1023)<<10)+(i&1023)
j=2}}l=B.b.p(a,r,s)
if(!p)l=l.toLowerCase()
if(q==null){q=new A.X("")
m=q}else m=q
m.a+=l
k=A.kK(o)
m.a+=k
s+=j
r=s}}if(q==null)return B.b.p(a,b,c)
if(r<c){l=B.b.p(a,r,c)
if(!p)l=l.toLowerCase()
q.a+=l}m=q.a
return m.charCodeAt(0)==0?m:m},
kM(a,b,c){var s,r,q
if(b===c)return""
if(!A.mr(a.charCodeAt(b)))A.cp(a,b,"Scheme not starting with alphabetic character")
for(s=b,r=!1;s<c;++s){q=a.charCodeAt(s)
if(!(q<128&&(u.f.charCodeAt(q)&8)!==0))A.cp(a,s,"Illegal scheme character")
if(65<=q&&q<=90)r=!0}a=B.b.p(a,b,c)
return A.pD(r?a.toLowerCase():a)},
pD(a){if(a==="http")return"http"
if(a==="file")return"file"
if(a==="https")return"https"
if(a==="package")return"package"
return a},
pJ(a,b,c){return A.dG(a,b,c,16,!1,!1)},
pH(a,b,c,d,e,f){var s,r=e==="file",q=r||f
if(a==null)return r?"/":""
else s=A.dG(a,b,c,128,!0,!0)
if(s.length===0){if(r)return"/"}else if(q&&!B.b.D(s,"/"))s="/"+s
return A.pK(s,e,f)},
pK(a,b,c){var s=b.length===0
if(s&&!c&&!B.b.D(a,"/")&&!B.b.D(a,"\\"))return A.mu(a,!s||c)
return A.cq(a)},
pI(a,b,c,d){if(a!=null)return A.dG(a,b,c,256,!0,!1)
return null},
pF(a,b,c){return A.dG(a,b,c,256,!0,!1)},
kN(a,b,c){var s,r,q,p,o,n=b+2
if(n>=a.length)return"%"
s=a.charCodeAt(b+1)
r=a.charCodeAt(n)
q=A.jt(s)
p=A.jt(r)
if(q<0||p<0)return"%"
o=q*16+p
if(o<127&&(u.f.charCodeAt(o)&1)!==0)return A.o(c&&65<=o&&90>=o?(o|32)>>>0:o)
if(s>=97||r>=97)return B.b.p(a,b,b+3).toUpperCase()
return null},
kK(a){var s,r,q,p,o,n="0123456789ABCDEF"
if(a<=127){s=new Uint8Array(3)
s[0]=37
s[1]=n.charCodeAt(a>>>4)
s[2]=n.charCodeAt(a&15)}else{if(a>2047)if(a>65535){r=240
q=4}else{r=224
q=3}else{r=192
q=2}s=new Uint8Array(3*q)
for(p=0;--q,q>=0;r=128){o=B.a.bO(a,6*q)&63|r
s[p]=37
s[p+1]=n.charCodeAt(o>>>4)
s[p+2]=n.charCodeAt(o&15)
p+=3}}return A.hE(s,0,null)},
dG(a,b,c,d,e,f){var s=A.mt(a,b,c,d,e,f)
return s==null?B.b.p(a,b,c):s},
mt(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k,j=null,i=u.f
for(s=!e,r=b,q=r,p=j;r<c;){o=a.charCodeAt(r)
if(o<127&&(i.charCodeAt(o)&d)!==0)++r
else{n=1
if(o===37){m=A.kN(a,r,!1)
if(m==null){r+=3
continue}if("%"===m)m="%25"
else n=3}else if(o===92&&f)m="/"
else if(s&&o<=93&&(i.charCodeAt(o)&1024)!==0){A.cp(a,r,"Invalid character")
n=j
m=n}else{if((o&64512)===55296){l=r+1
if(l<c){k=a.charCodeAt(l)
if((k&64512)===56320){o=65536+((o&1023)<<10)+(k&1023)
n=2}}}m=A.kK(o)}if(p==null){p=new A.X("")
l=p}else l=p
l.a=(l.a+=B.b.p(a,q,r))+m
r+=n
q=r}}if(p==null)return j
if(q<c){s=B.b.p(a,q,c)
p.a+=s}s=p.a
return s.charCodeAt(0)==0?s:s},
ms(a){if(B.b.D(a,"."))return!0
return B.b.U(a,"/.")!==-1},
cq(a){var s,r,q,p,o,n
if(!A.ms(a))return a
s=A.b([],t.s)
for(r=a.split("/"),q=r.length,p=!1,o=0;o<q;++o){n=r[o]
if(n===".."){if(s.length!==0){s.pop()
if(s.length===0)s.push("")}p=!0}else{p="."===n
if(!p)s.push(n)}}if(p)s.push("")
return B.c.N(s,"/")},
mu(a,b){var s,r,q,p,o,n
if(!A.ms(a))return!b?A.mq(a):a
s=A.b([],t.s)
for(r=a.split("/"),q=r.length,p=!1,o=0;o<q;++o){n=r[o]
if(".."===n){if(s.length!==0&&B.c.gaY(s)!=="..")s.pop()
else s.push("..")
p=!0}else{p="."===n
if(!p)s.push(n.length===0&&s.length===0?"./":n)}}if(s.length===0)return"./"
if(p)s.push("")
if(!b)s[0]=A.mq(s[0])
return B.c.N(s,"/")},
mq(a){var s,r,q=a.length
if(q>=2&&A.mr(a.charCodeAt(0)))for(s=1;s<q;++s){r=a.charCodeAt(s)
if(r===58)return B.b.p(a,0,s)+"%3A"+B.b.O(a,s+1)
if(r>127||(u.f.charCodeAt(r)&8)===0)break}return a},
pM(a,b){if(a.eT("package")&&a.c==null)return A.mZ(b,0,b.length)
return-1},
mr(a){var s=a|32
return 97<=s&&s<=122},
m9(a,b,c){var s,r,q,p,o,n,m,l,k="Invalid MIME type",j=A.b([b-1],t.t)
for(s=a.length,r=b,q=-1,p=null;r<s;++r){p=a.charCodeAt(r)
if(p===44||p===59)break
if(p===47){if(q<0){q=r
continue}throw A.c(A.R(k,a,r))}}if(q<0&&r>b)throw A.c(A.R(k,a,r))
while(p!==44){j.push(r);++r
for(o=-1;r<s;++r){p=a.charCodeAt(r)
if(p===61){if(o<0)o=r}else if(p===59||p===44)break}if(o>=0)j.push(o)
else{n=B.c.gaY(j)
if(p!==44||r!==n+7||!B.b.G(a,"base64",n+1))throw A.c(A.R("Expecting '='",a,r))
break}}j.push(r)
m=r+1
if((j.length&1)===1)a=B.aG.f1(a,m,s)
else{l=A.mt(a,m,s,256,!0,!1)
if(l!=null)a=B.b.aD(a,m,s,l)}return new A.hL(a,j,c)},
mW(a,b,c,d,e){var s,r,q
for(s=b;s<c;++s){r=a.charCodeAt(s)^96
if(r>95)r=31
q='\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\xe1\xe1\xe1\x01\xe1\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\xe1\xe3\xe1\xe1\x01\xe1\x01\xe1\xcd\x01\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x0e\x03\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01"\x01\xe1\x01\xe1\xac\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\xe1\xe1\xe1\x01\xe1\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\xe1\xea\xe1\xe1\x01\xe1\x01\xe1\xcd\x01\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x01\n\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01"\x01\xe1\x01\xe1\xac\xeb\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\xeb\xeb\xeb\x8b\xeb\xeb\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\xeb\x83\xeb\xeb\x8b\xeb\x8b\xeb\xcd\x8b\xeb\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x92\x83\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\xeb\x8b\xeb\x8b\xeb\xac\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xeb\xeb\v\xeb\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xebD\xeb\xeb\v\xeb\v\xeb\xcd\v\xeb\v\v\v\v\v\v\v\v\x12D\v\v\v\v\v\v\v\v\v\v\xeb\v\xeb\v\xeb\xac\xe5\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\xe5\xe5\xe5\x05\xe5D\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe8\x8a\xe5\xe5\x05\xe5\x05\xe5\xcd\x05\xe5\x05\x05\x05\x05\x05\x05\x05\x05\x05\x8a\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05f\x05\xe5\x05\xe5\xac\xe5\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\xe5\xe5\xe5\x05\xe5D\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\x8a\xe5\xe5\x05\xe5\x05\xe5\xcd\x05\xe5\x05\x05\x05\x05\x05\x05\x05\x05\x05\x8a\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05f\x05\xe5\x05\xe5\xac\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7D\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\x8a\xe7\xe7\xe7\xe7\xe7\xe7\xcd\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\x8a\xe7\x07\x07\x07\x07\x07\x07\x07\x07\x07\xe7\xe7\xe7\xe7\xe7\xac\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7D\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\x8a\xe7\xe7\xe7\xe7\xe7\xe7\xcd\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\x8a\x07\x07\x07\x07\x07\x07\x07\x07\x07\x07\xe7\xe7\xe7\xe7\xe7\xac\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\x05\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xeb\xeb\v\xeb\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xea\xeb\xeb\v\xeb\v\xeb\xcd\v\xeb\v\v\v\v\v\v\v\v\x10\xea\v\v\v\v\v\v\v\v\v\v\xeb\v\xeb\v\xeb\xac\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xeb\xeb\v\xeb\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xea\xeb\xeb\v\xeb\v\xeb\xcd\v\xeb\v\v\v\v\v\v\v\v\x12\n\v\v\v\v\v\v\v\v\v\v\xeb\v\xeb\v\xeb\xac\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xeb\xeb\v\xeb\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xea\xeb\xeb\v\xeb\v\xeb\xcd\v\xeb\v\v\v\v\v\v\v\v\v\n\v\v\v\v\v\v\v\v\v\v\xeb\v\xeb\v\xeb\xac\xec\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\xec\xec\xec\f\xec\xec\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\xec\xec\xec\xec\f\xec\f\xec\xcd\f\xec\f\f\f\f\f\f\f\f\f\xec\f\f\f\f\f\f\f\f\f\f\xec\f\xec\f\xec\f\xed\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\xed\xed\xed\r\xed\xed\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\xed\xed\xed\xed\r\xed\r\xed\xed\r\xed\r\r\r\r\r\r\r\r\r\xed\r\r\r\r\r\r\r\r\r\r\xed\r\xed\r\xed\r\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\xe1\xe1\xe1\x01\xe1\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\xe1\xea\xe1\xe1\x01\xe1\x01\xe1\xcd\x01\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x0f\xea\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01"\x01\xe1\x01\xe1\xac\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\xe1\xe1\xe1\x01\xe1\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\xe1\xe9\xe1\xe1\x01\xe1\x01\xe1\xcd\x01\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x01\t\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01"\x01\xe1\x01\xe1\xac\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xeb\xeb\v\xeb\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xea\xeb\xeb\v\xeb\v\xeb\xcd\v\xeb\v\v\v\v\v\v\v\v\x11\xea\v\v\v\v\v\v\v\v\v\v\xeb\v\xeb\v\xeb\xac\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xeb\xeb\v\xeb\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xe9\xeb\xeb\v\xeb\v\xeb\xcd\v\xeb\v\v\v\v\v\v\v\v\v\t\v\v\v\v\v\v\v\v\v\v\xeb\v\xeb\v\xeb\xac\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xeb\xeb\v\xeb\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xea\xeb\xeb\v\xeb\v\xeb\xcd\v\xeb\v\v\v\v\v\v\v\v\x13\xea\v\v\v\v\v\v\v\v\v\v\xeb\v\xeb\v\xeb\xac\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xeb\xeb\v\xeb\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xea\xeb\xeb\v\xeb\v\xeb\xcd\v\xeb\v\v\v\v\v\v\v\v\v\xea\v\v\v\v\v\v\v\v\v\v\xeb\v\xeb\v\xeb\xac\xf5\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\x15\xf5\x15\x15\xf5\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\xf5\xf5\xf5\xf5\xf5\xf5'.charCodeAt(d*96+r)
d=q&31
e[q>>>5]=s}return d},
mh(a){if(a.b===7&&B.b.D(a.a,"package")&&a.c<=0)return A.mZ(a.a,a.e,a.f)
return-1},
mZ(a,b,c){var s,r,q
for(s=b,r=0;s<c;++s){q=a.charCodeAt(s)
if(q===47)return r!==0?s:-1
if(q===37||q===58)return-1
r|=q^46}return-1},
q3(a,b,c){var s,r,q,p,o,n
for(s=a.length,r=0,q=0;q<s;++q){p=b.charCodeAt(c+q)
o=a.charCodeAt(q)^p
if(o!==0){if(o===32){n=p|o
if(97<=n&&n<=122){r=32
continue}}return-1}}return r},
fC:function fC(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
bq:function bq(a,b,c){this.a=a
this.b=b
this.c=c},
b8:function b8(a){this.a=a},
i4:function i4(){},
A:function A(){},
dR:function dR(a){this.a=a},
aY:function aY(){},
ar:function ar(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
cd:function cd(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
e5:function e5(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
dg:function dg(a){this.a=a},
eu:function eu(a){this.a=a},
bf:function bf(a){this.a=a},
dZ:function dZ(a){this.a=a},
ej:function ej(){},
dd:function dd(){},
i5:function i5(a){this.a=a},
as:function as(a,b,c){this.a=a
this.b=b
this.c=c},
e:function e(){},
a8:function a8(a,b,c){this.a=a
this.b=b
this.$ti=c},
N:function N(){},
k:function k(){},
eX:function eX(){},
hy:function hy(){this.b=this.a=0},
X:function X(a){this.a=a},
hM:function hM(a){this.a=a},
dF:function dF(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.y=_.w=$},
hL:function hL(a,b,c){this.a=a
this.b=b
this.c=c},
ai:function ai(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=null},
eG:function eG(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.y=_.w=$},
h3:function h3(a){this.a=a},
q2(a,b,c){if(c>=1)return a.$1(b)
return a.$0()},
nd(a,b){var s=new A.p($.t,b.h("p<0>")),r=new A.di(s,b.h("di<0>"))
a.then(A.cv(new A.jN(r),1),A.cv(new A.jO(r),1))
return s},
jN:function jN(a){this.a=a},
jO:function jO(a){this.a=a},
na(a,b){return Math.max(a,b)},
eK:function eK(){},
hp(a){var s,r,q=a.toLowerCase()
for(s=0;s<6;++s){r=B.a7[s]
if(r.c===q)return r}return null},
kD(a){var s=A.m2(a)
return s==null?A.an(A.R("not a square",a,null)):s},
m2(a){var s,r
if(a.length!==2)return null
s=a.charCodeAt(0)-97
r=a.charCodeAt(1)-49
return s<0||s>7||r<0||r>7?null:r*8+s},
eq(a){return"abcdefgh"[a&7]+"12345678"[B.a.i(a,3)]},
oH(a,b,c){return new A.T(a,c,b)},
bG:function bG(a,b){this.a=a
this.b=b},
a3:function a3(a,b,c){this.c=a
this.a=b
this.b=c},
cF:function cF(a,b){this.a=a
this.b=b},
T:function T(a,b,c){this.a=a
this.b=b
this.c=c},
h0:function h0(){},
aH:function aH(a,b,c){this.b=a
this.c=b
this.a=c},
d7:function d7(a){this.a=a},
aP:function aP(a){this.a=a},
aQ:function aQ(a,b){this.a=a
this.b=b},
bB:function bB(a){this.a=a},
bs:function bs(a,b){this.a=a
this.b=b},
h8:function h8(a){this.a=a},
j_(a){var s,r,q,p,o,n,m,l,k,j,i,h=A.b([],t.p)
for(s=a.length,r=t.t,q=0;q<64;++q){p=A.b([],r)
for(o=q&7,n=q>>>3,m=0;m<s;++m){l=a[m]
k=l.a
j=l.b
l=o+k
i=n+j
if(l>=0&&l<8&&i>=0&&i<8)p.push(q+k+8*j)}h.push(p)}return h},
mQ(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=A.b([],t.o)
for(s=t.t,r=t.p,q=0;q<64;++q){p=A.b([],r)
for(o=q&7,n=q>>>3,m=0;m<4;++m){l=a[m]
k=l.a
j=l.b
l=A.b([],s)
i=k+8*j
h=1
for(;;){g=o+h*k
f=n+h*j
if(!(g>=0&&g<8&&f>=0&&f<8))break
l.push(q+h*i);++h}p.push(l)}e.push(p)}return e},
rf(a,b,c,d,e){var s,r,q,p,o,n
A:{if(B.k===b){B.c.X($.kg()[a.a][c],e)
break A}if(B.w===b){B.c.X($.lh()[c],e)
break A}if(B.l===b){B.c.X($.lg()[c],e)
break A}if(B.t===b||B.m===b||B.x===b){s=A.b([],t.dB)
if(b!==B.t)s.push($.li())
if(b!==B.m)s.push($.lf())
r=s.length
q=0
for(;q<s.length;s.length===r||(0,A.r)(s),++q)for(p=J.a2(s[q][c]);p.j();)for(o=J.a2(p.gn());o.j();){n=o.gn()
e.$1(n)
if(d.$1(n))break}}}},
rF(a,b){var s,r,q,p,o,n,m,l,k=a&7,j=(b&7)-k,i=B.a.i(b,3),h=B.a.i(a,3),g=i-h
if(a!==b)s=j!==0&&g!==0&&Math.abs(j)!==Math.abs(g)
else s=!0
r=s?null:new A.d(B.a.gaG(j),B.a.gaG(g))
if(r==null)return B.y
j=r.a
g=r.b
q=A.b([a],t.t)
for(s=j+8*g,p=0;p<2;++p){o=B.bz[p]
n=o
for(;;){m=k+n*j
l=h+n*g
if(!(m>=0&&m<8&&l>=0&&l<8))break
q.push(a+n*s)
n+=o}}return A.bH(q)},
lo(a){return new A.cA(a)},
o0(a){var s=a.a===B.i?8:0,r=a.c?16:0
return 1+a.b.a+s+r},
lp(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=new Uint8Array(64),d=a.split("/")
if(d.length!==8)throw A.c(B.M)
for(s=0;s<8;++s){for(r=(7-s)*8,q=0,p=0;o=d[s],n=o.length,p<n;++p){m=o[p]
l=A.bC(m,null)
if(l!=null){q+=l
continue}k=m.length===1?A.hp(m):null
if(k==null)j=null
else j=new A.T(m===m.toUpperCase()?B.e:B.i,k,!1)
if(j==null||q>7)throw A.c(B.M)
i=p+1
h=i<n&&o[i]==="~"
if(h)p=i
g=q+1
if(h){o=j.a
n=j.b
o=new A.T(o,n,!0)}else o=j
n=o.a===B.i?8:0
f=o.c?16:0
e[r+q]=1+o.b.a+n+f
q=g}if(q!==8)throw A.c(B.M)}return A.lo(e)},
cA:function cA(a){var _=this
_.a=a
_.w=_.r=_.f=_.c=_.b=$},
fk:function fk(){},
fi:function fi(a){this.a=a},
fl:function fl(a,b){this.a=a
this.b=b},
fh:function fh(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
fg:function fg(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
fj:function fj(a){this.a=a},
o8(a,b,c){return new A.bY(b,c,a)},
oY(a,b,c,d,e,f){return new A.db(a,f,b,c,e,d)},
oZ(a){var s,r,q,p,o,n,m,l,k,j,i=B.b.ck(B.b.a1(a),A.D("[\\s_]+",!0))
if(i.length>6)throw A.c(B.aR)
s=new A.hv(i)
r=A.lp(i[0])
q=s.$2(1,"w")
A:{if("w"===q){p=B.e
break A}if("b"===q){p=B.i
break A}p=A.an(B.aS)}o=A.p_(r,s.$2(2,"-"))
n=s.$2(3,"-")
m=n==="-"
l=m?null:A.m2(n)
if(!m&&l==null)throw A.c(B.aU)
k=A.bC(s.$2(4,"0"),null)
j=A.bC(s.$2(5,"1"),null)
if(k==null)throw A.c(B.aV)
if(j==null)throw A.c(B.aW)
return new A.db(r,p,o,l,k,j<1?1:j)},
p_(a,b){var s,r,q,p,o,n,m,l,k,j,i,h
if(b==="-")return B.y
s=A.b([],t.t)
for(r=b.split(""),q=r.length,p=0;p<q;++p){o=r[p]
n=o.toLowerCase()
m=o===n?B.i:B.e
l=m===B.e?0:7
k=B.b.U("abcdefgh",n)
if(k>=0)s.push(l*8+k)
else{j=n==="k"
if(j||n==="q"){i=A.kC(a,m,j)
if(i==null){j=j?7:0
h=l*8+j
j=h}else j=i
s.push(j)}else throw A.c(B.aT)}}return A.bH(s)},
kC(a,b,c){var s,r,q,p,o,n,m=A.b([],t.t)
for(s=new A.aK(a.dl(b,B.m).ga3().a()),r=b===B.e;s.j();){q=s.b
p=B.a.i(q,3)
if(p===(r?0:7))m.push(q)}if(m.length===0)return null
o=c?B.c.gaY(m):B.c.gJ(m)
n=a.ap(b)
return n!=null&&B.a.i(n,3)===B.a.i(o,3)&&o>n===c?o:null},
lS(a,b,c,d,e,f){return new A.bA(a,b,c,d,e,f)},
lw(a){var s,r,q,p,o,n,m,l,k,j,i=a.a,h=i.gdi()
if(h.a===0&&h.b===0)throw A.c(B.cp)
if(B.c.ae(B.D,new A.fy(i)))throw A.c(B.ct)
h=a.b
s=i.ap(h===B.e?B.i:B.e)
s.toString
if(i.aU(s,h,null,null))throw A.c(B.cq)
if(i.gdk().ga3().ae(0,new A.fz()))throw A.c(B.cs)
s=A.b([],t.t)
for(r=new A.aK(a.c.ga3().a()),q=i.a;r.j();){p=r.b
for(o=0;o<2;++o){n=B.D[o]
m=B.a.i(p,3)
if(m===(n===B.e?0:7)){l=i.ap(n)
l.toString
l=B.a.i(l,3)===m&&J.Y($.aq()[q[p]],new A.T(n,B.m,!1))}else l=!1
if(l)s.push(p)}}k=A.bH(s)
s=i.ap(B.e)
s.toString
r=i.ap(B.i)
r.toString
j=A.lS(i,h,new A.bY(k,s&7,r&7),A.oa(a),a.e,a.f)
h=A.o9(j)
if(h)throw A.c(B.cr)
return j},
oa(a){var s,r,q,p,o=null,n=a.d
if(n==null)return o
s=a.b===B.e
r=s?8:-8
q=B.a.i(n,3)
if(q!==(s?5:2))return o
p=a.a.a
if(p[n]!==0||p[n+r]!==0)return o
p=$.aq()[p[n-r]]
return J.Y(p,new A.T(s?B.i:B.e,B.k,!1))?n:o},
o9(a){var s,r,q,p,o,n,m=a.gau(),l=m.a,k=l===0
if(k&&m.b===0)return!1
s=a.a
r=a.b
q=s.ap(r)
q.toString
p=a.d
if(p!=null){k=r===B.e
o=k?8:-8
n=p-o
r=m.b
if(A.bI(l)+A.bI(r)>1||m.gJ(0)===n)return A.bI(l)+A.bI(r)>1
l=s.gdi().d8(A.m1(n))
r=A.m1(p+o)
k=k?B.i:B.e
r=s.d3(q,k,new A.aw((l.a|r.a)>>>0,(l.b|r.b)>>>0))
return!(r.a===0&&r.b===0)}s=m.b
if(A.bI(l)+A.bI(s)<=2)if(A.bI(l)+A.bI(s)===2){r=m.gJ(0)
r.toString
if(s!==0){n=31+B.a.gd4(s)
l=n}else l=!k?B.a.gd4(l)-1:null
l.toString
q=A.rF(r,l).az(q)
l=q}else l=!1
else l=!0
return l},
bY:function bY(a,b,c){this.a=a
this.b=b
this.c=c},
db:function db(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
hv:function hv(a){this.a=a},
bA:function bA(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.x=_.w=_.r=$},
ha:function ha(a,b){this.a=a
this.b=b},
he:function he(){},
hb:function hb(){},
hc:function hc(){},
hd:function hd(){},
h9:function h9(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
hf:function hf(a,b){this.a=a
this.b=b},
fy:function fy(a){this.a=a},
fz:function fz(){},
m1(a){var s=a<32,r=s?B.a.b6(1,a):0
return new A.aw(r,s?0:B.a.b6(1,a-32))},
bH(a){var s,r,q,p,o
for(s=a.length,r=0,q=0,p=0;p<s;++p){o=a[p]
if(o<32)r=(r|B.a.b6(1,o))>>>0
else q=(q|B.a.b6(1,o-32))>>>0}return new A.aw(r,q)},
bI(a){var s,r
for(s=a,r=0;s!==0;s=(s&s-1)>>>0)++r
return r},
aw:function aw(a,b){this.a=a
this.b=b},
hw:function hw(){},
jI(a,b,c,d){return(a|b<<7|c<<14|d<<17)>>>0},
jT(a){return A.o(97+(a&7))+(B.a.i(a,4)+1)},
jS(a){return(a.charCodeAt(1)-49)*16+(a.charCodeAt(0)-97)},
bW(a){var s=B.a.i(a,14)&7,r=A.jT(a&127),q=A.jT(B.a.i(a,7)&127),p=s===0?"":" pnbrqk"[s]
return r+q+p},
hO(a,b){return A.p9(a,b)},
p9(a,b){var s,r,q,p,o={}
o.a=(625341585^b*10368889)>>>0
s=new A.hP(o)
for(r=0;r<20;++r)s.$0()
q=J.cQ(a,t.S)
for(p=0;p<a;++p)q[p]=B.d.cj(s.$0(),9)*8388608+B.d.cj(s.$0(),9)
return q},
ln(){var s,r,q=new Int8Array(128),p=new Int32Array(A.iO(B.bH)),o=new Int32Array(128),n=new Int32Array(2),m=A.b([],t.t),l=J.cQ(1024,t.g6)
for(s=0;s<1024;++s)l[s]=new A.eZ()
r=A.V(2050,null,!1,t.cD)
return new A.fe(q,p,o,n,m,l,r,new Uint8Array(2050))},
b7(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=A.ln(),c=B.b.ck(B.b.a1(a),A.D("\\s+",!0))
for(s=c[0].split(""),r=s.length,q=d.a,p=q.$flags|0,o=d.y,n=o.$flags|0,m=7,l=0,k=0;k<r;++k){j=s[k]
if(j==="/"){--m
l=0}else{i=A.D("\\d",!0)
if(i.b.test(j))l+=A.b4(j,null)
else{h=j===j.toUpperCase()?0:1
g=B.b.U("pnbrqk",j.toLowerCase())+1
f=m*16+l
p&2&&A.l(q)
q[f]=(h<<3|g)>>>0
if(g===6){n&2&&A.l(o)
o[h]=f}++l}}}s=c.length
d.b=s>1&&c[1]==="b"?1:0
e=s>2?c[2]:"-"
if(e!=="-")d.el(e)
d.r=c.length>3&&c[3]!=="-"?A.jS(c[3]):-1
if(c.length>4){s=A.bC(c[4],null)
if(s==null)s=0}else s=0
d.w=s
if(c.length>5){s=A.bC(c[5],null)
if(s==null)s=1}else s=1
d.x=s
d.z=d.eD()
return d},
lq(a){switch(a){case 0:return 4294967293
case 7:return 4294967294
case 4:return 4294967292
case 112:return 4294967287
case 119:return 4294967291
case 116:return 4294967283}return-1},
o1(a,b,c,d,e,f,g){var s,r,q,p,o
for(s=a.$flags|0,r=g>=0,q=f>=0,p=0;p<640;++p){o=b[p]+c[d+p]-c[e+p]
if(q)o-=c[f+p]
if(r)o+=c[g+p]
s&2&&A.l(a)
a[p]=o}},
kj(a,b){var s,r,q=B.a.i(b,4)*8+(b&7)
if(a===1)q=(q^56)>>>0
s=B.cb[q]
r=(q&7)>=4?1:0
return s*2+r},
cB(a,b,c,d){var s,r,q=(b&1)===1,p=B.a.i(c,3)===0,o=(c&7)-1,n=B.a.i(d,4)*8+(d&7),m=(b>>>1)*768
if(a===0){s=p?0:384
r=q?7:0
r=(m+s+o*64+((n^r)>>>0))*160
m=r}else{s=p?384:0
r=q?63:56
r=(m+s+o*64+((n^r)>>>0))*160
m=r}return m},
eZ:function eZ(){var _=this
_.c=_.b=_.a=0
_.d=-1
_.x=_.w=_.r=_.f=_.e=0
_.z=_.y=-1
_.Q=0},
hP:function hP(a){this.a=a},
fe:function fe(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.c=_.b=0
_.d=!1
_.e=b
_.f=c
_.r=-1
_.w=0
_.x=1
_.y=d
_.z=0
_.Q=e
_.as=f
_.at=0
_.ax=g
_.ay=h
_.ch=$},
o2(a){return B.c.da(B.bZ,new A.fm(a),new A.fn())},
nb(a,b,c,d){var s,r,q,p,o,n,m=b&127,l=B.a.i(b,7)&127,k=a.a,j=k[m]&7,i=B.a.i(b,17)&7
if(i===1)s=1
else s=i===2?0:k[l]&7
if(l===d&&s!==0)return 0.25
r=s===5?0.6:1
if(s===4)r*=0.85
if(s===1)r*=1.15
q=Math.abs((l&7)-(m&7))
k=l>>>4
i=m>>>4
p=k-i
o=Math.abs(p)
n=Math.max(q,o)
if(j===2)r*=1.3
else if(j!==6&&q===o&&n>=3)r*=1.35
else if(n>=5)r*=1.2
else if(n===1)r*=0.8
if((a.b===0?p:i-k)<0)r*=1.25
return m===c||l===c?r*0.55:r},
r3(b8,b9,c0,c1,c2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7=A.b7(b9)
for(s=c0.$ti,r=new A.v(c0,c0.gm(0),s.h("v<m.E>")),q=b7.ay,p=q.$flags|0,s=s.h("m.E"),o=b7.a,n=-1,m=-1;r.j();){l=r.d
k=b7.a_(l==null?s.a(l):l)
if(k==null)return null
n=B.a.i(k,7)&127
m=(B.a.i(k,17)&7)!==2&&o[n]!==0?n:-1
b7.H(k)
b7.at=0
p&2&&A.l(q)
q[0]=0
q[1]=0}j=b7.S()
s=j.length
if(s===0)return null
if(s===1)return A.bW(B.c.gJ(j))
s=b8.e
if(s>0){r=A.bE(!1,18)
q=c2==null?s:c2
return A.bW(r.Y(b7,new A.aI(b8.b,0,Math.min(s,q))).a)}s=t.S
i=new A.j3(b8,A.S(s,t.i),B.n)
h=A.bE(!1,16)
r=t.t
g=A.b([],r)
f=B.d.E(B.d.M((b8.a-700)/10,0,60))
q=b7.b
p=b7.c
e=q===0?p&3:p&12
d=b7.aA()
c=A.b([],r)
for(r=j.length,q=b8.b,p=q>=4,--q,l=b8.d>0,b=!d,a=e!==0,a0=-f,a1=0;a2=j.length,a1<a2;j.length===r||(0,A.r)(j),++a1){k=j[a1]
a2=B.a.i(k,17)&7
if(a2!==1)a3=a2!==2&&o[B.a.i(k,7)&127]!==0
else a3=!0
b7.H(k)
a4=b7.aA()
b7.V()
if(b)a5=(a3||a4)&&i.$2(k,A.nb(b7,k,n,m))
else a5=!1
if(a5)continue
if((o[k&127]&7)===6&&a&&b)a6=a2===2?f:a0
else a6=0
b7.H(k)
h.at=A.c5(s)
if(l){a7=B.a.i(k,7)&127
a8=b7.S()
a2=A.c5(s)
for(a5=a8.length,a9=0;b0=a8.length,a9<b0;a8.length===a5||(0,A.r)(a8),++a9){b1=a8[a9]
if(i.$2(b1,A.nb(b7,b1,n,a3?a7:-1)))a2.a4(0,b1)}if(a2.a<b0)h.at=a2}a2=Math.max(1,q)
a2=h.Y(b7,new A.aI(a2,p?25e3:6e4,1073741824)).b
a5=Math.abs(a2)>29500?0:a6
g.push(-a2+a5)
b7.V()
c.push(k)}if(c.length===0)return A.bW(j[B.n.dh(a2)])
b2=B.c.aC(g,B.a_)
s=b8.c
if(s===0)return A.bW(c[B.c.U(g,b2)])
b3=s/$.nM()
s=A.b([],t.n)
for(r=g.length,a1=0;a1<g.length;g.length===r||(0,A.r)(g),++a1)s.push(Math.exp(-Math.min(2000,b2-g[a1])/b3))
b4=B.n.aM()*B.c.aC(s,new A.j2())
for(r=c.length,b5=0;b5<r;++b5){b4-=s[b5]
if(b4<=0){s=c[b5]
b6=B.a.i(s,14)&7
r=s&127
q=A.o(97+(r&7))
s=B.a.i(s,7)&127
p=A.o(97+(s&7))
o=b6===0?"":" pnbrqk"[b6]
return q+((r>>>4)+1)+(p+((s>>>4)+1))+o}}return A.bW(c[B.c.U(g,b2)])},
F:function F(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
fm:function fm(a){this.a=a},
fn:function fn(){},
j3:function j3(a,b,c){this.a=a
this.b=b
this.c=c},
j2:function j2(){},
o5(a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0={},a1=A.kn(a3),a2=new A.fp(a1)
if(A.hE(B.v.cm(a3,0,4),0,null)!=="CHSB"||!J.Y(a2.$1(0),1))throw A.c(B.aY)
s=a2.$1(1)
r=a2.$1(2)
q=a2.$1(3)
p=a2.$1(4)
o=a2.$1(5)
a0.a=28
n=new A.fq(a0,a1)
m=n.$2(5,q)
l=n.$2(9*o,s)
k=A.b([],t.gr)
for(j=9*s,i=s+q,h=2*s,g=t.a,f=0;f<r;++f){e=n.$2(j,s)
d=n.$2(j,s)
c=B.a.v(s,4)
k.push(A.b([e,d,n.$2(i,c),n.$2(c,h)],g))}j=n.$2(s,p)
i=n.$2(s,p)
h=n.$2(s,8)
g=n.$2(512+q,64)
e=n.$2(64,3)
d=n.$2(64,8)
c=B.a.v(64*s,4)*4
b=new Float32Array(c)
a=new Float32Array(c)
return new A.dU(s,q,p,o,m,l,j,i,h,g,e,d,k,new A.au(b),new A.au(a),new A.au(new Float32Array(c)))},
o7(a){var s,r,q
for(s=a.length,r=a.$flags|0,q=0;q<s;++q)if(a[q]<0){r&2&&A.l(a)
a[q]=0}},
fr(a,b,c,d,e,f){var s,r,q,p,o
for(s=a.$flags|0,r=0;r<e;++r){q=b+r
p=a[q]
o=c[d+r]
s&2&&A.l(a)
a[q]=p+o*f}},
cE(a){return A.o7(J.z(a.gu(0),0,null))},
cD(a,b){var s,r,q,p=a.c*4,o=new A.au(new Float32Array(p)),n=J.z(o.gu(0),0,null),m=a.e
B.h.ak(n,0,J.z(m.gu(m),0,null))
m=a.d
s=J.z(m.gu(m),0,null)
for(m=a.a,r=0;r<m;++r){q=b[r]
if(q!==0)A.fr(n,0,s,r*p,p,q)}return o},
kk(a,b,c,d){return A.o6(a,b,c,J.z(d.gu(0),0,null))},
o6(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i,h,g=a.d,f=J.z(g.gu(g),0,null),e=a.c*4
g=a.e
s=J.z(g.gu(g),0,null)
for(r=0;r<64;++r)B.h.ak(d,r*e,s)
for(r=0;r<64;++r){q=r>>>3
p=r&7
for(g=p===7,o=q===7,n=r*c,m=0;m<c;++m){l=b[n+m]
if(l===0)continue
k=o?0:-1
for(;;){if(!(k<=1&&q-k>=0))break
j=g?0:-1
i=(q-k)*8+p;++k
h=k*3
for(;;){if(!(j<=1&&p-j>=0))break
A.fr(d,(i-j)*e,f,((h+j+1)*c+m)*e,e,l);++j}}}}},
kl(a,b,c){var s,r,q,p,o,n=a.c,m=a.d,l=new A.au(new Float32Array(64*n*4)),k=J.z(l.gu(0),0,null),j=J.z(m.gu(m),0,null),i=a.e,h=J.z(i.gu(i),0,null)
for(i=n*4,s=0;s<64;++s){r=s*n*4
B.h.ak(k,r,h)
for(q=s*c,p=0;p<c;++p){o=b[q+p]
if(o!==0)A.fr(k,r,j,p*n*4,i,o)}}return l},
km(a,b){var s,r,q,p,o=a[0]
for(s=1;s<b;++s)o=Math.max(o,a[s])
r=new Float64Array(b)
for(q=0,s=0;s<b;++s){p=Math.exp(a[s]-o)
r[s]=p
q+=p}for(s=0;s<b;++s)r[s]=r[s]/q
return r},
lv(a){var s,r=B.a.i(a,7)&127
if((B.a.i(a,17)&7)!==2)return r
s=(r&7)>(a&7)?6:2
return(r>>>4)*16+s},
fo:function fo(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.d=c
_.e=d
_.f=e},
bP:function bP(a,b,c,d){var _=this
_.a=a
_.c=b
_.d=c
_.e=d},
dU:function dU(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.z=k
_.Q=l
_.as=m
_.at=n
_.ax=o
_.ay=p},
fp:function fp(a){this.a=a},
fq:function fq(a,b){this.a=a
this.b=b},
fv:function fv(a,b,c){this.a=a
this.b=b
this.c=c},
ft:function ft(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
fs:function fs(){},
fu:function fu(a){this.a=a},
fw:function fw(a){this.a=a},
oo(a){return B.c.da(B.r,new A.fM(a),new A.fN())},
on(a){var s,r,q,p,o=B.a.M(a,B.c.gJ(B.r).a,B.c.gaY(B.r).a),n=Math.min(B.c.eY(B.r,new A.fK(o)),15),m=B.r[n],l=B.r[n+1],k=m.a,j=(o-k)/(l.a-k)
k=new A.fL(j)
s=j<0.5?m:l
r=J.nY(k.$2(m.b,l.b))
q=k.$2(m.c,l.c)
p=m.d
k=p===0||l.d===0?s.d:k.$2(p,l.d)
return new A.C(o,r,q,k,s.e)},
n6(c7,c8,c9,d0,d1,d2,d3,d4,d5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5=null,c6=A.b7(c9)
for(s=d0.a,r=J.L(s),q=c6.ay,p=q.$flags|0,o=d0.$ti.y[1],n=c6.a,m=c6.e,l=c6.f,k=c6.y,j=c6.Q,i=c5,h=0,g=0,f=0,e=0;e<r.gm(s);++e,f=g,g=h,h=d){d=c6.a_(o.a(r.k(s,e)))
if(d==null)return c5
if(e===r.gm(s)-1){c=A.ln()
B.u.ak(c.a,0,n)
c.b=c6.b
c.c=c6.c
c.d=c6.d
B.F.ak(c.e,0,m)
B.F.ak(c.f,0,l)
c.r=c6.r
c.w=c6.w
c.x=c6.x
b=c.y
a=k[0]
b.$flags&2&&A.l(b)
b[0]=a
b[1]=k[1]
c.z=c6.z
B.c.ao(c.Q,j)
i=c}c6.H(d)
c6.at=0
p&2&&A.l(q)
q[0]=0
q[1]=0}a0=c6.S()
if(a0.length===0)return c5
if(i!=null){a1=c7.bX(i,c8.b,g,f,d3)
e=B.c.U(a1.a,h)
a2=e<0?0:a1.b[e]}else a2=c5
a3=c7.bX(c6,c8.b,h,g,d3)
if(a0.length===1)return new A.br(A.bW(B.c.gJ(a0)),1,a3.e+a3.d/2,0.1,0,a2)
if(c9===u.c&&d4!==B.z){a4=A.rV(d4,d0,B.n)
if(a4!=null&&c6.a_(a4)!=null)return new A.br(a4,1,a3.e+a3.d/2,0.1+0.3*B.n.aM(),0,a2)}a5=c8.d
s=a5>0
a6=s&&a5<=40
r=a3.b
a7=B.c.gJ(r)
a8=a7*(a6?0.005:0.02)
a9=a6?0.99:0.97
q=t.t
b0=A.b([],q)
b1=A.b([],t.n)
p=a3.a
o=1/c8.c
b2=0
e=0
for(;;){if(!(e<p.length&&b0.length<14))break
b3=r[e]
if(e>0)m=b3<a8||b2>a9
else m=!1
if(m)break
b2+=b3
b0.push(p[e])
b1.push(Math.pow(b3,o));++e}if(d4!==B.z)for(e=0;e<b0.length;++e)b1[e]=b1[e]*Math.exp(A.rU(c6,b0[e],d4))
for(m=d1.gav(),m=m.gq(m);m.j();){l=m.gn()
d=c6.a_(l.a)
if(d==null)continue
e=B.c.U(b0,d)
if(e<0){e=b0.length
b0.push(d)
b1.push(Math.pow(r[B.c.U(p,d)],o))}b1[e]=b1[e]*Math.exp(l.b)}if(s){for(b4=0,e=0;e<64;++e){b5=n[(e>>>3)*16+(e&7)]&7
if(b5!==0&&b5!==1&&b5!==6)++b4}b6=b4<=4
s=c8.e
o=b6&&s>1?1:0
if(b6)a5*=0.7
b7=A.bE(!1,16)
n=d5==null?4000:d5
b8=Math.max(10,B.a.b7(n,b0.length+1))
b9=A.b([],q)
for(q=b0.length,o=s+o-1,c0=0;c0<b0.length;b0.length===q||(0,A.r)(b0),++c0){c6.H(b0[c0])
s=Math.max(1,o)
c1=b7.Y(c6,new A.aI(s,a6?12e4:6e4,b8))
b9.push(c6.dd()&&Math.abs(c1.b)<=29500?0:-c1.b)
c6.V()}c2=B.c.aC(b9,B.a_)
for(e=0;e<b0.length;++e){s=A.mG(c2)
q=A.mG(b9[e])
b1[e]=b1[e]*Math.exp(-Math.min(s-q,3000)/a5)}}else c2=0
c3=B.n.aM()*B.c.aC(b1,new A.jv())
s=b0.length-1
c4=0
for(;;){if(c4<s){c3-=b1[c4]
q=c3>0}else q=!1
if(!q)break;++c4}return new A.br(A.bW(b0[c4]),r[B.c.U(p,b0[c4])],a3.e+a3.d/2,new A.jw(B.n,a3).$0(),c2,a2)},
mG(a){var s,r=Math.abs(a)
if(r>29500)return(a>0?1:-1)*2600
s=B.a.gaG(a)
return s*(r<=400?r:400+1100*(1-Math.exp(-(r-400)/1100)))},
rU(b2,b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=b2.b,a5=1-a4,a6=b3&127,a7=B.a.i(b3,7)&127,a8=B.a.i(b3,17)&7,a9=b2.a,b0=a9[a6]&7,b1=a8===2
if(a8===1)s=1
else s=b1?0:a9[a7]&7
a9=b2.y
r=a9[a5]
q=new A.jV()
p=b1?0:q.$2(a6,r)-q.$2(a7,r)
o=a4===0
n=o?0:7
m=(b0===2||b0===3)&&a6>>>4===n
l=A.q1(b2)
k=b2.x<=14
j=A.iW(b2,a4)
i=A.mF(b2,a4)
h=A.mP(b2)
b2.H(b3)
g=b2.aA()
f=A.iW(b2,a4)-j
e=A.mF(b2,a4)
d=s===5
c=d?0:A.mP(b2)-h
b=!b1
if(b&&b2.L(a7,a5)){a=B.q[b0]
a0=a-(s===0?0:B.q[s])>=2}else a0=!1
b2.V()
a=s===0
a1=!a&&s!==1&&Math.abs(B.q[s]-B.q[b0])<=1
switch(b4.a){case 0:return 0
case 1:a9=g?0.7:0
o=B.a.M(f,-3,5)
e=a0?0.9:0
a=b0!==6&&b0!==1?0.1*p:0
q=b0===1&&b&&q.$2(a7,r)<=4?0.35:0
if(a1)d=d?2.8:0.9
else d=0
return a9+0.28*o+e+a+q-1.2*c-d
case 2:a9=g?0.4:0
q=k&&m?0.7:0
o=k&&b1?0.9:0
e=k&&b0===5&&a?0.5:0
b=!1
if(k)if(b0===1){b=a7&7
b=b===0||b===7}b=b?0.8:0
a=B.a.M(f,-3,5)
a2=a0&&b2.x<=25?0.6:0
a3=b0===1&&s===1?0.3:0
d=a1&&d?0.8:0
return a9+q+o-e-b+0.18*a+a2+a3-d
case 3:if(a1)o=l>=0?1.1:0.2
else o=0
e=a1&&d&&l>=0?1:0
d=l>=0?1.2*c:0
b=a0?0.8:0
a9=b0===1&&q.$2(a7,a9[a4])<=2&&!k?0.3:0
q=b0===6&&A.qJ(b2)===0?0.6:0
a=b0===4&&A.qE(b2,a7&7)?0.4:0
return o+e+d-b-a9+q+a
case 4:d=b1?0.7:0
a2=a0?1.4:0
a=a&&!g&&b0!==1?0.3:0
b=b0===6&&b&&b2.x>10?0.35:0
a3=!1
if(b0===1)if(q.$2(a7,a9[a4])<=2){a9=a7>>>4
a9=(o?a9:7-a9)>=3}else a9=a3
else a9=a3
a9=a9?-0.7:0
q=a1&&A.iW(b2,a5)>=3?0.6:0
return-0.45*(e-i)+d-a2+a+b+a9+q}},
mP(a){var s,r,q,p,o,n,m
for(s=a.a,r=0;r<64;++r){q=(r>>>3)*16+(r&7)
if(s[q]!==5)continue
for(p=0;p<8;++p){o=B.C[p]
n=q+o
for(;;){m=(n&136)===0
if(!(m&&s[n]===0))break
n+=o}if(m&&s[n]===13)return 1}}return 0},
q1(a){var s,r,q,p,o,n
for(s=a.a,r=a.b,q=0,p=0;p<64;++p){o=s[(p>>>3)*16+(p&7)]
if(o!==0){n=o&7
q+=B.a.i(o,3)===r?B.q[n]:-B.q[n]}}return q},
qJ(a){var s,r,q
for(s=a.a,r=0,q=0;q<64;++q)if((s[(q>>>3)*16+(q&7)]&7)===5)++r
return r},
qE(a,b){var s,r
for(s=a.a,r=0;r<8;++r)if((s[r*16+b]&7)===1)return!1
return!0},
iW(a,b){var s,r,q,p=a.y[1-b]
for(s=0,r=0;r<9;++r){q=p+B.c2[r]
if((q&136)===0&&a.L(q,b))++s}return s},
mF(a,b){var s,r,q,p,o,n=a.y[b],m=b===0?16:-16,l=A.iW(a,1-b)
for(s=[m,m+1,m-1],r=a.a,q=(b<<3|1)>>>0,p=0;p<3;++p){o=n+s[p]
if((o&136)===0&&r[o]!==q)++l}return l},
rV(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h=b.a,g=J.L(h),f=(g.gm(h)&1)===0,e=A.S(t.N,t.S),d=$.nJ().k(0,a)
if(d==null)d=B.c9
s=d.length
r=b.$ti.y[1]
q=0
for(;q<d.length;d.length===s||(0,A.r)(d),++q){p=d[q]
o=p.a
n=p.b
if(o>0!==f||J.aN(n)<=g.gm(h))continue
p=J.L(n)
m=!0
l=0
for(;;){if(!(m&&l<g.gm(h)))break
m=p.k(n,l)===r.a(g.k(h,l));++l}if(m){k=p.k(n,g.gm(h))
p=e.k(0,p.k(n,g.gm(h)))
if(p==null)p=0
e.t(0,k,p+Math.abs(o))}}if(e.a===0)return null
h=e.$ti
j=c.dh(new A.aT(e,h.h("aT<2>")).aC(0,new A.jW()))
for(g=new A.ad(e,h.h("ad<1,2>")).gq(0);g.j();){i=g.d
j-=i.b
if(j<0)return i.a}return new A.Z(e,h.h("Z<1>")).gJ(0)},
qW(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=A.b7(u.c),e=A.b([],t.s)
for(s=a.split(" "),r=s.length,q=f.ay,p=q.$flags|0,o=0;o<r;++o){n=s[o]
m=A.rA(f,n)
if(m==null)throw A.c(A.R(n+' in "'+a+'"',null,null))
l=B.a.i(m,14)&7
k=m&127
j=A.o(97+(k&7))
i=B.a.i(m,7)&127
h=A.o(97+(i&7))
g=l===0?"":" pnbrqk"[l]
e.push(j+((k>>>4)+1)+(h+((i>>>4)+1))+g)
f.H(m)
f.at=0
p&2&&A.l(q)
q[0]=0
q[1]=0}return e},
rA(a,b){var s,r,q,p,o=A.D("[+#x!?]",!0),n=A.aM(b,o,""),m=a.S()
if(B.b.D(n,"O-O"))return A.oq(new A.af(m,new A.jK(n==="O-O-O"),A.a0(m).h("af<1>")))
o=n[0]
s=B.b.B("PNBRQK",o)?B.b.U("PNBRQK",o)+1:1
r=s===1?n:B.b.O(n,1)
o=r.length-2
q=A.a0(m).h("af<1>")
p=A.at(new A.af(m,new A.jL(A.jS(B.b.O(r,o)),a,s,B.b.p(r,0,o)),q),q.h("e.E"))
return p.length===1?B.c.gJ(p):null},
rE(a8,a9,b0,b1,b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=A.b7(a9),a5=A.V(9,0,!1,t.i),a6=t.S,a7=A.S(a6,t.r)
for(s=b0.a,r=J.L(s),q=a4.ay,p=q.$flags|0,o=b0.$ti.y[1],n=a9!==u.c,m=t.n,l=0,k=0,j=0,i=0;i<r.gm(s);++i,k=l,l=h){h=a4.a_(o.a(r.k(s,i)))
if(h==null)break
g=i>=6||n
f=!1
if(a4.b===0===b2)if(a4.S().length>1){f=B.a.i(h,14)&7
f=f===0||f===5}if(f){if(g)++j
e=A.b([],m)
a7.t(0,i,e)
for(d=0;d<9;++d){c=a8.bX(a4,B.E[d],l,k,b1)
b=c.b[B.c.U(c.a,h)]
e.push(b)
if(g)a5[d]=a5[d]+Math.log(Math.max(b,0.002))}}a4.H(h)
a4.at=0
p&2&&A.l(q)
q[0]=0
q[1]=0}if(j<8)return null
a=A.rw(a5,j)
s=a.a
a0=B.d.M((s-B.c.gJ(B.E))/200,0,8)
a1=B.d.R(a0)
a2=Math.min(a1+1,8)
a6=A.S(a6,a6)
for(r=new A.ad(a7,a7.$ti.h("ad<1,2>")).gq(0),q=a0-a1;r.j();){a3=r.d
p=a3.a
o=a3.b
m=J.L(o)
a6.t(0,p,B.d.E(100*(m.k(o,a1)+(m.k(o,a2)-m.k(o,a1))*q)))}return new A.c9(s,a.b,j,a6)},
rw(a,b){var s,r,q,p,o,n,m,l,k,j=A.b([],t.n)
for(s=0;s<9;++s)j.push(a[s]-Math.pow((B.E[s]-1450)/450,2)/2)
r=B.c.aC(j,B.aF)
for(q=0,p=0,o=0,s=0;s<9;++s){n=Math.exp(j[s]-r)
q+=n
m=B.E[s]
l=n*m
p+=l
o+=l*m}p/=q
k=Math.sqrt(Math.max(0,o/q-p*p))
return new A.c9(B.d.E(p/50)*50,Math.max(50,B.d.E(k/50)*50),b,B.ch)},
aE:function aE(a,b){this.a=a
this.b=b},
C:function C(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
fM:function fM(a){this.a=a},
fN:function fN(){},
fK:function fK(a){this.a=a},
fL:function fL(a){this.a=a},
br:function br(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
jw:function jw(a,b){this.a=a
this.b=b},
jv:function jv(){},
jV:function jV(){},
jW:function jW(){},
jK:function jK(a){this.a=a},
jL:function jL(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
jJ:function jJ(a){this.a=a},
c9:function c9(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
oD(a){var s={},r=A.kn(a),q=s.a=0,p=new A.h2(s,r),o=p.$1(2457600),n=p.$1(640),m=p.$1(10240),l=new Float64Array(8)
for(;q<8;++q){l[q]=r.getInt16(s.a,!0)
s.a+=2}return $.ei=new A.h1(o,n,m,l)},
h1:function h1(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.r=_.f=_.e=$},
h2:function h2(a,b){this.a=a
this.b=b},
oF(a){var s,r,q,p,o,n=a.split("\n"),m=t.s,l=A.b([],m),k=A.b([],m),j=0
for(;;){m=n.length
if(!(j<m&&B.b.a1(n[j]).length!==0))break
s=B.b.fm(n[j]).split("\t")
l.push(B.c.gJ(s))
k.push(s.length>1&&s[1].length!==0?s[1]:B.c.gJ(s));++j}r=t.S
q=A.S(r,r)
for(++j;j<m;++j){p=B.b.a1(n[j])
o=B.b.U(p," ")
if(o<0)continue
q.t(0,A.oE(B.b.p(p,0,o)),A.b4(B.b.O(p,o+1),null))}return new A.h5(q)},
oE(a){return A.b4(a,16)},
h5:function h5(a){this.a=a},
n8(a){var s
if(Math.abs(a)>29500)s=a>0?3e4-a:-(3e4+a)
else s=null
return s},
bE(a,b){var s,r,q,p,o,n,m,l=t.bW,k=J.cQ(128,l)
for(s=t.t,r=0;r<128;++r)k[r]=A.b([0,0],s)
q=new Int32Array(2048)
p=J.cQ(128,l)
for(r=0;r<128;++r)p[r]=A.b([],s)
o=J.cQ(128,t.an)
for(r=0;r<128;++r)o[r]=new Int32Array(256)
l=t.S
s=B.a.bn(1,b)
n=A.V(s,0,!1,l)
m=new Int32Array(s)
return new A.hq(a,s-1,n,m,new Int32Array(s),k,q,p,o,A.c5(l))},
aI:function aI(a,b,c){this.a=a
this.b=b
this.c=c},
eo:function eo(a,b,c){this.a=a
this.b=b
this.d=c},
eU:function eU(){},
hq:function hq(a,b,c,d,e,f,g,h,i,j){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=0
_.as=_.Q=_.z=$
_.at=j
_.ax=0},
hr:function hr(){},
ht:function ht(a){this.a=a},
hs:function hs(a,b){this.a=a
this.b=b},
r7(a){var s,r,q,p=A.V(8,null,!1,t.B)
p[B.a.C(a,4)*2+1]="B"
s=B.a.v(a,4)
p[B.a.C(s,4)*2]="B"
s=B.a.v(s,4)
r=new A.j5(p)
r.$2(B.a.C(s,6),"Q")
q=B.bJ[B.a.v(s,6)]
r.$2(q.b,"N")
r.$2(q.a,"N")
r.$2(0,"R")
r.$2(0,"K")
r.$2(0,"R")
return B.c.eW(p)},
j5:function j5(a){this.a=a},
nf(a,b,c,d){var s,r,q,p,o,n,m,l,k=A.bE(!0,19),j=new A.aI(40,0,d),i=A.S(t.S,t.eo)
for(s=J.a2(c),r=t.t;s.j();){q=s.gn()
p=A.b([],r)
if(q>0)p.push(q-1)
p.push(q)
o=p.length
n=0
for(;n<p.length;p.length===o||(0,A.r)(p),++n){m=p[n]
l=A.qw(k,j,a,b,m)
if(l.length===0)continue
i.t(0,q,new A.e4(q,m,l))
break}}return i},
qw(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=A.b7(c)
for(s=J.aL(d),r=s.ab(d,e+1),q=r.$ti,r=new A.v(r,r.gm(0),q.h("v<x.E>")),p=f.ay,o=p.$flags|0,q=q.h("x.E");r.j();){n=r.d
n=f.a_(n==null?q.a(n):n)
n.toString
f.H(n)
f.at=0
o&2&&A.l(p)
p[0]=0
p[1]=0}m=A.b([],t.s)
l=s.k(d,e)
for(k=0;k<3;++k){j=A.qP(a,f,b)
if(j==null)break
m.push(l)
i=B.a.i(j,14)&7
s=j&127
r=A.o(97+(s&7))
q=B.a.i(j,7)&127
n=A.o(97+(q&7))
h=i===0?"":" pnbrqk"[i]
m.push(r+((s>>>4)+1)+(n+((q>>>4)+1))+h)
f.H(j)
f.at=0
o&2&&A.l(p)
p[0]=0
p[1]=0
if(f.S().length===0)break
s=a.Y(f,b).a
if(s===0)break
i=B.a.i(s,14)&7
r=s&127
q=A.o(97+(r&7))
n=B.a.i(s,7)&127
h=A.o(97+(n&7))
g=i===0?"":" pnbrqk"[i]
l=q+((r>>>4)+1)+(h+((n>>>4)+1))+g
f.H(s)
f.at=0
p[0]=0
p[1]=0
if(f.S().length<2)break}return m},
qP(a,b,c){var s,r,q,p,o=null
if(b.S().length<2)return o
s=a.Y(b,c)
r=s.a
if(r===0)return o
q=t.S
a.at=A.fY([r],q)
p=a.Y(b,c).b
a.at=A.c5(q)
q=s.b
if(A.rB(q,p))return o
return A.j8(q,p)>=0.12?r:o},
rJ(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i=A.bE(!0,19),h=new A.aI(40,0,d),g=A.b([],t.t)
for(s=J.a2(c),r=J.aL(b);s.j();){q=s.gn()
p=A.b7(a)
for(o=r.ab(b,q),n=o.$ti,o=new A.v(o,o.gm(0),n.h("v<x.E>")),m=p.ay,l=m.$flags|0,n=n.h("x.E");o.j();){k=o.d
k=p.a_(k==null?n.a(k):k)
k.toString
p.H(k)
p.at=0
l&2&&A.l(m)
m[0]=0
m[1]=0}j=i.Y(p,h)
o=p.a_(r.k(b,q))
o.toString
if(j.a===o||A.f6(j.b)<0.25)continue
p.H(o)
p.at=0
l&2&&A.l(m)
m[0]=0
m[1]=0
if(p.S().length===0)continue
if(A.j8(j.b,-i.Y(p,h).b)>=0.12)g.push(q)}return g},
e4:function e4(a,b,c){this.a=a
this.b=b
this.c=c},
rI(a){var s,r,q,p=A.qR(a),o=A.b([],t.fV)
for(s=A.a4(p,0,A.am(300,"count",t.S),A.a0(p).c),r=s.$ti,s=new A.v(s,s.gm(0),r.h("v<x.E>")),r=r.h("x.E");s.j();){q=s.d
if(q==null)q=r.a(q)
if(q.a.a!==0||q.b.length!==0)o.push(A.qI(q))}return o},
qR(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=A.D("[\u200b-\u200f\u2060\ufeff\ufe0e\ufe0f]",!0)
c=A.aM(a,c,"")
c=A.aM(c,"\xa0"," ")
s=A.aM(c,"\r","\n")
c=t.N
r=t.s
q=A.b([new A.bk(A.S(c,c),A.b([],r))],t.aZ)
p=new A.iZ(q)
o=$.lb()
if(!o.b.test(s)){n=A.D("(?:^|[\\s(:])(?="+$.nI().a+")",!0).aw(s)
m=n!=null?n.gaK():0}else m=0
l=s.length
for(;;){if(!(m<l&&q.length<=300))break
A:{k=s[m]
if(B.b.a1(k).length===0){++m
break A}if(k==="["){o=$.lb()
if(m<0||m>l)A.an(A.J(m,0,l,null,null))
j=o.e5(s,m)
if(j!=null){if(p.$0().b.length!==0||p.$0().c!=null)q.push(new A.bk(A.S(c,c),A.b([],r)))
o=p.$0().a
i=j.b
h=i[1]
h.toString
g=i[2]
g.toString
o.t(0,h,B.b.a1(A.rQ(g,A.D("\\\\(.)",!0),new A.iY(),null)))
m=i.index+i[0].length
break A}}if(k==="{"){f=B.b.aB(s,"}",m)
m=f<0?l:f+1
break A}if(k!==";")if(k==="%")o=m===0||s[m-1]==="\n"
else o=!1
else o=!0
if(o){f=B.b.aB(s,"\n",m)
m=f<0?l:f+1
break A}if(k==="("){m=A.pQ(s,m)
break A}f=m+1
for(;;){if(f<l){o=s[f]
o=B.b.a1(o).length!==0&&!B.b.B("{}();[",o)}else o=!1
if(!o)break;++f}o=f+2
i=!1
if(o<l)if(s[f]==="(")if(s[o]===")"){o=A.D("[a-h][18]$",!0)
i=B.b.p(s,m,f)
o=o.b.test(i)}else o=i
else o=i
else o=i
if(o){p.$0().b.push(B.b.p(s,m,f)+"="+s[f+1])
m=f+3
break A}e=B.b.p(s,m,f)
if(B.b.B("})]",e)){m=f
break A}d=B.aa.k(0,e)
if(d!=null)o=p.$0().b.length!==0||p.$0().a.a!==0
else o=!1
if(o){o=p.$0()
if(o.c==null)o.c=d
m=f
break A}if(p.$0().c!=null){o=A.D("^1(\\.|\u2026|$)",!0)
if(!o.b.test(e)){m=f
break A}q.push(new A.bk(A.S(c,c),A.b([],r)))}p.$0().b.push(e)
m=f}}return q},
pQ(a,b){var s,r,q,p,o
for(s=a.length,r=0;b<s;){q=a[b]
if(q==="{"){p=B.b.aB(a,"}",b)
if(p<0)return s
b=p+1
continue}if(q==="(")++r
if(q===")"){--r
o=r===0}else o=!1
if(o)return b+1;++b}return s},
qI(a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=null,a4="fischer",a5=a9.a,a6=new A.iU(a5),a7=a5.k(0,"Variant"),a8=B.b.a1(a7==null?"":a7).toLowerCase()
if(!B.dU.B(0,a8))a7=!(B.b.B(a8,"960")||B.b.D(a8,a4))
else a7=!1
if(a7)return a6.$1(B.af)
q=$.nn()
s=q
a7=a5.k(0,"FEN")
r=a7==null?a3:B.b.a1(a7)
if(r!=null&&r.length!==0)try{s=A.lw(A.oZ(r))}catch(p){a7=a6.$1(B.ag)
return a7}o=s.ga8()
n=B.c.gJ(o.split(" "))
m=a3
if(n!==B.c.gJ(q.ga8().split(" "))){l=0
for(;;){if(!(l<960&&m==null))break
k=A.r7(l)
if(B.c.gJ((k.toLowerCase()+"/pppppppp/8/8/8/8/PPPPPPPP/"+k+" w KQkq - 0 1").split(" "))===n)m=l;++l}a7=!1
if(m==null)if(B.b.B(a8,"960")||B.b.D(a8,a4)){a7=s.c.a
a7=!(a7.a===0&&a7.b===0)}if(a7)return a6.$1(B.af)}else if((B.b.B(a8,"960")||B.b.D(a8,a4))&&r==null)return a6.$1(B.ag)
j=A.b([],t.s)
for(a7=a9.b,i=a7.length,h=m!=null,g=a3,f=0;f<a7.length;a7.length===i||(0,A.r)(a7),++f){e=a7[f]
for(d=new A.aK(A.mO(e).a());d.j();){c=d.b
b=$.nL()
if(!b.b.test(c)){b=$.ld()
b=b.b.test(c)}else b=!0
if(!b){if(g==null)g=e
continue}if(g!=null)return a6.$5$at$fen$move$moves(B.ae,s,o,g,j)
if(j.length>=600)return a6.$2$fen(B.co,o)
a=A.qF(s,c)
if(a==null){if(j.length===0&&a5.a===0)a7=a6.$1(B.ad)
else{a7=$.le()
a7=A.nh(e,a7,"",0)
a7=a6.$5$at$fen$move$moves(B.ae,s,o,a7,j)}return a7}a0=s.c5(a)
j.push(h?a0.gcd():A.rO(s,a0))
c=s
if(!c.bu(a0))A.an(new A.h8("Invalid move "+a0.l(0)+" on position "+c.ga8()))
s=c.f4(a0)}}if(j.length===0)return a6.$2$fen(B.ad,o)
a7=new A.iV()
i=s
h=i.gau()
d=h.a===0
if(!(d&&h.b===0)&&!i.gaL())a1=new A.d7(i.b===B.e?B.i:B.e)
else{if(!B.c.bY(B.D,i.geO()))i=d&&h.b===0&&!i.gaL()
else i=!0
a1=i?B.cn:a3}i=s
h=i.gau()
if(!(h.a===0&&h.b===0)&&!i.gaL())a2=s.b===B.e?"0-1":"1-0"
else{i=s
h=i.gau()
if(h.a===0&&h.b===0&&!i.gaL())a2="1/2-1/2"
else{i=a5.k(0,"Result")
i=a7.$1(B.aa.k(0,i==null?a3:B.b.a1(i)))
a7=i==null?a7.$1(a9.c):i
if(a7==null)a7=a1!=null&&a1.a==null?"1/2-1/2":a3
a2=a7}}a7=s
i=a5.k(0,"Termination")
return new A.bz(a5,o,j,m,a2,A.qK(a7,i==null?"":i,a2),a3)},
qK(a,b,c){var s,r=a.gau(),q=r.a===0
if(!(q&&r.b===0)&&!a.gaL())return"mat"
if(q&&r.b===0&&!a.gaL())return"pat"
if(c==null)return null
s=b.toLowerCase()
if(B.b.B(s,"resign"))return"poddanie"
if(B.b.B(s,"time"))return c==="1/2-1/2"?"czas bez materia\u0142u":"czas"
if(B.b.B(s,"repetition"))return"trzykrotne powt\xf3rzenie"
if(B.b.B(s,"50"))return"zasada 50 ruch\xf3w"
if(B.b.B(s,"insufficient"))return"za ma\u0142o materia\u0142u"
if(B.b.B(s,"agreement"))return"zgoda"
return null},
mO(a){return new A.aj(A.qB(a),t.dj)},
qB(a){return function(){var s=a
var r=0,q=1,p=[],o,n,m,l,k
return function $async$mO(b,c,d){if(c===1){p.push(d)
r=q}for(;;)switch(r){case 0:o=B.b.fa(s,$.le(),"").split(","),n=o.length,m=0
case 2:if(!(m<n)){r=4
break}l=o[m]
if(l.length!==0){k=A.D("^\\d+$",!0)
k=k.b.test(l)||B.b.D(l,"$")}else k=!0
if(k){r=3
break}k=A.D("^(e\\.?p\\.?|ep|[!?+#=\xb1\u2213\u221e\u2a72\u2a71\u25a1\u2026./\\\\|\u2013\u2014\u2212-]+)$",!1)
if(k.b.test(l)){r=3
break}r=5
return b.b=A.qC(l),1
case 5:case 3:++m
r=2
break
case 4:return 0
case 1:return b.c=p.at(-1),3}}}},
qC(a){var s,r,q,p,o,n,m,l,k=A.D("[!?+#\u2020\u2021]|\\$\\d+$|e\\.p\\.$",!0)
k=A.aM(a,k,"")
s=A.D("[\u2013\u2014\u2212\u2010\u2011]",!0)
r=A.aM(k,s,"-")
k=A.aM(r.toUpperCase(),"0","O")
q=A.aM(k,"\u041e","O")
if(q==="O-O"||q==="OO")return"O-O"
if(q==="O-O-O"||q==="OOO")return"O-O-O"
k=A.aM(r,"\u041a\u0440","K")
s=A.D("[\xd7:\u0445]",!0)
for(k=A.aM(k,s,"x").split(""),s=k.length,p=0,o="";p<s;++p){n=k[p]
m=B.cg.k(0,n)
o+=m==null?n:m}r=o.charCodeAt(0)==0?o:o
l=A.D("^(.*[a-h][18])[=/]?([QRBNqrbn])$",!0).aw(r)
if(l!=null){k=l.b
r=A.u(k[1])+"="+k[2].toUpperCase()}return r},
qF(a,b){var s,r,q,p,o,n,m=$.ld().aw(b)
if(m!=null){s=m.b
r=s[1]
r.toString
q=A.kD(r)
r=s[2]
r.toString
p=A.kD(r)
s=s[3]
if(s==null)s=null
else{s=s
s.toString
s=A.hp(s)}return A.kR(a,new A.aH(q,s,p))}o=a.dj(b)
if(o instanceof A.aH)return A.kR(a,o)
s=A.D("[a-h][18]$",!0)
if(s.b.test(b)){s=A.D("^[KQRBNO]",!0)
s=!s.b.test(b)}else s=!1
if(s){n=a.dj(b+"=Q")
if(n instanceof A.aH)return A.kR(a,n)}return null},
kR(a,b){var s,r=b.b,q=$.aq()[a.a.a[r]],p=!1
if((q==null?null:q.b)===B.k)if(b.c==null){s=B.a.i(b.a,3)
q=s===0||s===7}else q=p
else q=p
if(q)b=new A.aH(r,B.x,b.a)
return a.bu(b)?b:null},
aV:function aV(a,b){this.a=a
this.b=b},
bz:function bz(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
bk:function bk(a,b){this.a=a
this.b=b
this.c=null},
iZ:function iZ(a){this.a=a},
iY:function iY(){},
iU:function iU(a){this.a=a},
iV:function iV(){},
lz(a){return a&7},
lA(a){return B.a.i(a,3)},
oi(a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=A.b([],t.o)
for(s=t.cO,r=s.h("e.E"),q=t.t,p=a3===B.a3,o=t.u,n=t.p,m=0;m<64;++m){l=A.b([],n)
k=A.b([B.S,B.T,B.G,B.R],o)
if(p)B.c.ao(k,A.b([B.H,B.I,B.J,B.K],o))
j=k.length
i=m&7
h=m>>>3
g=0
for(;g<k.length;k.length===j||(0,A.r)(k),++g){f=k[g]
e=f.a
d=f.b
f=A.b([],q)
for(c=8*d,b=1;b<8;++b){a=e*b
a0=i+a
a1=!1
if(a0>=0)if(a0<8){a0=h+d*b
a0=a0>=0&&a0<8}else a0=a1
else a0=a1
if(a0)f.push(m+a+c*b)
else f.push(-1)}f=A.at(new A.bM(f,new A.fE(),s),r)
l.push(f)}a2.push(l)}return a2},
e2(a,b,c,d){var s,r,q,p,o
for(s=a[b],r=s.length,q=0;q<s.length;s.length===r||(0,A.r)(s),++q)for(p=B.c.gq(s[q]);p.j();){o=p.gn()
if(o===c)return!0
if(o===d)break}return!1},
oj(b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8=A.oi(b0),a9=new Int8Array(262144)
B.u.ah(a9,0,262144,-1)
s=new Int8Array(262144)
B.u.ah(s,0,262144,-1)
r=new Uint8Array(262144)
q=new Uint8Array(262144)
for(p=0;p<64;++p)for(o=p<<12,n=p&7,m=p>>>3,l=0;l<64;++l){if(l===p)continue
for(k=o|l<<6,j=0;j<64;++j){i=!0
if(j!==p)if(j!==l)i=Math.abs(n-(j&7))<=1&&Math.abs(m-(j>>>3))<=1
if(i)continue
h=(k|j)>>>0
q[h]=1
if(!A.e2(a8,l,j,p))r[h]=1}}for(h=0;h<262144;++h){if(q[h]===0)continue
p=h>>>12
l=h>>>6&63
j=h&63
for(o=$.f7()[j],n=o.length,m=p&7,k=p>>>3,g=0,f=!1,e=0;e<o.length;o.length===n||(0,A.r)(o),++e){d=o[e]
if(Math.abs(m-(d&7))<=1&&Math.abs(k-B.a.i(d,3))<=1)continue
if(d===l){++g
f=!0
continue}if(A.e2(a8,l,d,p))continue;++g}if(f)s[h]=-2
else if(g===0)s[h]=A.e2(a8,l,j,p)?0:-2}for(c=1;c<120;++c){b=!1
if((c&1)===1)for(o=c-1,h=0;h<262144;++h){if(r[h]===0||a9[h]>=0)continue
p=h>>>12
l=h>>>6&63
j=h&63
n=$.f7()[p]
m=n.length
k=l<<6
i=j&7
a0=j>>>3
e=0
for(;;){if(!(e<m)){a=!1
break}A:{a1=n[e]
if(a1!==l)a2=Math.abs((a1&7)-i)<=1&&Math.abs(B.a.i(a1,3)-a0)<=1
else a2=!0
if(a2)break A
if(s[(a1<<12|k|j)>>>0]===o){a=!0
break}}++e}if(!a){n=a8[l]
m=n.length
k=p<<12
e=0
B:for(;;){if(!(e<n.length)){a=!1
break}C:{for(i=B.c.gq(n[e]);i.j();){a0=i.gn()
if(a0===p||a0===j)break
if(s[(k|a0<<6|j)>>>0]===o){a=!0
break B}}}n.length===m||(0,A.r)(n);++e}}if(a){a9[h]=c
b=!0}}else for(h=0;h<262144;++h){if(q[h]===0||s[h]!==-1)continue
p=h>>>12
l=h>>>6&63
o=$.f7()[h&63]
n=o.length
m=p<<12|l<<6
k=p&7
i=p>>>3
a4=-1
e=0
for(;;){if(!(e<o.length)){a3=!1
break}D:{d=o[e]
if(Math.abs(k-(d&7))<=1&&Math.abs(i-B.a.i(d,3))<=1||d===l||A.e2(a8,l,d,p))break D
a5=a9[(m|d)>>>0]
if(a5<0){a3=!0
break}if(a5>a4)a4=a5}o.length===n||(0,A.r)(o);++e}if(!a3&&a4>=0&&a4+1===c){s[h]=c
b=!0}}if(!b&&c>2){a6=!1
h=0
for(;;){if(!(h<262144&&!a6))break
if(q[h]===1&&s[h]===-1){p=h>>>12
l=h>>>6&63
o=$.f7()[h&63]
n=o.length
m=p<<12|l<<6
k=p&7
i=p>>>3
a4=-1
e=0
for(;;){if(!(e<o.length)){a7=!0
break}E:{d=o[e]
if(Math.abs(k-(d&7))<=1&&Math.abs(i-B.a.i(d,3))<=1||d===l||A.e2(a8,l,d,p))break E
a5=a9[(m|d)>>>0]
if(a5<0){a7=!1
break}a4=Math.max(a4,a5)}o.length===n||(0,A.r)(o);++e}if(a7&&a4>=c)a6=!0}++h}if(!a6)break}}return new A.fD(a9,s)},
cL:function cL(a,b){this.a=a
this.b=b},
fD:function fD(a,b){this.b=a
this.c=b},
fE:function fE(){},
lN(a){return a&7},
lP(a){return B.a.i(a,3)},
lM(a,b){return Math.abs((a&7)-(b&7))<=1&&Math.abs(B.a.i(a,3)-B.a.i(b,3))<=1},
lO(a,b,c,d){var s,r=b&7,q=a&7,p=r-q,o=B.a.gaG(p),n=B.a.i(b,3),m=a>>>3,l=n-m,k=B.a.gaG(l),j=r===q||n===m,i=Math.abs(p)===Math.abs(l)
if(a!==b){if(!j)r=d&&i
else r=!0
r=!r}else r=!0
if(r)return!1
for(r=8*k,s=a+o+r,r=o+r;s!==b;s+=r)if(s===c)return!1
return!0},
lQ(a,b,c,d){var s,r,q,p,o,n,m
if(A.lM(c,b)&&!A.lM(a,b))return!1
if(A.lO(b,c,a,d))return!0
for(s=$.kf()[c],r=s.length,q=a&7,p=a>>>3,o=0;o<s.length;s.length===r||(0,A.r)(s),++o){n=s[o]
if(n!==b)m=Math.abs(q-(n&7))<=1&&Math.abs(p-B.a.i(n,3))<=1
else m=!0
if(m)continue
if(!A.lO(b,n,a,d))return!0}return!1},
oG(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7=new Int8Array(262144)
B.u.ah(a7,0,262144,-1)
s=new Int8Array(262144)
B.u.ah(s,0,262144,-1)
r=new Uint8Array(262144)
q=new Uint8Array(262144)
for(p=0;p<64;++p)for(o=p<<12,n=p&7,m=p>>>3,l=8;l<56;++l){if(l===p)continue
for(k=l+7,j=o|l<<6,i=l&7,h=i>0,g=l+9,i=i<7,f=0;f<64;++f){e=!0
if(f!==p)if(f!==l)e=Math.abs(n-(f&7))<=1&&Math.abs(m-(f>>>3))<=1
if(e)continue
d=(j|f)>>>0
q[d]=1
if(!(f===k&&h))e=f===g&&i
else e=!0
if(!e)r[d]=1}}for(c=1;c<127;++c){b=!1
if((c&1)===1)for(o=c>1,n=c-1,m=c===1,d=0;d<262144;++d){if(r[d]===0||a7[d]>=0)continue
p=d>>>12
l=d>>>6&63
f=d&63
a=l+8
k=l>>>3
a0=!1
if(k===6){if(m)if(a!==p){if(a!==f)k=A.lQ(p,a,f,!0)||A.lQ(p,a,f,!1)
else k=a0
a0=k}}else if(o)if(a!==p&&a!==f){j=p<<12
if(s[(j|a<<6|f)>>>0]===n)a0=!0
else if(k===1){k=a+8
a0=k!==p&&k!==f&&s[(j|k<<6|f)>>>0]===n}}if(!a0&&o)for(k=$.kf()[p],j=k.length,i=l<<6,h=f&7,g=f>>>3,a1=0;a1<j;++a1){a2=k[a1]
e=!0
if(a2!==l)if(a2!==f)e=Math.abs((a2&7)-h)<=1&&Math.abs(B.a.i(a2,3)-g)<=1
if(e)continue
if(s[(a2<<12|i|f)>>>0]===n){a0=!0
break}}if(a0){a7[d]=c
b=!0}}else for(d=0;d<262144;++d){if(q[d]===0||s[d]>=0)continue
p=d>>>12
l=d>>>6&63
o=$.kf()[d&63]
n=o.length
m=p<<12|l<<6
k=l+7
j=p&7
i=p>>>3
h=l&7
g=h>0
e=l+9
h=h<7
a4=0
a1=0
for(;;){a3=!1
if(!(a1<n)){a3=!0
break}A:{a5=o[a1]
if(a5!==p)a6=Math.abs(j-(a5&7))<=1&&Math.abs(i-B.a.i(a5,3))<=1
else a6=!0
if(a6)break A
if(a5===l)break
if(!(a5===k&&g))a6=a5===e&&h
else a6=!0
if(a6)break A;++a4
if(a7[(m|a5)>>>0]<0)break}++a1}if(a3&&a4>0){s[d]=c
b=!0}}if(!b)break}return new A.h6(a7,s)},
h6:function h6(a,b){this.a=a
this.b=b},
oT(a,b,c,d){return(((a<<6|b)<<6|c)<<3|d)>>>0},
hj(a){return a&7},
hm(a){return B.a.i(a,3)},
cc(a,b){return Math.abs((a&7)-(b&7))<=1&&Math.abs(B.a.i(a,3)-B.a.i(b,3))<=1},
bD(a,b,c,d,e){var s,r,q,p,o
for(s=$.l5()[a],r=s.length,q=0;q<s.length;s.length===r||(0,A.r)(s),++q)for(p=B.c.gq(s[q]);p.j();){o=p.gn()
if(o===b)return!0
if(o===c||o===d||o===e)break}return!1},
hl(a,b,c,d,e){var s=8+d
if(a===b||a===c||b===c||a===s||b===s||c===s||A.cc(a,c))return!1
if(e)return!A.bD(b,c,a,s,-1)
return!(B.a.i(a,3)===0&&Math.abs((a&7)-d)===1)},
hk(a,b,c){var s,r,q,p,o
if(A.cc(b,c)&&!A.cc(a,b))return!1
for(s=$.f8()[c],r=s.length,q=a&7,p=0;p<s.length;s.length===r||(0,A.r)(s),++p){o=s[p]
if(o===a||o===b)continue
if(Math.abs(q-(o&7))<=1&&Math.abs(B.a.i(a,3)-B.a.i(o,3))<=1||A.bD(b,o,a,-1,-1))continue
return!0}return A.bD(b,c,a,-1,-1)},
oU(a,b,c,d){var s
if(A.cc(a,d)&&!A.cc(d,c)&&A.hk(d,b,c))return!0
if(A.bD(b,d,a,c,-1))s=(!A.cc(d,c)||A.cc(a,d))&&A.hk(a,d,c)
else s=!1
if(s)return!0
return!1},
oV(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7=new Int16Array(2097152)
B.ab.ah(b7,0,2097152,-1)
s=new Int16Array(2097152)
B.ab.ah(s,0,2097152,-1)
r=new Uint8Array(2097152)
q=t.t
p=A.b([],q)
for(o=0;o<64;++o)for(n=o&7,m=o>>>3,l=o<<6,k=0;k<64;++k)for(j=Math.abs(n-(k&7))<=1,i=Math.abs(m-(k>>>3))<=1,h=(l|k)<<6,g=0;g<64;++g)for(f=Math.abs(n-(g&7))<=1,e=Math.abs(m-(g>>>3))<=1,d=(h|g)<<3,c=0;c<8;++c){if(!A.hl(o,k,g,c,!1))continue
b=(d|c)>>>0
a=8+c
for(a0=$.f8()[g],a1=a0.length,a2=0,a3=0;a3<a0.length;a0.length===a1||(0,A.r)(a0),++a3){a4=a0[a3]
a5=!0
if(a4!==a)if(a4!==o)a5=Math.abs(n-(a4&7))<=1&&Math.abs(m-B.a.i(a4,3))<=1
if(a5)continue
if(a4===k){if(!(j&&i))++a2
continue}if(!A.bD(k,a4,o,a,-1))++a2}a0=A.b([],q)
if(c!==o&&c!==k&&c!==g)a0.push(c)
if(c>0&&k===c-1)a0.push(c-1)
if(c<7&&k===c+1)a0.push(c+1)
for(a1=a0.length,a6=0,a3=0;a3<a0.length;a0.length===a1||(0,A.r)(a0),++a3){a7=a0[a3]
a5=a7===k
a8=a5?-1:k
if(!(f&&e))a8=a8>=0&&A.bD(a8,g,o,a7,-1)
else a8=!0
if(a8)continue
if(!a5&&A.oU(o,k,g,a7))++a6
else ++a2}if(a2===0){if(a6>0){s[b]=2
p.push(b*2+1)}else{if(!(f&&e)){a0=A.bD(k,g,o,a,-1)
a0=a0}else a0=!0
if(a0){s[b]=0
p.push(b*2+1)}}continue}r[b]=a2}for(o=0;o<64;++o)for(q=o&7,n=o<<6,m=o>>>3,k=0;k<64;++k)for(l=(n|k)<<6,g=0;g<64;++g)for(j=(l|g)<<3,i=g&7,h=g>>>3,c=0;c<8;++c){if(!A.hl(o,k,g,c,!0))continue
a=8+c
b=(j|c)>>>0
f=a&7
if(Math.abs(q-f)<=1&&Math.abs(m-(a>>>3))<=1)a9=!(Math.abs(f-i)<=1&&Math.abs((a>>>3)-h)<=1)&&A.hk(a,k,g)
else a9=!1
b0=A.bD(k,a,o,g,-1)&&A.hk(o,a,g)
if(a9||b0){b7[b]=1
p.push(b*2)}}for(b1=0;b1<p.length;++b1){b2=p[b1]
b=b2>>>1
c=b&7
g=b>>>3&63
k=b>>>9&63
o=b>>>15
a=8+c
if((b2&1)===1){b3=new A.ho(g,c,b7,s[b]+1,p)
for(q=$.f8()[o],n=q.length,a3=0;a3<q.length;q.length===n||(0,A.r)(q),++a3){b4=q[a3]
if(b4===k||b4===g||b4===a)continue
b3.$2(b4,k)}for(q=$.l5()[k],n=q.length,a3=0;a3<q.length;q.length===n||(0,A.r)(q),++a3)for(m=B.c.gq(q[a3]);m.j();){l=m.gn()
if(l===o||l===g||l===a)break
b3.$2(o,l)}}else{b5=b7[b]+1
for(q=$.f8()[g],n=q.length,m=(o<<6|k)<<6,a3=0;a3<q.length;q.length===n||(0,A.r)(q),++a3){b4=q[a3]
if(b4===o||b4===k||b4===a)continue
if(!A.hl(o,k,b4,c,!1))continue
b6=((m|b4)<<3|c)>>>0
if(s[b6]>=0||r[b6]===0)continue
l=r[b6]-1
r[b6]=l
if(l===0){s[b6]=b5
p.push(b6*2+1)}}}}return new A.hi(b7,s)},
hi:function hi(a,b){this.a=a
this.b=b},
hn:function hn(){},
ho:function ho(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
l_(a){var s=0,r=A.aC(t.e),q
var $async$l_=A.al(function(b,c){if(b===1)return A.ay(c,r)
for(;;)switch(s){case 0:q=new A.ju(null,a,1073741824,!1).$0().fj(B.aP)
s=1
break
case 1:return A.az(q,r)}})
return A.aA($async$l_,r)},
ju:function ju(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
dN(a){var s=0,r=A.aC(t.V),q,p,o,n
var $async$dN=A.al(function(b,c){if(b===1)return A.ay(c,r)
for(;;)switch(s){case 0:p=$.mB
s=p==null?3:5
break
case 3:o=$
n=A
s=6
return A.a5(a.$1("assets/assets/engine/chessini.brain"),$async$dN)
case 6:c=o.mB=n.o5(c)
s=4
break
case 5:c=p
case 4:q=c
s=1
break
case 1:return A.az(q,r)}})
return A.aA($async$dN,r)},
f3(a){var s=0,r=A.aC(t.H),q,p
var $async$f3=A.al(function(b,c){if(b===1)return A.ay(c,r)
for(;;)switch(s){case 0:p=A
s=3
return A.a5(a.$1("assets/assets/engine/leorik.nnue"),$async$f3)
case 3:q=p.oD(c)
s=1
break
case 1:return A.az(q,r)}})
return A.aA($async$f3,r)},
f4(a){var s,r=$.ei
$.ei=null
try{s=a.$0()
return s}finally{$.ei=r}},
k2:function k2(){},
k1:function k1(a){this.a=a},
k3:function k3(){},
k0:function k0(a){this.a=a},
k4:function k4(){},
k_:function k_(a,b){this.a=a
this.b=b},
k6:function k6(){},
jZ:function jZ(a,b){this.a=a
this.b=b},
k7:function k7(){},
jY:function jY(a,b){this.a=a
this.b=b},
k8:function k8(){},
k9:function k9(){},
ka:function ka(){},
kb:function kb(){},
kc:function kc(){},
kd:function kd(){},
k5:function k5(){},
kp(a){var s=a.a+1,r=a.b+1
s=new A.fR(s,r,new Float64Array(s*r*3))
s.dK(a)
return s},
qz(a,b,c,d){var s=A.b([a,b,c,d],t.n)
B.c.aP(s)
return(s[1]+s[2])/2},
iT(a){var s,r,q=A.at(a,t.i)
B.c.aP(q)
s=q.length
if(s===0)return 0
r=s/2|0
return(s&1)===1?q[r]:(q[r-1]+q[r])/2},
ri(c2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=c2.ci(300),b6=b5.a,b7=b6/c2.a,b8=A.kp(b5),b9=b5.b,c0=new Float64Array(192),c1=new Float64Array(64)
for(s=B.d.v(Math.min(b6,b9),8),r=b8.c,q=b8.a,p=0,o=null,n=10;n<=s;++n){m=Math.max(1,B.d.E(n*0.2))
l=Math.max(1,B.d.E(n*0.08))
k=b6-m+1
j=b9-m+1
i=new Float32Array(k*j*3)
for(h=0;h<j;++h)for(g=h*k,f=h+m,e=f*q,d=h*q,f-=h,c=0;c<k;++c)for(b=(g+c)*3,a=c+m,a0=(e+a)*3,a1=(e+c)*3,a2=(d+a)*3,a3=(d+c)*3,a=(a-c)*f,a4=0;a4<3;++a4)i[b+a4]=(r[a0+a4]-r[a1+a4]-r[a2+a4]+r[a3+a4])/a
a5=n-l-m
a6=new A.ji(i,l,k,a5)
a7=Math.max(2,B.d.E(n/8))
for(g=8*n,f=n/b7,h=0;h+g<=b9;h+=a7)for(e=h/b7,c=0;c+g<=b6;c+=a7){for(a8=0,a9=0,b0=0;b0<64;++b0){d=B.a.C(b0,8)
b1=c+d*n
b=B.a.v(b0,8)
b2=h+b*n
a=((b2+l)*k+b1+l)*3
a0=((b2+a5)*k+b1+a5)*3
b3=i[a]+i[a+1]+i[a+2]+i[a0]+i[a0+1]+i[a0+2]
c1[b0]=b3
if((b+d&1)===0)a8+=b3
else a9+=b3}if((a8-a9)/32/6<8)continue
for(b0=0;b0<64;++b0){b1=c+B.a.C(b0,8)*n
b2=h+B.a.v(b0,8)*n
for(d=b0*3,a4=0;a4<3;++a4)c0[d+a4]=a6.$3(b1,b2,a4)}b4=A.q5(c0)*Math.pow(n,0.15)
if(b4>p){o=new A.dT(c/b7,e,f)
p=b4}}}if(o==null||p<0.5)return null
return A.rK(c2,o)},
q5(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
for(s=0,r=0,q=0;q<64;++q){p=(B.a.v(q,8)+B.a.C(q,8)&1)===0
for(o=q*3,n=0;n<3;++n){m=(p?$.lc():$.la())[n]
l=p?s:r
k=a[o+n]
m.$flags&2&&A.l(m)
m[l]=k}if(p)++s
else ++r}o=t.n
m=A.b([],o)
for(n=0;n<3;++n){l=$.lc()[n]
A.m0(l,0,31,A.n3())
m.push((l[15]+l[16])/2)}o=A.b([],o)
for(n=0;n<3;++n){l=$.la()[n]
A.m0(l,0,31,A.n3())
o.push((l[15]+l[16])/2)}if(m[0]+m[1]+m[2]<=o[0]+o[1]+o[2])return 0
j=new A.iM(a)
for(i=0,n=0;n<3;++n){l=m[n]-o[n]
i+=l*l}i=Math.sqrt(i)
for(h=0,g=0,q=0;q<64;++q)if((B.a.v(q,8)+B.a.C(q,8)&1)===0){if(j.$2(q,m)<j.$2(q,o)*0.5)++h}else if(j.$2(q,o)<j.$2(q,m)*0.5)++g
return(h/32+g/32)/2*Math.min(i,60)/60},
rK(c6,c7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0=c6.ci(900),c1=c0.a,c2=c1/c6.a,c3=c0.b,c4=c1*c3,c5=new Float64Array(c4)
for(s=c0.c,r=0;r<c4;++r){q=r*3
c5[r]=s[q]+s[q+1]+s[q+2]}p=new Float64Array(c1*(c3+1))
c4=c1+1
o=new Float64Array(c4*c3)
for(s=c1-1,q=c3-1,n=0;n<c3;n=m)for(m=n+1,l=m*c1,k=n*c1,j=n*c4,i=n>0,h=n<q,g=(n-1)*c1,f=0;f<c1;++f){if(f>0&&f<s){e=k+f
d=Math.abs(c5[e+1]-c5[e-1])}else d=0
c=i&&h?Math.abs(c5[l+f]-c5[g+f]):0
p[l+f]=p[k+f]+d
e=j+f
o[e+1]=o[e]+c}f=c7.a*c2
n=c7.b*c2
b=c7.c*c2
a=Math.max(0.5,b*0.02)
for(a0=-0.25*b,l=0.25*b+0.01,a1=c7,a2=-1,r=0;r<13;++r){a3=b+(-0.06+r*0.01)*b
for(k=8*a3,j=a3/c2,a4=a0;a4<=l;a4+=a)for(a5=f+a4,i=a5+k,h=!(i>=s),g=a5/c2,a6=a0;a6<=l;a6+=a){a7=n+a6
if(a5<0||a7<0||!h||a7+k>=q)continue
m=B.d.R(a7)
a8=B.d.R(a7+k)
a9=B.d.R(a5)
b0=B.d.R(i)
for(e=a8*c1,b1=m*c1,b2=a8-m,b3=b0-a9,b4=0,b5=1;b5<8;++b5){b6=b5*a3
b7=B.d.E(a5+b6)
b8=p[e+b7]
b9=p[b1+b7]
b6=B.d.E(a7+b6)*c4
b4=b4+(b8-b9)/b2+(o[b6+b0]-o[b6+a9])/b3}if(b4>a2){a1=new A.dT(g,a7/c2,j)
a2=b4}}}return a1},
r5(a7,a8,a9,b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=t.S,a5=A.V(25,0,!1,a4),a6=A.V(25,0,!1,a4)
for(a4=a8.a,s=a8.c,r=a7.a,q=r-1,p=a8.b,o=a7.b-1,n=0;n<=24;++n){m=n/24
l=B.a.M(B.d.E(a4+(b0+m)*s),0,q)
a5[n]=l
m=B.a.M(B.d.E(p+(a9+m)*s),0,o)
a6[n]=m
if(n>0){k=n-1
a5[n]=Math.max(l,a5[k])
a6[n]=Math.max(m,a6[k])}}j=new Float64Array(1728)
for(a4=a7.c,i=0;i<24;i=g){h=a6[i]
g=i+1
f=Math.min(Math.max(a6[g],h+1),o)
for(s=f*r,p=i*24,m=!(f<=h),l=f-h,n=0;n<24;n=d){e=a5[n]
d=n+1
c=Math.min(Math.max(a5[d],e+1),q)
b=Math.max(1,l*(c-e))
for(k=(s+c)*3,a=!(b<=0),a0=(p+n)*3,a1=c<=e,a2=0;a2<3;++a2){if(!a||!m||a1)a3=0
else{a3=h*r
a3=(a4[k+a2]-a4[(s+e)*3+a2]-a4[(a3+c)*3+a2]+a4[(a3+e)*3+a2])/b}j[a0+a2]=a3}}}return j},
r4(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=new A.j4(a),d=[e.$2(0,0),e.$2(0,22),e.$2(22,0),e.$2(22,22)],c=t.n,b=A.b([],c)
for(s=0;s<3;++s){r=A.b([d[0][s],d[1][s],d[2][s],d[3][s]],c)
B.c.aP(r)
b.push((r[1]+r[2])/2)}c=b[0]
q=b[1]
b=b[2]
p=c*0.299+q*0.587+b*0.114
o=new Float32Array(1728)
for(n=0;n<576;++n){m=n*3
l=a[m]
k=m+1
j=a[k]
i=m+2
h=a[i]
g=l*0.299+j*0.587+h*0.114
f=Math.max(Math.abs(l-c),Math.max(Math.abs(j-q),Math.abs(h-b)))
o[m]=(g-p)/255
o[k]=f/255
o[i]=g/255-0.5}return new A.fx(o)},
rG(a,b){var s,r=A.mR(a,b),q=r!=null
if(q&&!r.gf5())return r
s=A.mR(a.f3(B.d.E(Math.min(a.a,a.b)*0.08)),b)
if(s==null)return r
if(!q||s.gbp().a<r.gbp().a)return s
return r},
mR(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=A.ri(a)
if(d==null)return null
s=A.kp(a)
r=A.b([],t.w)
q=A.b([],t.b)
for(p=0;p<64;++p){o=A.r5(s,d,B.a.v(p,8),B.a.C(p,8))
r.push(b.f6(A.r4(o).a))
q.push(A.rL(o))}n=A.b([],t.t)
m=A.b([],t.n)
for(l=r.length,k=0;k<r.length;r.length===l||(0,A.r)(r),++k){j=r[k]
for(i=j.length,h=0,g=1;g<i;++g)if(j[g]>j[h])h=g
n.push(h)
m.push(j[h])}f=A.rH(a,d)
l=f==null
e=l?A.q8(n):f
A.qv(r,n,m,e)
i=A.rj(q,n)
return new A.ff(d,n,m,e,!l,A.qZ(i==null?A.rh(a,d,q,n):i,n))},
qZ(a,b){var s
if(a==null)return null
s=new A.j0(b)
return s.$1(a.a)||s.$1(a.b)?a:null},
qv(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=new A.iS(a,b,c)
for(s=[6,12],r=t.S,q=t.h9,p=q.h("v<x.E>"),o=q.h("x.E"),n=t.t,m=0;m<2;++m){l=s[m]
k=A.b([],n)
for(j=0;j<64;++j)if(b[j]===l)k.push(j)
B.c.aH(k,new A.iR(a,l))
for(i=new A.bK(k,1,null,q),i.dL(k,1,null,r),i=new A.v(i,i.gm(0),p);i.j();){k=i.d
if(k==null)k=o.a(k)
e.$2(k,A.fY([l],r))}}for(j=0;j<64;++j){h=B.a.v(j,8)
if(h===0||h===7){s=b[j]
s=s===1||s===7}else s=!1
if(s)e.$2(j,A.fY([1,7,6,12],r))}for(s=[6,12],m=0;m<2;++m){l=s[m]
if(B.c.B(b,l))continue
g=l===6?12:6
for(f=-1,j=0;j<64;++j){if(b[j]===g)continue
if(f<0||a[j][l]>a[f][l])f=j}if(f>=0&&a[f][l]>0.02){b[f]=l
c[f]=Math.min(c[f],0.5)}}},
q8(a){var s,r,q=new A.iP(a),p=q.$1(1),o=q.$1(7)
if(!isNaN(p)&&!isNaN(o)&&p!==o)return p<o
s=q.$1(6)
r=q.$1(12)
if(!isNaN(s)&&!isNaN(r)&&s!==r)return s<r
return!1},
rH(a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=a7.c
for(s=a7.a,r=0.9*a5,q=a7.b,p=0.1*a5,o=0.34*a5,n=0.45*a5,m=t.n,l=0,k=0;k<4;++k){j=B.bF[k].a
i=j[0]
h=j[1]
g=j[2]
f=j[3]
e=A.b([],m)
for(j=[0,7],d=s+i*a5,c=s+h*a5,b=0;b<2;++b){a=q+j[b]*a5
a0=g?0:p
a1=g?o:r
a2=A.qd(a6,d,a+a0,c,a+a1,f)
if(a2==null)break
a3=a2.a
a4=a2.b
if(a3<=0.25||a3>=1.3||a4<p||a4>n)break
e.push(a3)}if(e.length<2||Math.abs(e[0]-e[1])<0.08)continue
l+=e[0]>e[1]?-1:1}if(l===0)return null
return l>0},
qd(b4,b5,b6,b7,b8,b9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=Math.max(0,B.d.E(b5)),b0=Math.max(0,B.d.E(b6)),b1=b4.a,b2=Math.min(b1,B.d.E(b7))-a9,b3=Math.min(b4.b,B.d.E(b8))-b0
if(b2<4||b3<4)return null
s=b2*b3
r=new Float64Array(s)
for(q=b4.c,p=0;p<b3;++p)for(o=(b0+p)*b1+a9,n=p*b2,m=0;m<b2;++m){l=(o+m)*3
r[n+m]=q[l]*0.299+q[l+1]*0.587+q[l+2]*0.114}k=A.iT(B.cj.b2(r))
j=new Uint8Array(s)
for(i=0;i<s;++i)if(Math.abs(r[i]-k)>40)j[i]=1
h=A.b([],t.t)
for(b1=b2-1,q=b3-1,g=null,f=0,e=0;e<s;++e){if(j[e]!==1)continue
j[e]=2
h.push(e)
for(d=b3,c=b2,b=-1,a=-1;h.length!==0;){a0=h.pop()
a1=B.a.C(a0,b2)
a2=B.a.b7(a0,b2)
c=Math.min(c,a1)
b=Math.max(b,a1)
d=Math.min(d,a2)
a=Math.max(a,a2)
for(a3=-1;a3<=1;++a3)for(a4=a2+a3,o=a4>=0,n=a4>=b3,a5=-1;a5<=1;++a5){a6=a1+a5
if(a6<0||!o||a6>=b2||n)continue
a7=a4*b2+a6
if(j[a7]===1){j[a7]=2
h.push(a7)}}}if(B.b.B(b9,"r")&&b>=b1)continue
if(B.b.B(b9,"l")&&c<=0)continue
if(B.b.B(b9,"b")&&a>=q)continue
if(B.b.B(b9,"t")&&d<=0)continue
a8=a-d+1
if(a8<3)continue
if(a8>f){g=new A.d((b-c+1)/a8,a8)
f=a8}}return g},
rL(a){var s,r,q,p,o,n,m,l=t.n,k=[A.b([],l),A.b([],l),A.b([],l)]
for(s=0;s<24;++s)for(r=s*24,q=s>=2,p=s<22,o=0;o<24;++o){if(q&&p&&o>=2&&o<22)continue
for(n=(r+o)*3,m=0;m<3;++m)k[m].push(a[n+m])}l=A.b([],l)
for(m=0;m<3;++m)l.push(A.iT(k[m]))
return l},
qx(a,b){var s,r,q,p=B.a.v(b,8),o=B.a.C(b,8),n=t.n,m=[A.b([],n),A.b([],n),A.b([],n)]
for(s=p+o,r=0;r<64;++r){if(r===b||B.a.C(B.a.v(r,8)+B.a.C(r,8),2)!==B.a.C(s,2))continue
if(Math.abs(B.a.v(r,8)-p)>2||Math.abs(B.a.C(r,8)-o)>2)continue
for(q=0;q<3;++q)m[q].push(a[r][q])}n=A.b([],n)
for(q=0;q<3;++q)n.push(A.iT(m[q]))
return n},
rj(a9,b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7=null,a8=A.b([],t.b)
for(s=0;s<64;++s)a8.push(A.qx(a9,s))
r=t.S
q=A.S(r,t.r)
p=A.S(r,t.e3)
for(o=t.n,s=0;s<64;++s){if(b0[s]===13)continue
n=a8[s]
m=A.b([],o)
for(l=0;l<3;++l)m.push(a9[s][l]-n[l])
k=b0[s]
if(k===6||k===12){k=m[0]
k=k>0&&k>m[1]+10&&k>m[2]+10}else k=!1
if(k)continue
k=m[0]
j=m[1]
i=m[2]
if(Math.sqrt(k*k+j*j+i*i)>40)q.t(0,s,m)
h=n[0]+n[1]+n[2]
m=a9[s]
g=m[0]+m[1]+m[2]
if(h<=0||g<=0)continue
m=A.b([],o)
for(l=0;l<3;++l)m.push(a9[s][l]/g*765-n[l]/h*765)
k=m[0]
j=m[1]
i=m[2]
f=Math.sqrt(k*k+j*j+i*i)
if(f>12)p.t(0,s,new A.d(m,f))}e=new A.jl(p)
d=new A.jp(p,e)
c=new A.jn(a8,q)
b=new A.jm(q,c)
a8=q.$ti.h("Z<1>")
r=A.lH(new A.Z(q,a8),r)
r.ao(0,new A.Z(p,p.$ti.h("Z<1>")))
a=A.at(r,A.q(r).c)
B.c.aP(a)
for(a0=a7,a1=0;a1<a.length;a1=a2)for(a2=a1+1,a3=a2;a3<a.length;++a3){s=a[a1]
a4=a[a3]
a5=d.$2(s,a4)&&!B.c.ae(a,new A.jj(s,a4,p,e))
a6=b.$2(s,a4)
if(!(!a5&&a6!=null&&!new A.Z(q,a8).ae(0,new A.jk(s,a4,c,a6))?!0:a5))continue
if(a0!=null)return a7
a0=new A.d(s,a4)}if(a0==null)return a7
s=a0.a
a4=a0.b
a8=new A.jo(b0)
if(a8.$1(s)&&!a8.$1(a4))return new A.d(a4,s)
if(a8.$1(a4)&&!a8.$1(s))return new A.d(s,a4)
return a7},
rh(d7,d8,d9,e0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2=d8.c,d3=new A.jb(d8,d2),d4=new A.ja(d8,d2),d5=new A.j9(d4,new A.jh(d7),new A.jd(d9)),d6=new A.jg(e0)
for(s=0.1*d2,r=t.fg,q=t.n,p=0.04*d2,o=0.05*d2,n=0.25*d2,m=0.08*d2,l=t.p,k=null,j=0,i=0,h=0;h<64;h=g)for(g=h+1,f=g;f<64;++f){e=B.a.v(f,8)-B.a.v(h,8)
d=B.a.C(f,8)-B.a.C(h,8)
c=e===0||d===0||Math.abs(e)===Math.abs(d)
b=Math.abs(e)
if(!(b===1&&Math.abs(d)===2))a=b===2&&Math.abs(d)===1
else a=!0
if(!c&&!a)continue
a0=d3.$1(h)
a1=a0.a
a2=a0.b
a3=d3.$1(f)
b=a3.a-a1
a4=a3.b-a2
a5=Math.sqrt(b*b+a4*a4)
a6=b/a5
a7=-(a4/a5)
a8=Math.max(10,B.d.E(a5/m))
a9=A.b([],l)
for(b0=0,b1=0,b2=0,b3=1;b3<a8;++b3){b4=b3/a8
if(b4*a5<n||(1-b4)*a5<n)continue
b5=a1+b*b4
b6=a2+a4*b4
b7=d4.$2(b5,b6)
if(b7==null||d6.$1(b7))continue;++b2
b8=d5.$5(b5,b6,a7,a6,o)
b9=b8.a
c0=b8.b
if(b9>45&&c0!=null){++b0
a9.push(c0)}for(c1=[0.38,-0.38],c2=0;c2<2;++c2){c3=c1[c2]
c4=b5+a7*c3*d2
c5=b6+a6*c3*d2
c6=d4.$2(c4,c5)
if(c6==null||e0[c6]!==0)continue
if(d5.$5(c4,c5,a7,a6,p).a>45){c7=b1+1
b1=c7
break}}}if(b2<3||b0<b2*0.85||b1>b2*0.3)continue
b=A.b([],q)
for(c8=0;c8<3;++c8){a4=A.b([],q)
for(c1=a9.length,c2=0;c2<a9.length;a9.length===c1||(0,A.r)(a9),++c2)a4.push(a9[c2][c8])
b.push(A.iT(a4))}if(new A.af(a9,new A.jc(b),r).gm(0)<a9.length*0.8)continue
c9=(b0-b1)/b2
if(!(a5>j+s))b=a5>j-s&&c9>i
else b=!0
if(b){k=new A.d(h,f)
i=c9
j=a5}}if(k==null)return null
h=k.a
g=k.b
if(d6.$1(g)&&!d6.$1(h))return new A.d(h,g)
if(d6.$1(h)&&!d6.$1(g))return new A.d(g,h)
s=new A.jf(d3,d2,d5)
d0=s.$2(g,h)
d1=s.$2(h,g)
if(d0===d1)return null
return d0>d1?new A.d(h,g):new A.d(g,h)},
d9:function d9(a,b,c){this.a=a
this.b=b
this.c=c},
fR:function fR(a,b,c){this.a=a
this.b=b
this.c=c},
dT:function dT(a,b,c){this.a=a
this.b=b
this.c=c},
ji:function ji(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
iM:function iM(a){this.a=a},
fx:function fx(a){this.a=a},
j4:function j4(a){this.a=a},
ff:function ff(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
j0:function j0(a){this.a=a},
iS:function iS(a,b,c){this.a=a
this.b=b
this.c=c},
iR:function iR(a,b){this.a=a
this.b=b},
iP:function iP(a){this.a=a},
jl:function jl(a){this.a=a},
jp:function jp(a,b){this.a=a
this.b=b},
jn:function jn(a,b){this.a=a
this.b=b},
jm:function jm(a,b){this.a=a
this.b=b},
jj:function jj(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
jk:function jk(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
jo:function jo(a){this.a=a},
jb:function jb(a,b){this.a=a
this.b=b},
jh:function jh(a){this.a=a},
ja:function ja(a,b){this.a=a
this.b=b},
jd:function jd(a){this.a=a},
je:function je(a){this.a=a},
j9:function j9(a,b,c){this.a=a
this.b=b
this.c=c},
jg:function jg(a){this.a=a},
jc:function jc(a){this.a=a},
jf:function jf(a,b,c){this.a=a
this.b=b
this.c=c},
oI(a){var s,r,q,p,o,n,m,l,k,j,i=A.kn(a)
if(A.hE(B.v.cm(a,0,4),0,null)!=="CHR1")throw A.c(B.aX)
s=A.b([],t.aY)
for(r=4,q=0;q<5;++q){p=i.getUint32(r,!0)
o=i.getUint32(r+4,!0)
r+=8
n=new Float32Array(o)
for(m=0;m<o;++m){n[m]=i.getFloat32(r,!0)
r+=4}l=new Float32Array(o)
for(m=0;m<o;++m){l[m]=i.getFloat32(r,!0)
r+=4}k=p*o
j=new Float32Array(k)
for(m=0;m<k;++m)j[m]=i.getInt8(r+m)*n[B.a.C(m,o)]
r+=k
s.push(new A.eN(p,o,j,l))}return new A.h7(s)},
ky(a7,a8,a9,b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=b0.b,a6=new Float32Array(a8*a8*a5)
for(s=b0.c,r=b0.d,q=0;q<a8;++q)for(p=q*a8,o=0;o<a8;++o){n=(p+o)*a5
for(m=0;m<a5;++m)a6[n+m]=r[m]
for(l=0;l<3;++l){k=q+l-1
if(k<0||k>=a8)continue
for(j=k*a8,i=l*3,h=0;h<3;++h){g=o+h-1
if(g<0||g>=a8)continue
f=(j+g)*a9
e=(i+h)*a9
for(d=0;d<a9;++d){c=a7[f+d]
if(c===0)continue
b=(e+d)*a5
for(m=0;m<a5;++m){a=n+m
a6[a]=a6[a]+c*s[b+m]}}}}}a0=a8/2|0
a1=new Float32Array(a0*a0*a5)
for(q=0;q<a0;++q)for(s=q*a0,r=2*q,o=0;o<a0;++o)for(p=(s+o)*a5,j=2*o,m=0;m<a5;++m){for(a2=0,a3=0;a3<2;++a3)for(i=(r+a3)*a8+j,a4=0;a4<2;++a4){c=a6[(i+a4)*a5+m]
if(c>a2)a2=c}a1[p+m]=a2}return a1},
lR(a,b,c){var s,r,q,p,o,n,m=b.b,l=new Float32Array(m)
for(s=b.d,r=0;r<m;++r)l[r]=s[r]
for(s=b.a,q=b.c,p=0;p<s;++p){o=a[p]
if(o===0)continue
n=p*m
for(r=0;r<m;++r)l[r]=l[r]+o*q[n+r]}if(c)for(r=0;r<m;++r)if(l[r]<0)l[r]=0
return l},
eN:function eN(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
h7:function h7(a){this.a=a},
p2(a,b,c,d,e,f,g,h,i,j,k){return new A.aJ(b,k,h,c,a,j,i,d,f,e,g,A.c5(t.S))},
bN:function bN(a,b){this.a=a
this.b=b},
aJ:function aJ(a,b,c,d,e,f,g,h,i,j,k,l){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.z=k
_.at=l},
dc:function dc(a,b){this.a=a
this.b=b},
aX:function aX(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
fI:function fI(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
rk(a,b,c){var s,r,q,p,o,n,m,l,k,j=b.toLowerCase(),i=A.b([],t.b8)
for(s=a.$ti,r=new A.v(a,a.gm(0),s.h("v<m.E>")),s=s.h("m.E");r.j();){q=r.d
for(q=A.rI(q==null?s.a(q):q),p=q.length,o=0;o<q.length;q.length===p||(0,A.r)(q),++o){n=q[o]
m=n.a6("White")
l=(m==null?null:m.toLowerCase())===j
if(!l){m=n.a6("Black")
m=(m==null?null:m.toLowerCase())!==j}else m=!1
if(m)continue
k=A.rZ(n,new A.bq(Date.now(),0,!1),l,c)
if(k!=null)i.push(k)}}B.c.aH(i,new A.jq())
return A.a4(i,0,A.am(100,"count",t.S),t.eX).b2(0)},
rZ(a,b,c,a0){var s,r,q,p,o,n,m,l,k,j,i,h=null,g="White",f="Black",e="WhiteElo",d="BlackElo"
if(a.r!=null||a.d!=null||a.a.k(0,"FEN")!=null||a.c.length<10)return h
s=a.geF()
r=A.D("^(\\d{1,2}):(\\d{2}):(\\d{2})",!0)
q=a.a.k(0,"UTCTime")
p=r.aw(q==null?"":q)
r=a.c
q=B.c.N(r," ")
o=a.a6(g)
if(o==null)o=""
n=a.a6(f)
if(n==null)n=""
n=B.a.fl(A.rN(new A.dX(a.b+"|"+q+"|"+o.toLowerCase()+"|"+n.toLowerCase())),36)
if(s==null)q=b
else{q=p==null
if(q)o=12
else{o=p.b[1]
o.toString
o=A.b4(o,h)}if(q)m=0
else{m=p.b[2]
m.toString
m=A.b4(m,h)}if(q)q=0
else{q=p.b[3]
q.toString
q=A.b4(q,h)}q=A.ko(A.lW(s),A.lV(s),A.lU(s),o,m,q)}l=a.e
A:{if("1-0"===l){o=c?1:0
break A}if("0-1"===l){o=c?0:1
break A}if("1/2-1/2"===l){o=0.5
break A}o=h
break A}m=c?a.bd(e):a.bd(d)
k=c?a.bd(d):a.bd(e)
j=c?a.a6(g):a.a6(f)
i=c?a.a6(f):a.a6(g)
return A.p2(q,"own-"+n,r,m,j,k,i,c,a.f,o,a0)},
jq:function jq(){},
fJ:function fJ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
rM(b0,b1,b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=A.b7(u.c),b=b0.d,a=J.L(b),a0=a.gm(b),a1=t.t,a2=A.b([],a1),a3=A.b([],a1),a4=A.b([],a1),a5=A.b([],a1),a6=t.f7,a7=A.b([],a6),a8=A.b([],a6),a9=new A.jP(c)
for(a6=c.ay,s=a6.$flags|0,r=b1.a,q=0;q<=a0;++q){a4.push(c.S().length)
p=b2.Y(c,B.dS)
a2.push(p.b)
o=p.a
a3.push(o)
a7.push(a9.$1(o))
if(q===a0)break
n=c.a_(a.k(b,q))
if(n==null)break
a5.push(n)
c.H(n)
c.at=0
s&2&&A.l(a6)
a6[0]=0
a6[1]=0
if(q===0||a8[q-1])o=r.ag(c.z)
else o=!1
a8.push(o)}m=new A.jQ(a3,a5,a2)
l=A.b([],a1)
k=A.b([],t.I)
b=b0.c
j=50
i=50
q=0
for(;;){if(!(q<a5.length&&q+1<a2.length))break
A:{if((q&1)===0!==b)break A
h=A.f6(a2[q])
a=q+1
g=B.d.E(100*(1-A.f6(a2[a])))
if(g>j)j=g
if(g<i)i=g
if(a8[q]||a4[q]<2||h<0.08||h>0.94){l.push(-1)
break A}f=B.a.M(B.d.E(100*m.$1(q)),0,100)
l.push(f)
if(f<12)break A
if(q>0&&m.$1(q-1)>=0.09&&a7[q])e=B.am
else if(a7[a])e=B.dV
else{a1=a7[q]?B.am:B.an
e=a1}a1=a3[q]
if(a1===0)a1=""
else{d=B.a.i(a1,14)&7
a6=a1&127
s=A.o(97+(a6&7))
a1=B.a.i(a1,7)&127
r=A.o(97+(a1&7))
o=d===0?"":" pnbrqk"[d]
o=s+((a6>>>4)+1)+(r+((a1>>>4)+1))+o
a1=o}a=a3[a]
if(a===0)a=""
else{d=B.a.i(a,14)&7
a6=a&127
s=A.o(97+(a6&7))
a=B.a.i(a,7)&127
r=A.o(97+(a&7))
o=d===0?"":" pnbrqk"[d]
o=s+((a6>>>4)+1)+(r+((a>>>4)+1))+o
a=o}k.push(new A.aX(q,f,e,a1,a))}++q}return new A.fI(l,k,j,i)},
rW(a){var s,r,q,p,o,n=A.b([],t.I)
for(s=a.b,r=s.length,q=0;q<s.length;s.length===r||(0,A.r)(s),++q){p=s[q]
if(p.b>=18&&p.c!==B.an)n.push(p)}B.c.aH(n,new A.jX())
s=A.b([],t.t)
for(n=A.a4(n,0,A.am(3,"count",t.S),t.gE),r=n.$ti,n=new A.v(n,n.gm(0),r.h("v<x.E>")),r=r.h("x.E");n.j();){o=n.d
s.push((o==null?r.a(o):o).a)}B.c.aP(s)
return s},
jP:function jP(a){this.a=a},
jQ:function jQ(a,b,c){this.a=a
this.b=b
this.c=c},
jX:function jX(){},
p1(a){var s,r,q,p,o,n,m,l,k=new A.hG(),j=A.b([],t.d3)
for(s=t.j,r=J.ah(s.a(a.k(0,"s")),s),q=r.$ti,r=new A.v(r,r.gm(0),q.h("v<m.E>")),q=q.h("m.E");r.j();){p=r.d
if(p==null)p=q.a(p)
o=J.L(p)
j.push(new A.bR(A.a9(o.k(p,0)),A.dI(o.k(p,1)),k.$1(o.k(p,2))))}r=A.b([],t.f8)
for(q=J.ah(s.a(a.k(0,"c")),s),p=q.$ti,q=new A.v(q,q.gm(0),p.h("v<m.E>")),p=p.h("m.E");q.j();){o=q.d
if(o==null)o=p.a(o)
n=J.L(o)
r.push(new A.bR(k.$1(n.k(o,0)),A.a9(n.k(o,1)),A.a9(n.k(o,2))))}q=A.b([],t.k)
for(p=J.ah(s.a(a.k(0,"h")),s),o=p.$ti,p=new A.v(p,p.gm(0),o.h("v<m.E>")),n=t.S,o=o.h("m.E");p.j();){m=p.d
if(m==null)m=o.a(m)
l=J.L(m)
q.push(new A.bR(A.a9(l.k(m,0)),k.$1(l.k(m,1)),J.ah(s.a(l.k(m,2)),n)))}return new A.hF(j,r,q,A.b1(a.k(0,"w")))},
cx(a5,a6){var $async$cx=A.al(function(a7,a8){switch(a7){case 2:n=q
s=n.pop()
break
case 1:o.push(a8)
s=p}for(;;)switch(s){case 0:a=A.bE(!0,17)
a0=A.b([],t.k)
a1=new A.jU(a6,a,a0)
a2=a5.a
a3=A.a0(a2).c
a4=t.Y
s=3
q=[1]
return A.dJ(A.md(A.m4(a1.$1(A.a4(a2,0,A.am(10,"count",t.S),a3)),a4)),$async$cx,r)
case 3:m=A.bE(!0,19)
l=a5.b,k=l.length,j=t.N,i=t.K,h=0
case 4:if(!(h<l.length)){s=6
break}g=l[h]
f=A.r6(g.a,g.b,2e5,m)
s=7
q=[1]
return A.dJ(A.mc(new A.d("c"+g.c,B.o.aX(A.aU(["l",f.a,"b",f.b,"r",B.c.N(f.c," "),"v",B.c.N(f.d," ")],j,i),null))),$async$cx,r)
case 7:case 5:l.length===k||(0,A.r)(l),++h
s=4
break
case 6:s=8
q=[1]
return A.dJ(A.md(A.m4(a1.$1(A.a4(a2,10,null,a3)),a4)),$async$cx,r)
case 8:a2=A.at(a0,t.bF)
B.c.ao(a2,a5.c)
a3=a2.length
a4=a5.d
e=0
h=0
case 9:if(!(h<a2.length)){s=11
break}l=a2[h]
d=l.b
if(e>=a4){s=11
break}c=A.nf(u.c,d,A.rJ(u.c,d,l.c,450),450)
e+=c.a
k=A.S(j,j)
for(i=new A.c4(c,c.r,c.e,A.q(c).h("c4<1,2>"));i.j();){b=i.d
g=b.a
f=b.b
k.t(0,""+g,""+f.b+" "+B.c.N(f.c," "))}s=12
q=[1]
return A.dJ(A.mc(new A.d("p"+l.a,B.o.aX(k,null))),$async$cx,r)
case 12:case 10:a2.length===a3||(0,A.r)(a2),++h
s=9
break
case 11:case 1:return A.dJ(null,0,r)
case 2:return A.dJ(o.at(-1),1,r)}})
var s=0,r=A.qy($async$cx,t.Y),q,p=2,o=[],n=[],m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4
return A.qT(r)},
hF:function hF(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hG:function hG(){},
jU:function jU(a,b,c){this.a=a
this.b=b
this.c=c},
ry(){var s,r,q={}
q.a=A.lB(null,t.H)
s=v.G.self
q=new A.jD(q,new A.jF(A.S(t.N,t.eg)))
if(typeof q=="function")A.an(A.b6("Attempting to rewrap a JS function.",null))
r=function(a,b){return function(c){return a(b,c,arguments.length)}}(A.q2,q)
r[$.l4()]=q
s.onmessage=r},
jF:function jF(a){this.a=a},
jG:function jG(a){this.a=a},
jD:function jD(a,b){this.a=a
this.b=b},
jE:function jE(a){this.a=a},
jC:function jC(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
jB:function jB(a){this.a=a},
kn(a){var s=a.BYTES_PER_ELEMENT,r=A.bd(0,null,B.a.b7(a.byteLength,s))
return J.nR(B.v.gu(a),a.byteOffset+0*s,r*s)},
cf(a,b,c){var s=a.BYTES_PER_ELEMENT
c=A.bd(b,c,B.a.b7(a.byteLength,s))
return J.nS(J.nT(a),a.byteOffset+b*s,(c-b)*s)},
nj(a){return v.mangledGlobalNames[a]},
rX(a){throw A.M(A.lG(a),new Error())},
a6(){throw A.M(A.ov(""),new Error())},
ao(){throw A.M(A.lG(""),new Error())},
f6(a){if(Math.abs(a)>29500)return a>0?1:0
return 1/(1+Math.exp(-0.00368208*a))},
mC(a){var s
if(Math.abs(a)>29500)s=a>0?1000:-1000
else s=B.a.M(a,-1000,1000)
return s},
j8(a,b){var s=Math.max(A.f6(a)-A.f6(b),(A.mC(a)-A.mC(b))/3000)
return s<0?0:s},
rB(a,b){var s=A.n8(a),r=A.n8(b)
if(s!=null&&s>0)return r!=null&&r>0&&r<=s+1
if(r!=null)return r>0
return a-b<=12},
kY(a){var s=$.ei
if(s!=null)return a.f0(s)
return A.r8(a)},
r8(b8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=b8.a,b3=t.S,b4=[A.V(8,0,!1,b3),A.V(8,0,!1,b3)],b5=[A.V(8,8,!1,b3),A.V(8,8,!1,b3)],b6=A.V(8,-1,!1,b3),b7=A.V(8,8,!1,b3)
for(s=0,r=0,q=0,p=0,o=0,n=0,m=0,l=0;l<128;++l){if((l&136)!==0){l+=7
continue}k=b2[l]
if(k===0)continue
j=B.a.i(k,3)
i=k&7
h=l&7
g=l>>>4
b3=j===0
f=b3?(7-g)*8+h:g*8+h
e=i-1
d=B.P[i]+B.c5[e][f]
c=B.bE[i]+B.bT[e][f]
o+=B.bU[i]
if(b3){s+=d
r+=c
if(i===3)++n}else{q+=d
p+=c
if(i===3)++m}if(i===1){e=b4[j]
e[h]=e[h]+1
b=b3?g:7-g
e=b5[j]
if(b<e[h])e[h]=b
if(b3&&g>b6[h])b6[h]=g
if(j===1&&g<b7[h])b7[h]=g}}if(n>=2){s+=30
r+=45}if(m>=2){q+=30
p+=45}for(h=0;h<8;h=a0)for(b3=h<7,e=h>0,a=h-1,a0=h+1,j=0;j<2;++j){a1=b4[j]
a2=a1[h]
if(a2===0)continue
if(a2>1){a3=a2-1
a4=0-12*a3
a5=0-20*a3}else{a4=0
a5=0}a6=e?a1[a]:0
a7=b3?a1[a0]:0
if(a6===0&&a7===0){a4-=12
a5-=15}if(j===0){s+=a4
r+=a5}else{q+=a4
p+=a5}}for(l=0;l<128;++l){if((l&136)!==0){l+=7
continue}k=b2[l]
if((k&7)!==1)continue
h=l&7
g=l>>>4
a8=h-1
b3=B.a.i(k,3)===0
e=h+1
a9=!0
for(;;){if(!(a8<=e&&a9))break
A:{if(a8<0||a8>7)break A
if(b3){if(b7[a8]<8&&A.pR(b2,a8,g))a9=!1}else if(b6[a8]>=0&&A.pS(b2,a8,g))a9=!1}++a8}if(!a9)continue
b=b3?g:7-g
if(b3){s+=B.a9[b]
r+=B.a5[b]}else{q+=B.a9[b]
p+=B.a5[b]}}b3=A.mY(b8,0)
e=A.mN(b8,0)
a=A.mD(b8,0)
a1=A.mY(b8,1)
a3=A.mN(b8,1)
b0=A.mD(b8,1)
if(o>24)o=24
b1=B.a.v((s+(b3+e+a)-(q+(a1+a3+b0)))*o+(r-p)*(24-o),24)
b3=b8.b===0
b1+=b3?10:-10
return b3?b1:-b1},
pR(a,b,c){var s
for(s=c+1;s<7;++s)if(a[s*16+b]===9)return!0
return!1},
pS(a,b,c){var s
for(s=c-1;s>0;--s)if(a[s*16+b]===1)return!0
return!1},
mY(a,b){var s,r,q,p,o,n,m,l=a.y[b],k=l&7,j=B.a.i(l,4),i=b===0
if(j===(i?0:7))s=k>2&&k<6
else s=!0
if(s)return 0
r=i?1:-1
q=(b<<3|1)>>>0
for(p=k-1,i=k+1,s=a.a,o=(j+2*r)*16,n=(j+r)*16,m=0;p<=i;++p){if(p<0||p>7)continue
if(s[n+p]===q)m+=12
else m=s[o+p]===q?m+6:m-10}return m},
mN(a,b){var s,r=a.y[b],q=r&7,p=B.a.i(r,4),o=b===0,n=o?0:7,m=a.c,l=o?m&3:m&12,k=q>=3&&q<=5?l===0?-45:0:0
o=p===n
if(!o)k-=25
if(l===0&&o){s=(b<<3|4)>>>0
if(q===5||q===6){o=a.a
m=n*16
o=o[m+7]===s||o[m+6]===s}else o=!1
if(o)k-=35
if(q===1||q===2||q===3){o=a.a
m=n*16
o=o[m]===s||o[m+1]===s}else o=!1
if(o)k-=35}return k},
mD(a,b){var s,r,q,p,o=b===0?0:7,n=b<<3,m=(n|2)>>>0,l=(n|3)>>>0
if(a.d){for(n=a.a,s=o*16,r=0,q=0;q<8;++q){p=n[s+q]
if(p===m||p===l)r-=10}return r}n=a.a
s=o*16
r=n[s+1]===m?-10:0
if(n[s+6]===m)r-=10
if(n[s+2]===l)r-=10
return n[s+5]===l?r-10:r},
t1(a,b){var s,r,q,p,o,n,m=A.b7(a)
for(s=b.$ti,r=new A.v(b,b.gm(0),s.h("v<m.E>")),q=m.ay,p=q.$flags|0,s=s.h("m.E");r.j();){o=r.d
o=m.a_(o==null?s.a(o):o)
o.toString
m.H(o)
m.at=0
p&2&&A.l(q)
q[0]=0
q[1]=0}n=A.bE(!1,18).Y(m,B.dT).b
if(n>=70)return!0
return n>-40&&A.qH(m)<=6},
qH(a){var s,r,q,p
for(s=a.a,r=0,q=0;q<64;++q){p=s[(q>>>3)*16+(q&7)]&7
if(p!==0&&p!==1&&p!==6)++r}return r},
rO(a,b){var s,r,q=null,p=b.b,o=$.aq(),n=a.a.a,m=o[n[p]],l=b.a,k=o[n[l]]
o=m==null
n=!1
if((o?q:m.b)===B.l){s=k==null
if((s?q:k.b)===B.m){n=s?q:k.a
n=n==(o?q:m.a)
o=n}else o=n}else o=n
if(o){r=(l&7)>(p&7)?"g":"c"
return A.eq(p)+r+(B.a.i(p,3)+1)}return b.gcd()},
rN(a){var s,r,q,p
for(s=A.q(a),r=new A.v(a,a.gm(0),s.h("v<m.E>")),s=s.h("m.E"),q=5381;r.j();){p=r.d
if(p==null)p=s.a(p)
q=B.a.C(q*33+p,140737488355327)}return q},
t0(a){if(a!=null&&typeof a==="string")return B.o.eG(A.a9(a),null)
return t.bm.a(a)},
rC(a,b){var s,r,q,p=A.at(a,t.X)
for(s=J.a2(b),r=t.D;s.j();){q=s.gn()
p.push(r.b(q)?q:B.o.aX(q,null))}return p},
t_(a,b,c,d,e,f){var s,r,q=A.on(b-B.d.E(B.d.M(100*(1900-b)/300,0,100))),p=A.S(t.N,t.i)
for(s=new A.ad(d,A.q(d).h("ad<1,2>")).gq(0);s.j();){r=s.d
p.t(0,r.a,r.b*3)}return A.n6(a,new A.C(q.a,q.b,q.c*0.55,q.d,q.e),u.c,c,p,null,e,B.z,f)},
r6(a,b,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=A.b7(u.c)
for(s=J.a2(a),r=c.ay,q=r.$flags|0;s.j();){p=c.a_(s.gn())
p.toString
c.H(p)
c.at=0
q&2&&A.l(r)
r[0]=0
r[1]=0}o=new A.aI(30,a0,1073741824)
n=a1.Y(c,o)
s=c.a_(b)
s.toString
c.eC(s)
m=a1.Y(c,o)
r=n.a
l=r===s?0:B.d.E(100*A.j8(n.b,-m.b))
s=r===0?b:A.bW(r)
r=t.s
q=A.b([],r)
for(p=m.d,k=t.S,p=A.a4(p,0,A.am(6,"count",k),A.a0(p).c),j=p.$ti,p=new A.v(p,p.gm(0),j.h("v<x.E>")),j=j.h("x.E");p.j();){i=p.d
if(i==null)i=j.a(i)
h=B.a.i(i,14)&7
g=i&127
f=A.o(97+(g&7))
i=B.a.i(i,7)&127
e=A.o(97+(i&7))
d=h===0?"":" pnbrqk"[h]
q.push(f+((g>>>4)+1)+(e+((i>>>4)+1))+d)}r=A.b([],r)
for(p=n.d,p=A.a4(p,0,A.am(6,"count",k),A.a0(p).c),k=p.$ti,p=new A.v(p,p.gm(0),k.h("v<x.E>")),k=k.h("x.E");p.j();){j=p.d
if(j==null)j=k.a(j)
h=B.a.i(j,14)&7
i=j&127
g=A.o(97+(i&7))
j=B.a.i(j,7)&127
f=A.o(97+(j&7))
e=h===0?"":" pnbrqk"[h]
r.push(g+((i>>>4)+1)+(f+((j>>>4)+1))+e)}return new A.fJ(l,s,q,r)}},B={}
var w=[A,J,B]
var $={}
A.kt.prototype={}
J.e6.prototype={
F(a,b){return a===b},
gA(a){return A.cb(a)},
l(a){return"Instance of '"+A.el(a)+"'"},
gK(a){return A.b3(A.kO(this))}}
J.e8.prototype={
l(a){return String(a)},
gA(a){return a?519018:218159},
gK(a){return A.b3(t.y)},
$iy:1,
$iw:1}
J.cS.prototype={
F(a,b){return null==b},
l(a){return"null"},
gA(a){return 0},
$iy:1,
$iN:1}
J.cU.prototype={$iG:1}
J.ba.prototype={
gA(a){return 0},
l(a){return String(a)}}
J.ek.prototype={}
J.bg.prototype={}
J.aR.prototype={
l(a){var s=a[$.no()]
if(s==null)s=a[$.l4()]
if(s==null)return this.dJ(a)
return"JavaScript function for "+J.b5(s)}}
J.c2.prototype={
gA(a){return 0},
l(a){return String(a)}}
J.c3.prototype={
gA(a){return 0},
l(a){return String(a)}}
J.n.prototype={
bo(a,b){return new A.aO(a,A.a0(a).h("@<1>").Z(b).h("aO<1,2>"))},
ao(a,b){var s
a.$flags&1&&A.l(a,"addAll",2)
if(Array.isArray(b)){this.dP(a,b)
return}for(s=J.a2(b);s.j();)a.push(s.gn())},
dP(a,b){var s,r=b.length
if(r===0)return
if(a===b)throw A.c(A.a7(a))
for(s=0;s<r;++s)a.push(b[s])},
d5(a){a.$flags&1&&A.l(a,"clear","clear")
a.length=0},
X(a,b){var s,r=a.length
for(s=0;s<r;++s){b.$1(a[s])
if(a.length!==r)throw A.c(A.a7(a))}},
N(a,b){var s,r=A.V(a.length,"",!1,t.N)
for(s=0;s<a.length;++s)r[s]=A.u(a[s])
return r.join(b)},
eW(a){return this.N(a,"")},
ab(a,b){return A.a4(a,0,A.am(b,"count",t.S),A.a0(a).c)},
fi(a,b){return new A.bM(a,b,A.a0(a).h("bM<1>"))},
a2(a,b){return A.a4(a,b,null,A.a0(a).c)},
aC(a,b){var s,r,q=a.length
if(q===0)throw A.c(A.cP())
s=a[0]
for(r=1;r<q;++r){s=b.$2(s,a[r])
if(q!==a.length)throw A.c(A.a7(a))}return s},
da(a,b,c){var s,r,q,p=a.length
for(s=0;s<p;++s){r=a[s]
if(b.$1(r))return r
if(a.length!==p)throw A.c(A.a7(a))}q=c.$0()
return q},
P(a,b){return a[b]},
gJ(a){if(a.length>0)return a[0]
throw A.c(A.cP())},
gaY(a){var s=a.length
if(s>0)return a[s-1]
throw A.c(A.cP())},
W(a,b,c,d,e){var s,r,q,p
a.$flags&2&&A.l(a,5)
A.bd(b,c,a.length)
s=c-b
if(s===0)return
A.W(e,"skipCount")
r=A.q(d)
r=A.dV(J.kh(d.a,e),r.c,r.y[1])
r=A.at(r,A.q(r).h("e.E"))
r.$flags=1
q=r
if(s>q.length)throw A.c(A.lC())
if(0<b)for(p=s-1;p>=0;--p)a[b+p]=q[p]
else for(p=0;p<s;++p)a[b+p]=q[p]},
ae(a,b){var s,r=a.length
for(s=0;s<r;++s){if(b.$1(a[s]))return!0
if(a.length!==r)throw A.c(A.a7(a))}return!1},
bY(a,b){var s,r=a.length
for(s=0;s<r;++s){if(!b.$1(a[s]))return!1
if(a.length!==r)throw A.c(A.a7(a))}return!0},
aH(a,b){var s,r,q,p,o
a.$flags&2&&A.l(a,"sort")
s=a.length
if(s<2)return
if(b==null)b=J.qh()
if(s===2){r=a[0]
q=a[1]
if(b.$2(r,q)>0){a[0]=q
a[1]=r}return}p=0
if(A.a0(a).c.b(null))for(o=0;o<a.length;++o)if(a[o]===void 0){a[o]=null;++p}a.sort(A.cv(b,2))
if(p>0)this.eq(a,p)},
aP(a){return this.aH(a,null)},
eq(a,b){var s,r=a.length
for(;s=r-1,r>0;r=s)if(a[s]===null){a[s]=void 0;--b
if(b===0)break}},
U(a,b){var s,r=a.length
if(0>=r)return-1
for(s=0;s<r;++s)if(J.Y(a[s],b))return s
return-1},
B(a,b){var s
for(s=0;s<a.length;++s)if(J.Y(a[s],b))return!0
return!1},
gI(a){return a.length===0},
gai(a){return a.length!==0},
l(a){return A.kq(a,"[","]")},
gq(a){return new J.bX(a,a.length,A.a0(a).h("bX<1>"))},
gA(a){return A.cb(a)},
gm(a){return a.length},
k(a,b){if(!(b>=0&&b<a.length))throw A.c(A.kW(a,b))
return a[b]},
t(a,b,c){a.$flags&2&&A.l(a)
if(!(b>=0&&b<a.length))throw A.c(A.kW(a,b))
a[b]=c},
eY(a,b){var s,r=a.length-1
if(r<0)return-1
for(s=r;s>=0;--s)if(b.$1(a[s]))return s
return-1},
$ij:1,
$ie:1,
$if:1}
J.e7.prototype={
fn(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.el(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.fT.prototype={}
J.bX.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
j(){var s,r=this,q=r.a,p=q.length
if(r.b!==p)throw A.c(A.r(q))
s=r.c
if(s>=p){r.d=null
return!1}r.d=q[s]
r.c=s+1
return!0}}
J.bu.prototype={
T(a,b){var s
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){s=this.gbv(b)
if(this.gbv(a)===s)return 0
if(this.gbv(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gbv(a){return a===0?1/a<0:a<0},
fk(a){var s
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){s=a<0?Math.ceil(a):Math.floor(a)
return s+0}throw A.c(A.b_(""+a+".toInt()"))},
R(a){var s,r
if(a>=0){if(a<=2147483647)return a|0}else if(a>=-2147483648){s=a|0
return a===s?s:s-1}r=Math.floor(a)
if(isFinite(r))return r
throw A.c(A.b_(""+a+".floor()"))},
E(a){if(a>0){if(a!==1/0)return Math.round(a)}else if(a>-1/0)return 0-Math.round(0-a)
throw A.c(A.b_(""+a+".round()"))},
M(a,b,c){if(B.a.T(b,c)>0)throw A.c(A.kU(b))
if(this.T(a,b)<0)return b
if(this.T(a,c)>0)return c
return a},
cc(a,b){var s
if(b>20)throw A.c(A.J(b,0,20,"fractionDigits",null))
s=a.toFixed(b)
if(a===0&&this.gbv(a))return"-"+s
return s},
fl(a,b){var s,r,q,p
if(b<2||b>36)throw A.c(A.J(b,2,36,"radix",null))
s=a.toString(b)
if(s.charCodeAt(s.length-1)!==41)return s
r=/^([\da-z]+)(?:\.([\da-z]+))?\(e\+(\d+)\)$/.exec(s)
if(r==null)A.an(A.b_("Unexpected toString result: "+s))
s=r[1]
q=+r[3]
p=r[2]
if(p!=null){s+=p
q-=p.length}return s+B.b.aF("0",q)},
l(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gA(a){var s,r,q,p,o=a|0
if(a===o)return o&536870911
s=Math.abs(a)
r=Math.log(s)/0.6931471805599453|0
q=Math.pow(2,r)
p=s<1?s/q:q/s
return((p*9007199254740992|0)+(p*3542243181176521|0))*599197+r*1259&536870911},
aO(a,b){return a+b},
C(a,b){var s=a%b
if(s===0)return 0
if(s>0)return s
if(b<0)return s-b
else return s+b},
b7(a,b){if((a|0)===a)if(b>=1||b<-1)return a/b|0
return this.cS(a,b)},
v(a,b){return(a|0)===a?a/b|0:this.cS(a,b)},
cS(a,b){var s=a/b
if(s>=-2147483648&&s<=2147483647)return s|0
if(s>0){if(s!==1/0)return Math.floor(s)}else if(s>-1/0)return Math.ceil(s)
throw A.c(A.b_("Result of truncating division is "+A.u(s)+": "+A.u(a)+" ~/ "+b))},
b6(a,b){if(b<0)throw A.c(A.kU(b))
return b>31?0:a<<b>>>0},
bn(a,b){return b>31?0:a<<b>>>0},
i(a,b){var s
if(a>0)s=this.bN(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
bO(a,b){if(0>b)throw A.c(A.kU(b))
return this.bN(a,b)},
bN(a,b){return b>31?0:a>>>b},
cj(a,b){return this.ew(a,b)},
ew(a,b){if(b>31)return 0
return a>>>b},
dH(a,b){return a>b},
gK(a){return A.b3(t.q)},
$iaa:1,
$ih:1,
$iQ:1}
J.cR.prototype={
gaG(a){var s
if(a>0)s=1
else s=a<0?-1:a
return s},
gd4(a){var s,r=a<0?-a-1:a,q=r
for(s=32;q>=4294967296;){q=this.v(q,4294967296)
s+=32}return s-Math.clz32(q)},
gK(a){return A.b3(t.S)},
$iy:1,
$ia:1}
J.e9.prototype={
gK(a){return A.b3(t.i)},
$iy:1}
J.b9.prototype={
bR(a,b,c){var s=b.length
if(c>s)throw A.c(A.J(c,0,s,null,null))
return new A.eW(b,a,c)},
bQ(a,b){return this.bR(a,b,0)},
fa(a,b,c){return A.nh(a,b,c,0)},
ck(a,b){var s
if(typeof b=="string")return A.b(a.split(b),t.s)
else{if(b instanceof A.cT){s=b.e
s=!(s==null?b.e=b.dZ():s)}else s=!1
if(s)return A.b(a.split(b.b),t.s)
else return this.e2(a,b)}},
aD(a,b,c,d){var s=A.bd(b,c,a.length)
return A.ni(a,b,s,d)},
e2(a,b){var s,r,q,p,o,n,m=A.b([],t.s)
for(s=J.lj(b,a),s=s.gq(s),r=0,q=1;s.j();){p=s.gn()
o=p.gbz()
n=p.gaK()
q=n-o
if(q===0&&r===o)continue
m.push(this.p(a,r,o))
r=n}if(r<a.length||q>0)m.push(this.O(a,r))
return m},
G(a,b,c){var s
if(c<0||c>a.length)throw A.c(A.J(c,0,a.length,null,null))
s=c+b.length
if(s>a.length)return!1
return b===a.substring(c,s)},
D(a,b){return this.G(a,b,0)},
p(a,b,c){return a.substring(b,A.bd(b,c,a.length))},
O(a,b){return this.p(a,b,null)},
a1(a){var s,r,q,p=a.trim(),o=p.length
if(o===0)return p
if(p.charCodeAt(0)===133){s=J.ou(p,1)
if(s===o)return""}else s=0
r=o-1
q=p.charCodeAt(r)===133?J.lE(p,r):o
if(s===0&&q===o)return p
return p.substring(s,q)},
fm(a){var s,r=a.trimEnd(),q=r.length
if(q===0)return r
s=q-1
if(r.charCodeAt(s)!==133)return r
return r.substring(0,J.lE(r,s))},
aF(a,b){var s,r
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.c(B.aO)
for(s=a,r="";;){if((b&1)===1)r=s+r
b=b>>>1
if(b===0)break
s+=s}return r},
f2(a,b,c){var s=b-a.length
if(s<=0)return a
return this.aF(c,s)+a},
aB(a,b,c){var s
if(c<0||c>a.length)throw A.c(A.J(c,0,a.length,null,null))
s=a.indexOf(b,c)
return s},
U(a,b){return this.aB(a,b,0)},
df(a,b,c){var s,r
if(c==null)c=a.length
else if(c<0||c>a.length)throw A.c(A.J(c,0,a.length,null,null))
s=b.length
r=a.length
if(c+s>r)c=r-s
return a.lastIndexOf(b,c)},
eX(a,b){return this.df(a,b,null)},
B(a,b){return A.rP(a,b,0)},
T(a,b){var s
if(a===b)s=0
else s=a<b?-1:1
return s},
l(a){return a},
gA(a){var s,r,q
for(s=a.length,r=0,q=0;q<s;++q){r=r+a.charCodeAt(q)&536870911
r=r+((r&524287)<<10)&536870911
r^=r>>6}r=r+((r&67108863)<<3)&536870911
r^=r>>11
return r+((r&16383)<<15)&536870911},
gK(a){return A.b3(t.N)},
gm(a){return a.length},
$iy:1,
$iaa:1,
$ii:1}
A.bi.prototype={
gq(a){return new A.dW(J.a2(this.gad()),A.q(this).h("dW<1,2>"))},
gm(a){return J.aN(this.gad())},
gI(a){return J.ll(this.gad())},
gai(a){return J.nV(this.gad())},
a2(a,b){var s=A.q(this)
return A.dV(J.kh(this.gad(),b),s.c,s.y[1])},
ab(a,b){var s=A.q(this)
return A.dV(J.o_(this.gad(),b),s.c,s.y[1])},
P(a,b){return A.q(this).y[1].a(J.fb(this.gad(),b))},
l(a){return J.b5(this.gad())}}
A.dW.prototype={
j(){return this.a.j()},
gn(){return this.$ti.y[1].a(this.a.gn())}}
A.bo.prototype={
gad(){return this.a}}
A.dn.prototype={$ij:1}
A.dk.prototype={
k(a,b){return this.$ti.y[1].a(J.nP(this.a,b))},
t(a,b,c){J.nQ(this.a,b,this.$ti.c.a(c))},
W(a,b,c,d,e){var s=this.$ti
J.nZ(this.a,b,c,A.dV(d,s.y[1],s.c),e)},
aq(a,b,c,d){return this.W(0,b,c,d,0)},
$ij:1,
$if:1}
A.aO.prototype={
bo(a,b){return new A.aO(this.a,this.$ti.h("@<1>").Z(b).h("aO<1,2>"))},
gad(){return this.a}}
A.cX.prototype={
l(a){return"LateInitializationError: "+this.a}}
A.dX.prototype={
gm(a){return this.a.length},
k(a,b){return this.a.charCodeAt(b)}}
A.jM.prototype={
$0(){return A.lB(null,t.H)},
$S:30}
A.hu.prototype={}
A.j.prototype={}
A.x.prototype={
gq(a){var s=this
return new A.v(s,s.gm(s),A.q(s).h("v<x.E>"))},
gI(a){return this.gm(this)===0},
dg(a,b,c){return new A.cY(this,b,A.q(this).h("@<x.E>").Z(c).h("cY<1,2>"))},
a2(a,b){return A.a4(this,b,null,A.q(this).h("x.E"))},
ab(a,b){return A.a4(this,0,A.am(b,"count",t.S),A.q(this).h("x.E"))}}
A.bK.prototype={
dL(a,b,c,d){var s,r=this.b
A.W(r,"start")
s=this.c
if(s!=null){A.W(s,"end")
if(r>s)throw A.c(A.J(r,0,s,"start",null))}},
ge4(){var s=J.aN(this.a),r=this.c
if(r==null||r>s)return s
return r},
gey(){var s=J.aN(this.a),r=this.b
if(r>s)return s
return r},
gm(a){var s,r=J.aN(this.a),q=this.b
if(q>=r)return 0
s=this.c
if(s==null||s>=r)return r-q
return s-q},
P(a,b){var s=this,r=s.gey()+b
if(b<0||r>=s.ge4())throw A.c(A.fO(b,s.gm(0),s,"index"))
return J.fb(s.a,r)},
a2(a,b){var s,r,q=this
A.W(b,"count")
s=q.b+b
r=q.c
if(r!=null&&s>=r)return new A.cK(q.$ti.h("cK<1>"))
return A.a4(q.a,s,r,q.$ti.c)},
ab(a,b){var s,r,q,p=this
A.W(b,"count")
s=p.c
r=p.b
if(s==null)return A.a4(p.a,r,B.a.aO(r,b),p.$ti.c)
else{q=B.a.aO(r,b)
if(s<q)return p
return A.a4(p.a,r,q,p.$ti.c)}},
aE(a,b){var s,r,q,p=this,o=p.b,n=p.a,m=J.L(n),l=m.gm(n),k=p.c
if(k!=null&&k<l)l=k
s=l-o
if(s<=0){n=p.$ti.c
return b?J.fS(0,n):J.kr(0,n)}r=A.V(s,m.P(n,o),b,p.$ti.c)
for(q=1;q<s;++q){r[q]=m.P(n,o+q)
if(m.gm(n)<l)throw A.c(A.a7(p))}return r},
b2(a){return this.aE(0,!0)}}
A.v.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
j(){var s,r=this,q=r.a,p=J.L(q),o=p.gm(q)
if(r.b!==o)throw A.c(A.a7(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.P(q,s);++r.c
return!0}}
A.bv.prototype={
gq(a){return new A.ee(J.a2(this.a),this.b,A.q(this).h("ee<1,2>"))},
gm(a){return J.aN(this.a)},
gI(a){return J.ll(this.a)},
P(a,b){return this.b.$1(J.fb(this.a,b))}}
A.cI.prototype={$ij:1}
A.ee.prototype={
j(){var s=this,r=s.b
if(r.j()){s.a=s.c.$1(r.gn())
return!0}s.a=null
return!1},
gn(){var s=this.a
return s==null?this.$ti.y[1].a(s):s}}
A.cY.prototype={
gm(a){return J.aN(this.a)},
P(a,b){return this.b.$1(J.fb(this.a,b))}}
A.af.prototype={
gq(a){return new A.dh(J.a2(this.a),this.b)}}
A.dh.prototype={
j(){var s,r
for(s=this.a,r=this.b;s.j();)if(r.$1(s.gn()))return!0
return!1},
gn(){return this.a.gn()}}
A.bL.prototype={
gq(a){var s=this.a
return new A.es(s.gq(s),this.b,A.q(this).h("es<1>"))}}
A.cJ.prototype={
gm(a){var s=this.a,r=s.gm(s)
s=this.b
if(B.a.dH(r,s))return s
return r},
$ij:1}
A.es.prototype={
j(){if(--this.b>=0)return this.a.j()
this.b=-1
return!1},
gn(){if(this.b<0){this.$ti.c.a(null)
return null}return this.a.gn()}}
A.bM.prototype={
gq(a){return new A.et(J.a2(this.a),this.b,this.$ti.h("et<1>"))}}
A.et.prototype={
j(){var s,r=this
if(r.c)return!1
s=r.a
if(!s.j()||!r.b.$1(s.gn())){r.c=!0
return!1}return!0},
gn(){if(this.c){this.$ti.c.a(null)
return null}return this.a.gn()}}
A.aW.prototype={
a2(a,b){A.dQ(b,"count")
A.W(b,"count")
return new A.aW(this.a,this.b+b,A.q(this).h("aW<1>"))},
gq(a){var s=this.a
return new A.ep(s.gq(s),this.b)}}
A.c_.prototype={
gm(a){var s=this.a,r=s.gm(s)-this.b
if(r>=0)return r
return 0},
a2(a,b){A.dQ(b,"count")
A.W(b,"count")
return new A.c_(this.a,this.b+b,this.$ti)},
$ij:1}
A.ep.prototype={
j(){var s,r
for(s=this.a,r=0;r<this.b;++r)s.j()
this.b=0
return s.j()},
gn(){return this.a.gn()}}
A.cK.prototype={
gq(a){return B.aH},
gI(a){return!0},
gm(a){return 0},
P(a,b){throw A.c(A.J(b,0,0,"index",null))},
a2(a,b){A.W(b,"count")
return this},
ab(a,b){A.W(b,"count")
return this},
aE(a,b){var s=J.kr(0,this.$ti.c)
return s}}
A.e1.prototype={
j(){return!1},
gn(){throw A.c(A.cP())}}
A.c0.prototype={}
A.df.prototype={
t(a,b,c){throw A.c(A.b_("Cannot modify an unmodifiable list"))},
W(a,b,c,d,e){throw A.c(A.b_("Cannot modify an unmodifiable list"))},
aq(a,b,c,d){return this.W(0,b,c,d,0)}}
A.cg.prototype={}
A.d8.prototype={
gm(a){return J.aN(this.a)},
P(a,b){var s=this.a,r=J.L(s)
return r.P(s,r.gm(s)-1-b)}}
A.dH.prototype={}
A.d.prototype={$r:"+(1,2)",$s:1}
A.bR.prototype={$r:"+(1,2,3)",$s:2}
A.bS.prototype={$r:"+(1,2,3,4)",$s:3}
A.bZ.prototype={
gI(a){return this.gm(this)===0},
l(a){return A.kv(this)},
gav(){return new A.aj(this.eL(),A.q(this).h("aj<a8<1,2>>"))},
eL(){var s=this
return function(){var r=0,q=1,p=[],o,n,m
return function $async$gav(a,b,c){if(b===1){p.push(c)
r=q}for(;;)switch(r){case 0:o=s.ga9(),o=o.gq(o),n=A.q(s).h("a8<1,2>")
case 2:if(!o.j()){r=3
break}m=o.gn()
r=4
return a.b=new A.a8(m,s.k(0,m),n),1
case 4:r=2
break
case 3:return 0
case 1:return a.c=p.at(-1),3}}}},
$iaG:1}
A.aF.prototype={
gm(a){return this.b.length},
gcF(){var s=this.$keys
if(s==null){s=Object.keys(this.a)
this.$keys=s}return s},
ag(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
k(a,b){if(!this.ag(b))return null
return this.b[this.a[b]]},
X(a,b){var s,r,q=this.gcF(),p=this.b
for(s=q.length,r=0;r<s;++r)b.$2(q[r],p[r])},
ga9(){return new A.dq(this.gcF(),this.$ti.h("dq<1>"))}}
A.dq.prototype={
gm(a){return this.a.length},
gI(a){return 0===this.a.length},
gai(a){return 0!==this.a.length},
gq(a){var s=this.a
return new A.cj(s,s.length,this.$ti.h("cj<1>"))}}
A.cj.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
j(){var s=this,r=s.c
if(r>=s.b){s.d=null
return!1}s.d=s.a[r]
s.c=r+1
return!0}}
A.cN.prototype={
bf(){var s=this,r=s.$map
if(r==null){r=new A.cV(s.$ti.h("cV<1,2>"))
A.n4(s.a,r)
s.$map=r}return r},
k(a,b){return this.bf().k(0,b)},
X(a,b){this.bf().X(0,b)},
ga9(){var s=this.bf()
return new A.Z(s,A.q(s).h("Z<1>"))},
gm(a){return this.bf().a}}
A.cG.prototype={
a4(a,b){A.og()}}
A.cH.prototype={
gm(a){return this.b},
gI(a){return this.b===0},
gai(a){return this.b!==0},
gq(a){var s,r=this,q=r.$keys
if(q==null){q=Object.keys(r.a)
r.$keys=q}s=q
return new A.cj(s,s.length,r.$ti.h("cj<1>"))},
B(a,b){if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)}}
A.fP.prototype={
F(a,b){if(b==null)return!1
return b instanceof A.bt&&this.a.F(0,b.a)&&A.kZ(this)===A.kZ(b)},
gA(a){return A.by(this.a,A.kZ(this),B.f,B.f,B.f,B.f)},
l(a){var s=B.c.N([A.b3(this.$ti.c)],", ")
return this.a.l(0)+" with "+("<"+s+">")}}
A.bt.prototype={
$2(a,b){return this.a.$1$2(a,b,this.$ti.y[0])},
$S(){return A.ru(A.j6(this.a),this.$ti)}}
A.hg.prototype={
$0(){return B.d.R(1000*this.a.now())},
$S:8}
A.da.prototype={}
A.hJ.prototype={
aa(a){var s,r,q=this,p=new RegExp(q.a).exec(a)
if(p==null)return null
s=Object.create(null)
r=q.b
if(r!==-1)s.arguments=p[r+1]
r=q.c
if(r!==-1)s.argumentsExpr=p[r+1]
r=q.d
if(r!==-1)s.expr=p[r+1]
r=q.e
if(r!==-1)s.method=p[r+1]
r=q.f
if(r!==-1)s.receiver=p[r+1]
return s}}
A.d6.prototype={
l(a){return"Null check operator used on a null value"}}
A.ea.prototype={
l(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.ev.prototype={
l(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.h4.prototype={
l(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.cM.prototype={}
A.dy.prototype={
l(a){var s,r=this.b
if(r!=null)return r
r=this.a
s=r!==null&&typeof r==="object"?r.stack:null
return this.b=s==null?"":s},
$iax:1}
A.bp.prototype={
l(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.nk(r==null?"unknown":r)+"'"},
gfs(){return this},
$C:"$1",
$R:1,
$D:null}
A.fA.prototype={$C:"$0",$R:0}
A.fB.prototype={$C:"$2",$R:2}
A.hH.prototype={}
A.hx.prototype={
l(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.nk(s)+"'"}}
A.cC.prototype={
F(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.cC))return!1
return this.$_target===b.$_target&&this.a===b.a},
gA(a){return(A.l3(this.a)^A.cb(this.$_target))>>>0},
l(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.el(this.a)+"'")}}
A.en.prototype={
l(a){return"RuntimeError: "+this.a}}
A.aS.prototype={
gm(a){return this.a},
gI(a){return this.a===0},
ga9(){return new A.Z(this,A.q(this).h("Z<1>"))},
gav(){return new A.ad(this,A.q(this).h("ad<1,2>"))},
ag(a){var s,r
if(typeof a=="string"){s=this.b
if(s==null)return!1
return s[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){r=this.c
if(r==null)return!1
return r[a]!=null}else return this.eR(a)},
eR(a){var s=this.d
if(s==null)return!1
return this.bt(this.cC(s,a),a)>=0},
k(a,b){var s,r,q,p,o=null
if(typeof b=="string"){s=this.b
if(s==null)return o
r=s[b]
q=r==null?o:r.b
return q}else if(typeof b=="number"&&(b&0x3fffffff)===b){p=this.c
if(p==null)return o
r=p[b]
q=r==null?o:r.b
return q}else return this.eS(b)},
eS(a){var s,r,q=this.d
if(q==null)return null
s=this.cC(q,a)
r=this.bt(s,a)
if(r<0)return null
return s[r].b},
t(a,b,c){var s,r,q,p,o,n,m=this
if(typeof b=="string"){s=m.b
m.co(s==null?m.b=m.bL():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=m.c
m.co(r==null?m.c=m.bL():r,b,c)}else{q=m.d
if(q==null)q=m.d=m.bL()
p=m.c2(b)
o=q[p]
if(o==null)q[p]=[m.bM(b,c)]
else{n=m.bt(o,b)
if(n>=0)o[n].b=c
else o.push(m.bM(b,c))}}},
f7(a,b){var s,r,q=this
if(q.ag(a)){s=q.k(0,a)
return s==null?A.q(q).y[1].a(s):s}r=b.$0()
q.t(0,a,r)
return r},
X(a,b){var s=this,r=s.e,q=s.r
while(r!=null){b.$2(r.a,r.b)
if(q!==s.r)throw A.c(A.a7(s))
r=r.c}},
co(a,b,c){var s=a[b]
if(s==null)a[b]=this.bM(b,c)
else s.b=c},
bM(a,b){var s=this,r=new A.fX(a,b)
if(s.e==null)s.e=s.f=r
else s.f=s.f.c=r;++s.a
s.r=s.r+1&1073741823
return r},
c2(a){return J.E(a)&1073741823},
cC(a,b){return a[this.c2(b)]},
bt(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.Y(a[r].a,b))return r
return-1},
l(a){return A.kv(this)},
bL(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s}}
A.fX.prototype={}
A.Z.prototype={
gm(a){return this.a.a},
gI(a){return this.a.a===0},
gq(a){var s=this.a
return new A.ec(s,s.r,s.e)}}
A.ec.prototype={
gn(){return this.d},
j(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.c(A.a7(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.a
r.c=s.c
return!0}}}
A.aT.prototype={
gm(a){return this.a.a},
gI(a){return this.a.a===0},
gq(a){var s=this.a
return new A.ed(s,s.r,s.e)}}
A.ed.prototype={
gn(){return this.d},
j(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.c(A.a7(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.b
r.c=s.c
return!0}}}
A.ad.prototype={
gm(a){return this.a.a},
gI(a){return this.a.a===0},
gq(a){var s=this.a
return new A.c4(s,s.r,s.e,this.$ti.h("c4<1,2>"))}}
A.c4.prototype={
gn(){var s=this.d
s.toString
return s},
j(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.c(A.a7(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=new A.a8(s.a,s.b,r.$ti.h("a8<1,2>"))
r.c=s.c
return!0}}}
A.cV.prototype={
c2(a){return A.r9(a)&1073741823},
bt(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.Y(a[r].a,b))return r
return-1}}
A.jx.prototype={
$1(a){return this.a(a)},
$S:19}
A.jy.prototype={
$2(a,b){return this.a(a,b)},
$S:38}
A.jz.prototype={
$1(a){return this.a(a)},
$S:29}
A.cm.prototype={
l(a){return this.cW(!1)},
cW(a){var s,r,q,p,o,n=this.e6(),m=this.be(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
o=m[q]
l=a?l+A.lX(o):l+A.u(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
e6(){var s,r=this.$s
while($.it.length<=r)$.it.push(null)
s=$.it[r]
if(s==null){s=this.dY()
$.it[r]=s}return s},
dY(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=t.K,j=J.cQ(l,k)
for(s=0;s<l;++s)j[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
j[q]=r[s]}}return A.lI(j,k)}}
A.eR.prototype={
be(){return[this.a,this.b]},
F(a,b){if(b==null)return!1
return b instanceof A.eR&&this.$s===b.$s&&J.Y(this.a,b.a)&&J.Y(this.b,b.b)},
gA(a){return A.by(this.$s,this.a,this.b,B.f,B.f,B.f)}}
A.eS.prototype={
be(){return[this.a,this.b,this.c]},
F(a,b){var s=this
if(b==null)return!1
return b instanceof A.eS&&s.$s===b.$s&&J.Y(s.a,b.a)&&J.Y(s.b,b.b)&&J.Y(s.c,b.c)},
gA(a){var s=this
return A.by(s.$s,s.a,s.b,s.c,B.f,B.f)}}
A.eT.prototype={
be(){return this.a},
F(a,b){if(b==null)return!1
return b instanceof A.eT&&this.$s===b.$s&&A.ps(this.a,b.a)},
gA(a){return A.by(this.$s,A.lL(this.a),B.f,B.f,B.f,B.f)}}
A.cT.prototype={
l(a){return"RegExp/"+this.a+"/"+this.b.flags},
gcH(){var s=this,r=s.c
if(r!=null)return r
r=s.b
return s.c=A.ks(s.a,r.multiline,!r.ignoreCase,r.unicode,r.dotAll,"g")},
gee(){var s=this,r=s.d
if(r!=null)return r
r=s.b
return s.d=A.ks(s.a,r.multiline,!r.ignoreCase,r.unicode,r.dotAll,"y")},
dZ(){var s,r=this.a
if(!B.b.B(r,"("))return!1
s=this.b.unicode?"u":""
return new RegExp("(?:)|"+r,s).exec("").length>1},
aw(a){var s=this.b.exec(a)
if(s==null)return null
return new A.ck(s)},
bR(a,b,c){var s=b.length
if(c>s)throw A.c(A.J(c,0,s,null,null))
return new A.ez(this,b,c)},
bQ(a,b){return this.bR(0,b,0)},
cA(a,b){var s,r=this.gcH()
r.lastIndex=b
s=r.exec(a)
if(s==null)return null
return new A.ck(s)},
e5(a,b){var s,r=this.gee()
r.lastIndex=b
s=r.exec(a)
if(s==null)return null
return new A.ck(s)}}
A.ck.prototype={
gbz(){return this.b.index},
gaK(){var s=this.b
return s.index+s[0].length},
k(a,b){return this.b[b]},
$ibw:1,
$iem:1}
A.ez.prototype={
gq(a){return new A.eA(this.a,this.b,this.c)}}
A.eA.prototype={
gn(){var s=this.d
return s==null?t.F.a(s):s},
j(){var s,r,q,p,o,n,m=this,l=m.b
if(l==null)return!1
s=m.c
r=l.length
if(s<=r){q=m.a
p=q.cA(l,s)
if(p!=null){m.d=p
o=p.gaK()
if(p.b.index===o){s=!1
if(q.b.unicode){q=m.c
n=q+1
if(n<r){r=l.charCodeAt(q)
if(r>=55296&&r<=56319){s=l.charCodeAt(n)
s=s>=56320&&s<=57343}}}o=(s?o+1:o)+1}m.c=o
return!0}}m.b=m.d=null
return!1}}
A.er.prototype={
gaK(){return this.a+this.c.length},
k(a,b){if(b!==0)throw A.c(A.lY(b,null))
return this.c},
$ibw:1,
gbz(){return this.a}}
A.eW.prototype={
gq(a){return new A.iy(this.a,this.b,this.c)}}
A.iy.prototype={
j(){var s,r,q=this,p=q.c,o=q.b,n=o.length,m=q.a,l=m.length
if(p+n>l){q.d=null
return!1}s=m.indexOf(o,p)
if(s<0){q.c=l+1
q.d=null
return!1}r=s+n
q.d=new A.er(s,o)
q.c=r===q.c?r+1:r
return!0},
gn(){var s=this.d
s.toString
return s}}
A.c7.prototype={
gK(a){return B.dZ},
d2(a,b,c){A.dK(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
d0(a,b,c){A.dK(a,b,c)
if(c==null)c=B.a.v(a.byteLength-b,4)
return new Float32Array(a,b,c)},
d1(a,b,c){c=B.a.v(a.byteLength-b,16)
return new A.au(A.lJ(a,b,c*4))},
d_(a,b,c){var s
A.dK(a,b,c)
s=new DataView(a,b,c)
return s},
$iy:1}
A.c6.prototype={$ic6:1}
A.au.prototype={
gK(a){return B.e1},
gu(a){return B.h.gu(this.a)},
gm(a){return this.a.length/4|0},
k(a,b){var s,r=this.a
A.aB(b,this,r.length/4|0)
s=b*4
return new A.bb(r[s],r[s+1],r[s+2],r[s+3])},
t(a,b,c){var s,r=this.a
A.aB(b,this,r.length/4|0)
s=b*4
r.$flags&2&&A.l(r)
r[s]=c.a
r[s+1]=c.b
r[s+2]=c.c
r[s+3]=c.d},
$ij:1,
$iy:1,
$ie:1,
$if:1,
$ic1:1}
A.f_.prototype={
gu(a){return new A.f0(this.a.buffer)}}
A.d4.prototype={
gu(a){if(((a.$flags|0)&2)!==0)return new A.f0(a.buffer)
else return a.buffer},
eb(a,b,c,d){var s=A.J(b,0,c,d,null)
throw A.c(s)},
cs(a,b,c,d){if(b>>>0!==b||b>c)this.eb(a,b,c,d)}}
A.f0.prototype={
d2(a,b,c){var s=A.lK(this.a,b,c)
s.$flags=3
return s},
d0(a,b,c){var s=A.lJ(this.a,b,c)
s.$flags=3
return s},
d1(a,b,c){return new A.f_(J.fa(this.a,b,c).a)},
d_(a,b,c){var s=A.oA(this.a,b,c)
s.$flags=3
return s}}
A.ef.prototype={
gK(a){return B.e_},
$iy:1}
A.c8.prototype={
gm(a){return a.length},
cQ(a,b,c,d,e){var s,r,q=a.length
this.cs(a,b,q,"start")
this.cs(a,c,q,"end")
if(b>c)throw A.c(A.J(b,0,c,null,null))
s=c-b
if(e<0)throw A.c(A.b6(e,null))
r=d.length
if(r-e<s)throw A.c(A.bJ("Not enough elements"))
if(e!==0||r!==s)d=d.subarray(e,e+s)
a.set(d,b)},
$iac:1}
A.bc.prototype={
k(a,b){A.aB(b,a,a.length)
return a[b]},
t(a,b,c){a.$flags&2&&A.l(a)
A.aB(b,a,a.length)
a[b]=c},
W(a,b,c,d,e){a.$flags&2&&A.l(a,5)
if(t.d4.b(d)){this.cQ(a,b,c,d,e)
return}this.cn(a,b,c,d,e)},
aq(a,b,c,d){return this.W(a,b,c,d,0)},
$ij:1,
$ie:1,
$if:1}
A.ae.prototype={
t(a,b,c){a.$flags&2&&A.l(a)
A.aB(b,a,a.length)
a[b]=c},
W(a,b,c,d,e){a.$flags&2&&A.l(a,5)
if(t.eB.b(d)){this.cQ(a,b,c,d,e)
return}this.cn(a,b,c,d,e)},
aq(a,b,c,d){return this.W(a,b,c,d,0)},
$ij:1,
$ie:1,
$if:1}
A.cZ.prototype={
gK(a){return B.e0},
$iy:1,
$ifF:1}
A.d_.prototype={
gK(a){return B.e2},
$iy:1,
$ifG:1}
A.d1.prototype={
gK(a){return B.e3},
k(a,b){A.aB(b,a,a.length)
return a[b]},
$iy:1}
A.d2.prototype={
gK(a){return B.e4},
k(a,b){A.aB(b,a,a.length)
return a[b]},
$iy:1,
$ifQ:1}
A.d3.prototype={
gK(a){return B.e5},
k(a,b){A.aB(b,a,a.length)
return a[b]},
$iy:1,
$icO:1}
A.eg.prototype={
gK(a){return B.e7},
k(a,b){A.aB(b,a,a.length)
return a[b]},
$iy:1}
A.eh.prototype={
gK(a){return B.e8},
k(a,b){A.aB(b,a,a.length)
return a[b]},
$iy:1}
A.d5.prototype={
gK(a){return B.e9},
gm(a){return a.length},
k(a,b){A.aB(b,a,a.length)
return a[b]},
$iy:1}
A.bx.prototype={
gK(a){return B.ea},
gm(a){return a.length},
k(a,b){A.aB(b,a,a.length)
return a[b]},
cm(a,b,c){return new Uint8Array(a.subarray(b,A.q4(b,c,a.length)))},
$iy:1,
$ibx:1,
$ia_:1}
A.bb.prototype={
l(a){var s=this
return"["+A.u(s.a)+", "+A.u(s.b)+", "+A.u(s.c)+", "+A.u(s.d)+"]"},
aO(a,b){var s,r,q,p=this,o=$.ke()
o.$flags&2&&A.l(o)
o[0]=p.a+b.a
s=o[0]
o[0]=p.b+b.b
r=o[0]
o[0]=p.c+b.c
q=o[0]
o[0]=p.d+b.d
return new A.bb(s,r,q,o[0])},
aF(a,b){var s,r,q,p=this,o=$.ke()
o.$flags&2&&A.l(o)
o[0]=p.a*b.a
s=o[0]
o[0]=p.b*b.b
r=o[0]
o[0]=p.c*b.c
q=o[0]
o[0]=p.d*b.d
return new A.bb(s,r,q,o[0])},
$iab:1}
A.eP.prototype={}
A.eQ.prototype={}
A.dt.prototype={}
A.du.prototype={}
A.dv.prototype={}
A.dw.prototype={}
A.f2.prototype={}
A.av.prototype={
h(a){return A.dE(v.typeUniverse,this,a)},
Z(a){return A.mo(v.typeUniverse,this,a)}}
A.eJ.prototype={}
A.eY.prototype={
l(a){return A.ag(this.a,null)}}
A.eI.prototype={
l(a){return this.a}}
A.dA.prototype={$iaY:1}
A.hT.prototype={
$1(a){var s=this.a,r=s.a
s.a=null
r.$0()},
$S:9}
A.hS.prototype={
$1(a){var s,r
this.a.a=a
s=this.b
r=this.c
s.firstChild?s.removeChild(r):s.appendChild(r)},
$S:62}
A.hU.prototype={
$0(){this.a.$0()},
$S:5}
A.hV.prototype={
$0(){this.a.$0()},
$S:5}
A.iz.prototype={
dN(a,b){if(self.setTimeout!=null)this.b=self.setTimeout(A.cv(new A.iA(this,b),0),a)
else throw A.c(A.b_("`setTimeout()` not found."))},
af(){if(self.setTimeout!=null){var s=this.b
if(s==null)return
self.clearTimeout(s)
this.b=null}else throw A.c(A.b_("Canceling a timer."))}}
A.iA.prototype={
$0(){this.a.b=null
this.b.$0()},
$S:0}
A.eB.prototype={
bV(a){var s,r=this
if(a==null)a=r.$ti.c.a(a)
if(!r.b)r.a.ac(a)
else{s=r.a
if(r.$ti.h("B<1>").b(a))s.cr(a)
else s.aV(a)}},
bW(a,b){var s=this.a
if(this.b)s.al(new A.I(a,b))
else s.aT(new A.I(a,b))}}
A.iK.prototype={
$1(a){return this.a.$2(0,a)},
$S:10}
A.iL.prototype={
$2(a,b){this.a.$2(1,new A.cM(a,b))},
$S:41}
A.j1.prototype={
$2(a,b){this.a(a,b)},
$S:54}
A.iI.prototype={
$0(){var s,r=this.a,q=r.a
q===$&&A.a6()
s=q.b
if((s&1)!==0?(q.ga7().e&4)!==0:(s&2)===0){r.b=!0
return}r=r.c!=null?2:0
this.b.$2(r,null)},
$S:0}
A.iJ.prototype={
$1(a){var s=this.a.c!=null?2:0
this.b.$2(s,null)},
$S:9}
A.eD.prototype={
dM(a,b){var s=new A.hX(a)
this.a=new A.bh(new A.hZ(s),null,new A.i_(this,s),new A.i0(this,a),b.h("bh<0>"))}}
A.hX.prototype={
$0(){A.jR(new A.hY(this.a))},
$S:5}
A.hY.prototype={
$0(){this.a.$2(0,null)},
$S:0}
A.hZ.prototype={
$0(){this.a.$0()},
$S:0}
A.i_.prototype={
$0(){var s=this.a
if(s.b){s.b=!1
this.b.$0()}},
$S:0}
A.i0.prototype={
$0(){var s=this.a,r=s.a
r===$&&A.a6()
if((r.b&4)===0){s.c=new A.p($.t,t._)
if(s.b){s.b=!1
A.jR(new A.hW(this.b))}return s.c}},
$S:57}
A.hW.prototype={
$0(){this.a.$2(2,null)},
$S:0}
A.dp.prototype={
l(a){return"IterationMarker("+this.b+", "+A.u(this.a)+")"}}
A.aK.prototype={
gn(){return this.b},
er(a,b){var s,r,q
a=a
b=b
s=this.a
for(;;)try{r=s(this,a,b)
return r}catch(q){b=q
a=1}},
j(){var s,r,q,p,o=this,n=null,m=0
for(;;){s=o.d
if(s!=null)try{if(s.j()){o.b=s.gn()
return!0}else o.d=null}catch(r){n=r
m=1
o.d=null}q=o.er(m,n)
if(1===q)return!0
if(0===q){o.b=null
p=o.e
if(p==null||p.length===0){o.a=A.mi
return!1}o.a=p.pop()
m=0
n=null
continue}if(2===q){m=0
n=null
continue}if(3===q){n=o.c
o.c=null
p=o.e
if(p==null||p.length===0){o.b=null
o.a=A.mi
throw n
return!1}o.a=p.pop()
m=1
continue}throw A.c(A.bJ("sync*"))}return!1},
ft(a){var s,r,q=this
if(a instanceof A.aj){s=a.a()
r=q.e
if(r==null)r=q.e=[]
r.push(q.a)
q.a=s
return 2}else{q.d=J.a2(a)
return 2}}}
A.aj.prototype={
gq(a){return new A.aK(this.a())}}
A.I.prototype={
l(a){return A.u(this.a)},
$iA:1,
gaQ(){return this.b}}
A.fH.prototype={
$0(){this.c.a(null)
this.b.bF(null)},
$S:0}
A.hI.prototype={
l(a){var s=this.b.l(0)
return"TimeoutException after "+s+": "+this.a}}
A.eF.prototype={
bW(a,b){var s=this.a
if((s.a&30)!==0)throw A.c(A.bJ("Future already completed"))
s.aT(A.mI(a,b))},
d7(a){return this.bW(a,null)}}
A.di.prototype={
bV(a){var s=this.a
if((s.a&30)!==0)throw A.c(A.bJ("Future already completed"))
s.ac(a)}}
A.bj.prototype={
eZ(a){if((this.c&15)!==6)return!0
return this.b.b.cb(this.d,a.a)},
eN(a){var s,r=this.e,q=null,p=a.a,o=this.b.b
if(t.R.b(r))q=o.fc(r,p,a.b)
else q=o.cb(r,p)
try{p=q
return p}catch(s){if(t.eK.b(A.U(s))){if((this.c&1)!==0)throw A.c(A.b6("The error handler of Future.then must return a value of the returned future's type","onError"))
throw A.c(A.b6("The error handler of Future.catchError must return a value of the future's type","onError"))}else throw s}}}
A.p.prototype={
bx(a,b,c){var s,r,q=$.t
if(q===B.j){if(b!=null&&!t.R.b(b)&&!t.A.b(b))throw A.c(A.ki(b,"onError",u.b))}else if(b!=null)b=A.qM(b,q)
s=new A.p(q,c.h("p<0>"))
r=b==null?1:3
this.b9(new A.bj(s,r,a,b,this.$ti.h("@<1>").Z(c).h("bj<1,2>")))
return s},
dt(a,b){return this.bx(a,null,b)},
cU(a,b,c){var s=new A.p($.t,c.h("p<0>"))
this.b9(new A.bj(s,19,a,b,this.$ti.h("@<1>").Z(c).h("bj<1,2>")))
return s},
b3(a){var s=this.$ti,r=new A.p($.t,s)
this.b9(new A.bj(r,8,a,null,s.h("bj<1,1>")))
return r},
eu(a){this.a=this.a&1|16
this.c=a},
ba(a){this.a=a.a&30|this.a&1
this.c=a.c},
b9(a){var s=this,r=s.a
if(r<=3){a.a=s.c
s.c=a}else{if((r&4)!==0){r=s.c
if((r.a&24)===0){r.b9(a)
return}s.ba(r)}A.b2(null,null,s.b,new A.i6(s,a))}},
cM(a){var s,r,q,p,o,n=this,m={}
m.a=a
if(a==null)return
s=n.a
if(s<=3){r=n.c
n.c=a
if(r!=null){q=a.a
for(p=a;q!=null;p=q,q=o)o=q.a
p.a=r}}else{if((s&4)!==0){s=n.c
if((s.a&24)===0){s.cM(a)
return}n.ba(s)}m.a=n.bj(a)
A.b2(null,null,n.b,new A.ib(m,n))}},
aW(){var s=this.c
this.c=null
return this.bj(s)},
bj(a){var s,r,q
for(s=a,r=null;s!=null;r=s,s=q){q=s.a
s.a=r}return r},
bF(a){var s,r=this
if(r.$ti.h("B<1>").b(a))A.i9(a,r,!0)
else{s=r.aW()
r.a=8
r.c=a
A.bO(r,s)}},
aV(a){var s=this,r=s.aW()
s.a=8
s.c=a
A.bO(s,r)},
dX(a){var s,r,q=this
if((a.a&16)!==0){s=q.b===a.b
s=!(s||s)}else s=!1
if(s)return
r=q.aW()
q.ba(a)
A.bO(q,r)},
al(a){var s=this.aW()
this.eu(a)
A.bO(this,s)},
dW(a,b){this.al(new A.I(a,b))},
ac(a){if(this.$ti.h("B<1>").b(a)){this.cr(a)
return}this.cp(a)},
cp(a){this.a^=2
A.b2(null,null,this.b,new A.i8(this,a))},
cr(a){A.i9(a,this,!1)
return},
aT(a){this.a^=2
A.b2(null,null,this.b,new A.i7(this,a))},
fj(a){var s,r=this,q={}
if((r.a&24)!==0){q=new A.p($.t,r.$ti)
q.ac(r)
return q}s=new A.p($.t,r.$ti)
q.a=null
q.a=A.m6(a,new A.ii(s,a))
r.bx(new A.ij(q,r,s),new A.ik(q,s),t.P)
return s},
$iB:1}
A.i6.prototype={
$0(){A.bO(this.a,this.b)},
$S:0}
A.ib.prototype={
$0(){A.bO(this.b,this.a.a)},
$S:0}
A.ia.prototype={
$0(){A.i9(this.a.a,this.b,!0)},
$S:0}
A.i8.prototype={
$0(){this.a.aV(this.b)},
$S:0}
A.i7.prototype={
$0(){this.a.al(this.b)},
$S:0}
A.ie.prototype={
$0(){var s,r,q,p,o,n,m,l,k=this,j=null
try{q=k.a.a
j=q.b.b.dq(q.d)}catch(p){s=A.U(p)
r=A.a1(p)
if(k.c&&k.b.a.c.a===s){q=k.a
q.c=k.b.a.c}else{q=s
o=r
if(o==null)o=A.cz(q)
n=k.a
n.c=new A.I(q,o)
q=n}q.b=!0
return}if(j instanceof A.p&&(j.a&24)!==0){if((j.a&16)!==0){q=k.a
q.c=j.c
q.b=!0}return}if(j instanceof A.p){m=k.b.a
l=new A.p(m.b,m.$ti)
j.bx(new A.ig(l,m),new A.ih(l),t.H)
q=k.a
q.c=l
q.b=!1}},
$S:0}
A.ig.prototype={
$1(a){this.a.dX(this.b)},
$S:9}
A.ih.prototype={
$2(a,b){this.a.al(new A.I(a,b))},
$S:11}
A.id.prototype={
$0(){var s,r,q,p,o,n
try{q=this.a
p=q.a
q.c=p.b.b.cb(p.d,this.b)}catch(o){s=A.U(o)
r=A.a1(o)
q=s
p=r
if(p==null)p=A.cz(q)
n=this.a
n.c=new A.I(q,p)
n.b=!0}},
$S:0}
A.ic.prototype={
$0(){var s,r,q,p,o,n,m,l=this
try{s=l.a.a.c
p=l.b
if(p.a.eZ(s)&&p.a.e!=null){p.c=p.a.eN(s)
p.b=!1}}catch(o){r=A.U(o)
q=A.a1(o)
p=l.a.a.c
if(p.a===r){n=l.b
n.c=p
p=n}else{p=r
n=q
if(n==null)n=A.cz(p)
m=l.b
m.c=new A.I(p,n)
p=m}p.b=!0}},
$S:0}
A.ii.prototype={
$0(){var s=A.m3()
this.a.al(new A.I(new A.hI("Future not completed",this.b),s))},
$S:0}
A.ij.prototype={
$1(a){var s=this.a.a
if(s.b!=null){s.af()
this.c.aV(a)}},
$S(){return this.b.$ti.h("N(1)")}}
A.ik.prototype={
$2(a,b){var s=this.a.a
if(s.b!=null){s.af()
this.b.al(new A.I(a,b))}},
$S:11}
A.eC.prototype={}
A.ce.prototype={
gm(a){var s={},r=new A.p($.t,t.fJ)
s.a=0
this.bw(new A.hC(s,this),!0,new A.hD(s,r),r.gdV())
return r}}
A.hA.prototype={
$1(a){var s,r,q,p,o,n,m,l={}
l.a=null
try{l.a=new A.aK(this.a.a())}catch(p){s=A.U(p)
r=A.a1(p)
l=s
o=r
n=A.iQ(l,o)
l=new A.I(l,o==null?A.cz(l):o)
q=l
a.cY(q.a,q.b)
a.bU()
return}m=$.t
l.b=!0
o=new A.hB(l,a,m)
a.f=new A.hz(l,m,o)
A.b2(null,null,m,o)},
$S(){return this.b.h("~(kx<0>)")}}
A.hB.prototype={
$0(){var s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.b
if((g.b&1)!==0)l=(g.ga7().e&4)!==0
else l=!0
if(l){h.a.b=!1
return}s=null
try{s=h.a.a.j()}catch(k){r=A.U(k)
q=A.a1(k)
l=r
j=q
i=A.iQ(l,j)
l=new A.I(l,j==null?A.cz(l):j)
p=l
g.cZ(p.a,p.b)
g.d6()
return}if(s){try{l=h.a.a.b
j=g.b
if(j>=4)A.an(g.ar())
if((j&1)!==0)g.ga7().b8(l)}catch(k){o=A.U(k)
n=A.a1(k)
l=o
j=n
i=A.iQ(l,j)
l=new A.I(l,j==null?A.cz(l):j)
m=l
g.cZ(m.a,m.b)}if((g.b&1)!==0){g=g.ga7().e
g=(g&4)===0}else g=!1
if(g)A.b2(null,null,h.c,h)
else h.a.b=!1}else g.d6()},
$S:0}
A.hz.prototype={
$0(){var s=this.a
if(!s.b){s.b=!0
A.b2(null,null,this.b,this.c)}},
$S:0}
A.hC.prototype={
$1(a){++this.a.a},
$S(){return A.q(this.b).h("~(1)")}}
A.hD.prototype={
$0(){this.b.bF(this.a.a)},
$S:0}
A.cn.prototype={
gem(){if((this.b&8)===0)return this.a
return this.a.c},
bH(){var s,r,q=this
if((q.b&8)===0){s=q.a
return s==null?q.a=new A.cl():s}r=q.a
s=r.c
return s==null?r.c=new A.cl():s},
ga7(){var s=this.a
return(this.b&8)!==0?s.c:s},
ar(){if((this.b&4)!==0)return new A.bf("Cannot add event after closing")
return new A.bf("Cannot add event while adding a stream")},
eA(a,b){var s,r,q,p=this,o=p.b
if(o>=4)throw A.c(p.ar())
if((o&2)!==0){o=new A.p($.t,t._)
o.ac(null)
return o}o=p.a
s=b===!0
r=new A.p($.t,t._)
q=s?A.pa(p):p.gdQ()
q=a.bw(p.gdO(),s,p.gdT(),q)
s=p.b
if((s&1)!==0?(p.ga7().e&4)!==0:(s&2)===0)q.c6()
p.a=new A.eV(o,r,q)
p.b|=8
return r},
cz(){var s=this.c
if(s==null)s=this.c=(this.b&2)!==0?$.dO():new A.p($.t,t.U)
return s},
cY(a,b){var s
if(this.b>=4)throw A.c(this.ar())
s=A.mI(a,b)
this.aS(s.a,s.b)},
bU(){var s=this,r=s.b
if((r&4)!==0)return s.cz()
if(r>=4)throw A.c(s.ar())
r=s.b=r|4
if((r&1)!==0)s.bl()
else if((r&3)===0)s.bH().a4(0,B.L)
return s.cz()},
b8(a){var s=this.b
if((s&1)!==0)this.bk(a)
else if((s&3)===0)this.bH().a4(0,new A.ci(a))},
aS(a,b){var s=this.b
if((s&1)!==0)this.bm(a,b)
else if((s&3)===0)this.bH().a4(0,new A.dm(a,b))},
bb(){var s=this.a
this.a=s.c
this.b&=4294967287
s.a.ac(null)},
cR(a,b,c,d){var s,r,q,p,o,n,m=this
if((m.b&3)!==0)throw A.c(A.bJ("Stream has already been listened to."))
s=$.t
r=d?1:0
q=A.pg(s,b)
p=new A.dl(m,a,q,c,s,r|32)
o=m.gem()
if(((m.b|=1)&8)!==0){n=m.a
n.c=p
n.b.c9()}else m.a=p
p.ev(o)
p.bK(new A.ix(m))
return p},
ep(a){var s,r,q,p,o,n,m,l=this,k=null
if((l.b&8)!==0)k=l.a.af()
l.a=null
l.b=l.b&4294967286|2
s=l.r
if(s!=null)if(k==null)try{r=s.$0()
if(r instanceof A.p)k=r}catch(o){q=A.U(o)
p=A.a1(o)
n=new A.p($.t,t.U)
n.aT(new A.I(q,p))
k=n}else k=k.b3(s)
m=new A.iw(l)
if(k!=null)k=k.b3(m)
else m.$0()
return k}}
A.ix.prototype={
$0(){A.kS(this.a.d)},
$S:0}
A.iw.prototype={
$0(){var s=this.a.c
if(s!=null&&(s.a&30)===0)s.ac(null)},
$S:0}
A.eE.prototype={
bk(a){this.ga7().aI(new A.ci(a))},
bm(a,b){this.ga7().aI(new A.dm(a,b))},
bl(){this.ga7().aI(B.L)}}
A.bh.prototype={}
A.ch.prototype={
gA(a){return(A.cb(this.a)^892482866)>>>0},
F(a,b){if(b==null)return!1
if(this===b)return!0
return b instanceof A.ch&&b.a===this.a}}
A.dl.prototype={
cI(){return this.w.ep(this)},
bg(){var s=this.w
if((s.b&8)!==0)s.a.b.c6()
A.kS(s.e)},
bh(){var s=this.w
if((s.b&8)!==0)s.a.b.c9()
A.kS(s.f)}}
A.ey.prototype={
af(){var s=this.b.af()
return s.b3(new A.hQ(this))}}
A.hR.prototype={
$2(a,b){var s=this.a
s.aS(a,b)
s.bb()},
$S:11}
A.hQ.prototype={
$0(){this.a.a.ac(null)},
$S:5}
A.eV.prototype={}
A.dj.prototype={
ev(a){var s=this
if(a==null)return
s.r=a
if(a.c!=null){s.e=(s.e|128)>>>0
a.b4(s)}},
c6(){var s,r,q=this,p=q.e
if((p&8)!==0)return
s=(p+256|4)>>>0
q.e=s
if(p<256){r=q.r
if(r!=null)if(r.a===1)r.a=3}if((p&4)===0&&(s&64)===0)q.bK(q.gcJ())},
c9(){var s=this,r=s.e
if((r&8)!==0)return
if(r>=256){r=s.e=r-256
if(r<256)if((r&128)!==0&&s.r.c!=null)s.r.b4(s)
else{r=(r&4294967291)>>>0
s.e=r
if((r&64)===0)s.bK(s.gcK())}}},
af(){var s=this,r=(s.e&4294967279)>>>0
s.e=r
if((r&8)===0)s.bB()
r=s.f
return r==null?$.dO():r},
bB(){var s,r=this,q=r.e=(r.e|8)>>>0
if((q&128)!==0){s=r.r
if(s.a===1)s.a=3}if((q&64)===0)r.r=null
r.f=r.cI()},
b8(a){var s=this.e
if((s&8)!==0)return
if(s<64)this.bk(a)
else this.aI(new A.ci(a))},
aS(a,b){var s
if(t.C.b(a))A.kA(a,b)
s=this.e
if((s&8)!==0)return
if(s<64)this.bm(a,b)
else this.aI(new A.dm(a,b))},
bb(){var s=this,r=s.e
if((r&8)!==0)return
r=(r|2)>>>0
s.e=r
if(r<64)s.bl()
else s.aI(B.L)},
bg(){},
bh(){},
cI(){return null},
aI(a){var s,r=this,q=r.r
if(q==null)q=r.r=new A.cl()
q.a4(0,a)
s=r.e
if((s&128)===0){s=(s|128)>>>0
r.e=s
if(s<256)q.b4(r)}},
bk(a){var s=this,r=s.e
s.e=(r|64)>>>0
s.d.ds(s.a,a)
s.e=(s.e&4294967231)>>>0
s.bD((r&4)!==0)},
bm(a,b){var s,r=this,q=r.e,p=new A.i2(r,a,b)
if((q&1)!==0){r.e=(q|16)>>>0
r.bB()
s=r.f
if(s!=null&&s!==$.dO())s.b3(p)
else p.$0()}else{p.$0()
r.bD((q&4)!==0)}},
bl(){var s,r=this,q=new A.i1(r)
r.bB()
r.e=(r.e|16)>>>0
s=r.f
if(s!=null&&s!==$.dO())s.b3(q)
else q.$0()},
bK(a){var s=this,r=s.e
s.e=(r|64)>>>0
a.$0()
s.e=(s.e&4294967231)>>>0
s.bD((r&4)!==0)},
bD(a){var s,r,q=this,p=q.e
if((p&128)!==0&&q.r.c==null){p=q.e=(p&4294967167)>>>0
s=!1
if((p&4)!==0)if(p<256){s=q.r
s=s==null?null:s.c==null
s=s!==!1}if(s){p=(p&4294967291)>>>0
q.e=p}}for(;;a=r){if((p&8)!==0){q.r=null
return}r=(p&4)!==0
if(a===r)break
q.e=(p^64)>>>0
if(r)q.bg()
else q.bh()
p=(q.e&4294967231)>>>0
q.e=p}if((p&128)!==0&&p<256)q.r.b4(q)}}
A.i2.prototype={
$0(){var s,r,q=this.a,p=q.e
if((p&8)!==0&&(p&16)===0)return
q.e=(p|64)>>>0
s=q.b
p=this.b
r=q.d
if(t.E.b(s))r.ff(s,p,this.c)
else r.ds(s,p)
q.e=(q.e&4294967231)>>>0},
$S:0}
A.i1.prototype={
$0(){var s=this.a,r=s.e
if((r&16)===0)return
s.e=(r|74)>>>0
s.d.dr(s.c)
s.e=(s.e&4294967231)>>>0},
$S:0}
A.dz.prototype={
bw(a,b,c,d){return this.a.cR(a,d,c,b)}}
A.eH.prototype={
gaZ(){return this.a},
saZ(a){return this.a=a}}
A.ci.prototype={
c7(a){a.bk(this.b)}}
A.dm.prototype={
c7(a){a.bm(this.b,this.c)}}
A.i3.prototype={
c7(a){a.bl()},
gaZ(){return null},
saZ(a){throw A.c(A.bJ("No events after a done."))}}
A.cl.prototype={
b4(a){var s=this,r=s.a
if(r===1)return
if(r>=1){s.a=1
return}A.jR(new A.is(s,a))
s.a=1},
a4(a,b){var s=this,r=s.c
if(r==null)s.b=s.c=b
else{r.saZ(b)
s.c=b}}}
A.is.prototype={
$0(){var s,r,q=this.a,p=q.a
q.a=0
if(p===3)return
s=q.b
r=s.gaZ()
q.b=r
if(r==null)q.c=null
s.c7(this.b)},
$S:0}
A.co.prototype={
gn(){if(this.c)return this.b
return null},
j(){var s,r=this,q=r.a
if(q!=null){if(r.c){s=new A.p($.t,t.h)
r.b=s
r.c=!1
q.c9()
return s}throw A.c(A.bJ("Already waiting for next."))}return r.ea()},
ea(){var s,r,q=this,p=q.b
if(p!=null){s=new A.p($.t,t.h)
q.b=s
r=p.bw(q.gef(),!0,q.geh(),q.gej())
if(q.b!=null)q.a=r
return s}return $.np()},
af(){var s=this,r=s.a,q=s.b
s.b=null
if(r!=null){s.a=null
if(!s.c)q.ac(!1)
else s.c=!1
return r.af()}return $.dO()},
eg(a){var s,r,q=this
if(q.a==null)return
s=q.b
q.b=a
q.c=!0
s.bF(!0)
if(q.c){r=q.a
if(r!=null)r.c6()}},
ek(a,b){var s=this,r=s.a,q=s.b
s.b=s.a=null
if(r!=null)q.al(new A.I(a,b))
else q.aT(new A.I(a,b))},
ei(){var s=this,r=s.a,q=s.b
s.b=s.a=null
if(r!=null)q.aV(!1)
else q.cp(!1)}}
A.dr.prototype={
bw(a,b,c,d){var s=null,r=new A.ds(s,s,s,s,this.$ti.h("ds<1>"))
r.d=new A.ir(this,r)
return r.cR(a,d,c,b)}}
A.ir.prototype={
$0(){this.a.b.$1(this.b)},
$S:0}
A.ds.prototype={
cZ(a,b){var s=this.b
if(s>=4)throw A.c(this.ar())
if((s&1)!==0){s=this.ga7()
s.aS(a,b)}},
d6(){var s=this,r=s.b
if((r&4)!==0)return
if(r>=4)throw A.c(s.ar())
r|=4
s.b=r
if((r&1)!==0)s.ga7().bb()},
$ikx:1}
A.iG.prototype={}
A.iu.prototype={
dr(a){var s,r,q
try{if(B.j===$.t){a.$0()
return}A.mS(null,null,this,a)}catch(q){s=A.U(q)
r=A.a1(q)
A.cs(s,r)}},
fh(a,b){var s,r,q
try{if(B.j===$.t){a.$1(b)
return}A.mU(null,null,this,a,b)}catch(q){s=A.U(q)
r=A.a1(q)
A.cs(s,r)}},
ds(a,b){return this.fh(a,b,t.z)},
fe(a,b,c){var s,r,q
try{if(B.j===$.t){a.$2(b,c)
return}A.mT(null,null,this,a,b,c)}catch(q){s=A.U(q)
r=A.a1(q)
A.cs(s,r)}},
ff(a,b,c){var s=t.z
return this.fe(a,b,c,s,s)},
bS(a){return new A.iv(this,a)},
fb(a){if($.t===B.j)return a.$0()
return A.mS(null,null,this,a)},
dq(a){return this.fb(a,t.z)},
fg(a,b){if($.t===B.j)return a.$1(b)
return A.mU(null,null,this,a,b)},
cb(a,b){var s=t.z
return this.fg(a,b,s,s)},
fd(a,b,c){if($.t===B.j)return a.$2(b,c)
return A.mT(null,null,this,a,b,c)},
fc(a,b,c){var s=t.z
return this.fd(a,b,c,s,s,s)},
f8(a){return a},
c8(a){var s=t.z
return this.f8(a,s,s,s)}}
A.iv.prototype={
$0(){return this.a.dr(this.b)},
$S:0}
A.iX.prototype={
$0(){A.ol(this.a,this.b)},
$S:0}
A.b0.prototype={
gq(a){var s=this,r=new A.eO(s,s.r,A.q(s).h("eO<1>"))
r.c=s.e
return r},
gm(a){return this.a},
gI(a){return this.a===0},
gai(a){return this.a!==0},
B(a,b){var s,r
if(typeof b=="string"&&b!=="__proto__"){s=this.b
if(s==null)return!1
return s[b]!=null}else if(typeof b=="number"&&(b&1073741823)===b){r=this.c
if(r==null)return!1
return r[b]!=null}else return this.e0(b)},
e0(a){var s=this.d
if(s==null)return!1
return this.cB(s[this.cv(a)],a)>=0},
a4(a,b){var s,r,q=this
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.cu(s==null?q.b=A.kH():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.cu(r==null?q.c=A.kH():r,b)}else return q.dU(b)},
dU(a){var s,r,q=this,p=q.d
if(p==null)p=q.d=A.kH()
s=q.cv(a)
r=p[s]
if(r==null)p[s]=[q.bE(a)]
else{if(q.cB(r,a)>=0)return!1
r.push(q.bE(a))}return!0},
cu(a,b){if(a[b]!=null)return!1
a[b]=this.bE(b)
return!0},
bE(a){var s=this,r=new A.iq(a)
if(s.e==null)s.e=s.f=r
else s.f=s.f.b=r;++s.a
s.r=s.r+1&1073741823
return r},
cv(a){return J.E(a)&1073741823},
cB(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.Y(a[r].a,b))return r
return-1}}
A.iq.prototype={}
A.eO.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
j(){var s=this,r=s.c,q=s.a
if(s.b!==q.r)throw A.c(A.a7(q))
else if(r==null){s.d=null
return!1}else{s.d=r.a
s.c=r.b
return!0}}}
A.m.prototype={
gq(a){return new A.v(a,this.gm(a),A.aD(a).h("v<m.E>"))},
P(a,b){return this.k(a,b)},
gI(a){return this.gm(a)===0},
gai(a){return!this.gI(a)},
N(a,b){var s
if(this.gm(a)===0)return""
s=A.kE("",a,b)
return s.charCodeAt(0)==0?s:s},
a2(a,b){return A.a4(a,b,null,A.aD(a).h("m.E"))},
ab(a,b){return A.a4(a,0,A.am(b,"count",t.S),A.aD(a).h("m.E"))},
aE(a,b){var s,r,q,p,o=this
if(o.gI(a)){s=J.fS(0,A.aD(a).h("m.E"))
return s}r=o.k(a,0)
q=A.V(o.gm(a),r,!0,A.aD(a).h("m.E"))
for(p=1;p<o.gm(a);++p)q[p]=o.k(a,p)
return q},
b2(a){return this.aE(a,!0)},
bo(a,b){return new A.aO(a,A.aD(a).h("@<m.E>").Z(b).h("aO<1,2>"))},
ah(a,b,c,d){var s
A.bd(b,c,this.gm(a))
for(s=b;s<c;++s)this.t(a,s,d)},
W(a,b,c,d,e){var s,r,q,p,o
A.bd(b,c,this.gm(a))
s=c-b
if(s===0)return
A.W(e,"skipCount")
if(t.j.b(d)){r=e
q=d}else{q=J.kh(d,e).aE(0,!1)
r=0}p=J.L(q)
if(r+s>p.gm(q))throw A.c(A.lC())
if(r<b)for(o=s-1;o>=0;--o)this.t(a,b+o,p.k(q,r+o))
else for(o=0;o<s;++o)this.t(a,b+o,p.k(q,r+o))},
aq(a,b,c,d){return this.W(a,b,c,d,0)},
ak(a,b,c){this.aq(a,b,b+c.length,c)},
l(a){return A.kq(a,"[","]")},
$ij:1,
$ie:1,
$if:1}
A.H.prototype={
X(a,b){var s,r,q,p
for(s=this.ga9(),s=s.gq(s),r=A.q(this).h("H.V");s.j();){q=s.gn()
p=this.k(0,q)
b.$2(q,p==null?r.a(p):p)}},
gav(){return this.ga9().dg(0,new A.fZ(this),A.q(this).h("a8<H.K,H.V>"))},
gm(a){var s=this.ga9()
return s.gm(s)},
gI(a){var s=this.ga9()
return s.gI(s)},
l(a){return A.kv(this)},
$iaG:1}
A.fZ.prototype={
$1(a){var s=this.a,r=s.k(0,a)
if(r==null)r=A.q(s).h("H.V").a(r)
return new A.a8(a,r,A.q(s).h("a8<H.K,H.V>"))},
$S(){return A.q(this.a).h("a8<H.K,H.V>(H.K)")}}
A.h_.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.u(a)
r.a=(r.a+=s)+": "
s=A.u(b)
r.a+=s},
$S:16}
A.be.prototype={
gI(a){return this.gm(this)===0},
gai(a){return this.gm(this)!==0},
ao(a,b){var s
for(s=b.gq(b);s.j();)this.a4(0,s.gn())},
l(a){return A.kq(this,"{","}")},
ab(a,b){return A.m5(this,b,A.q(this).c)},
a2(a,b){return A.m_(this,b,A.q(this).c)},
P(a,b){var s,r
A.W(b,"index")
s=this.gq(this)
for(r=b;s.j();){if(r===0)return s.gn();--r}throw A.c(A.fO(b,b-r,this,"index"))},
$ij:1,
$ie:1,
$ibF:1}
A.dx.prototype={}
A.eL.prototype={
k(a,b){var s,r=this.b
if(r==null)return this.c.k(0,b)
else if(typeof b!="string")return null
else{s=r[b]
return typeof s=="undefined"?this.en(b):s}},
gm(a){return this.b==null?this.c.a:this.bc().length},
gI(a){return this.gm(0)===0},
ga9(){if(this.b==null){var s=this.c
return new A.Z(s,A.q(s).h("Z<1>"))}return new A.eM(this)},
X(a,b){var s,r,q,p,o=this
if(o.b==null)return o.c.X(0,b)
s=o.bc()
for(r=0;r<s.length;++r){q=s[r]
p=o.b[q]
if(typeof p=="undefined"){p=A.iN(o.a[q])
o.b[q]=p}b.$2(q,p)
if(s!==o.c)throw A.c(A.a7(o))}},
bc(){var s=this.c
if(s==null)s=this.c=A.b(Object.keys(this.a),t.s)
return s},
en(a){var s
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
s=A.iN(this.a[a])
return this.b[a]=s}}
A.eM.prototype={
gm(a){return this.a.gm(0)},
P(a,b){var s=this.a
return s.b==null?s.ga9().P(0,b):s.bc()[b]},
gq(a){var s=this.a
if(s.b==null){s=s.ga9()
s=s.gq(s)}else{s=s.bc()
s=new J.bX(s,s.length,A.a0(s).h("bX<1>"))}return s}}
A.iE.prototype={
$0(){var s,r
try{s=new TextDecoder("utf-8",{fatal:true})
return s}catch(r){}return null},
$S:17}
A.iD.prototype={
$0(){var s,r
try{s=new TextDecoder("utf-8",{fatal:false})
return s}catch(r){}return null},
$S:17}
A.fc.prototype={
f1(a0,a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a="Invalid base64 encoding length "
a2=A.bd(a1,a2,a0.length)
s=$.nE()
for(r=a1,q=r,p=null,o=-1,n=-1,m=0;r<a2;r=l){l=r+1
k=a0.charCodeAt(r)
if(k===37){j=l+2
if(j<=a2){i=A.jt(a0.charCodeAt(l))
h=A.jt(a0.charCodeAt(l+1))
g=i*16+h-(h&256)
if(g===37)g=-1
l=j}else g=-1}else g=k
if(0<=g&&g<=127){f=s[g]
if(f>=0){g="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".charCodeAt(f)
if(g===k)continue
k=g}else{if(f===-1){if(o<0){e=p==null?null:p.a.length
if(e==null)e=0
o=e+(r-q)
n=r}++m
if(k===61)continue}k=g}if(f!==-2){if(p==null){p=new A.X("")
e=p}else e=p
e.a+=B.b.p(a0,q,r)
d=A.o(k)
e.a+=d
q=l
continue}}throw A.c(A.R("Invalid base64 data",a0,r))}if(p!=null){e=B.b.p(a0,q,a2)
e=p.a+=e
d=e.length
if(o>=0)A.lm(a0,n,a2,o,m,d)
else{c=B.a.C(d-1,4)+1
if(c===1)throw A.c(A.R(a,a0,a2))
while(c<4){e+="="
p.a=e;++c}}e=p.a
return B.b.aD(a0,a1,a2,e.charCodeAt(0)==0?e:e)}b=a2-a1
if(o>=0)A.lm(a0,n,a2,o,m,b)
else{c=B.a.C(b,4)
if(c===1)throw A.c(A.R(a,a0,a2))
if(c>1)a0=B.b.aD(a0,a2,a2,c===2?"==":"=")}return a0}}
A.fd.prototype={}
A.dY.prototype={}
A.e_.prototype={}
A.cW.prototype={
l(a){var s=A.e3(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+s}}
A.eb.prototype={
l(a){return"Cyclic error in JSON stringify"}}
A.fU.prototype={
eG(a,b){var s=A.qG(a,this.geI().a)
return s},
aX(a,b){var s=A.pj(a,this.geK().b,null)
return s},
geK(){return B.bu},
geI(){return B.bt}}
A.fW.prototype={}
A.fV.prototype={}
A.io.prototype={
dz(a){var s,r,q,p,o,n,m=a.length
for(s=this.c,r=0,q=0;q<m;++q){p=a.charCodeAt(q)
if(p>92){if(p>=55296){o=p&64512
if(o===55296){n=q+1
n=!(n<m&&(a.charCodeAt(n)&64512)===56320)}else n=!1
if(!n)if(o===56320){o=q-1
o=!(o>=0&&(a.charCodeAt(o)&64512)===55296)}else o=!1
else o=!0
if(o){if(q>r)s.a+=B.b.p(a,r,q)
r=q+1
o=A.o(92)
s.a+=o
o=A.o(117)
s.a+=o
o=A.o(100)
s.a+=o
o=p>>>8&15
o=A.o(o<10?48+o:87+o)
s.a+=o
o=p>>>4&15
o=A.o(o<10?48+o:87+o)
s.a+=o
o=p&15
o=A.o(o<10?48+o:87+o)
s.a+=o}}continue}if(p<32){if(q>r)s.a+=B.b.p(a,r,q)
r=q+1
o=A.o(92)
s.a+=o
switch(p){case 8:o=A.o(98)
s.a+=o
break
case 9:o=A.o(116)
s.a+=o
break
case 10:o=A.o(110)
s.a+=o
break
case 12:o=A.o(102)
s.a+=o
break
case 13:o=A.o(114)
s.a+=o
break
default:o=A.o(117)
s.a+=o
o=A.o(48)
s.a=(s.a+=o)+o
o=p>>>4&15
o=A.o(o<10?48+o:87+o)
s.a+=o
o=p&15
o=A.o(o<10?48+o:87+o)
s.a+=o
break}}else if(p===34||p===92){if(q>r)s.a+=B.b.p(a,r,q)
r=q+1
o=A.o(92)
s.a+=o
o=A.o(p)
s.a+=o}}if(r===0)s.a+=a
else if(r<m)s.a+=B.b.p(a,r,m)},
bC(a){var s,r,q,p
for(s=this.a,r=s.length,q=0;q<r;++q){p=s[q]
if(a==null?p==null:a===p)throw A.c(new A.eb(a,null))}s.push(a)},
by(a){var s,r,q,p,o=this
if(o.dw(a))return
o.bC(a)
try{s=o.b.$1(a)
if(!o.dw(s)){q=A.lF(a,null,o.gcL())
throw A.c(q)}o.a.pop()}catch(p){r=A.U(p)
q=A.lF(a,r,o.gcL())
throw A.c(q)}},
dw(a){var s,r,q=this
if(typeof a=="number"){if(!isFinite(a))return!1
q.c.a+=B.d.l(a)
return!0}else if(a===!0){q.c.a+="true"
return!0}else if(a===!1){q.c.a+="false"
return!0}else if(a==null){q.c.a+="null"
return!0}else if(typeof a=="string"){s=q.c
s.a+='"'
q.dz(a)
s.a+='"'
return!0}else if(t.j.b(a)){q.bC(a)
q.fp(a)
q.a.pop()
return!0}else if(t.L.b(a)){q.bC(a)
r=q.fq(a)
q.a.pop()
return r}else return!1},
fp(a){var s,r,q=this.c
q.a+="["
s=J.L(a)
if(s.gai(a)){this.by(s.k(a,0))
for(r=1;r<s.gm(a);++r){q.a+=","
this.by(s.k(a,r))}}q.a+="]"},
fq(a){var s,r,q,p,o,n=this,m={}
if(a.gI(a)){n.c.a+="{}"
return!0}s=a.gm(a)*2
r=A.V(s,null,!1,t.X)
q=m.a=0
m.b=!0
a.X(0,new A.ip(m,r))
if(!m.b)return!1
p=n.c
p.a+="{"
for(o='"';q<s;q+=2,o=',"'){p.a+=o
n.dz(A.a9(r[q]))
p.a+='":'
n.by(r[q+1])}p.a+="}"
return!0}}
A.ip.prototype={
$2(a,b){var s,r,q,p
if(typeof a!="string")this.a.b=!1
s=this.b
r=this.a
q=r.a
p=r.a=q+1
s[q]=a
r.a=p+1
s[p]=b},
$S:16}
A.im.prototype={
gcL(){var s=this.c.a
return s.charCodeAt(0)==0?s:s}}
A.hN.prototype={
eE(a){return new A.iC(this.a).e1(a,0,null,!0)}}
A.iC.prototype={
e1(a,b,c,d){var s,r,q,p,o,n,m=this,l=A.bd(b,c,a.length)
if(b===l)return""
if(a instanceof Uint8Array){s=a
r=s
q=0}else{r=A.pO(a,b,l)
l-=b
q=b
b=0}if(l-b>=15){p=m.a
o=A.pN(p,r,b,l)
if(o!=null){if(!p)return o
if(o.indexOf("\ufffd")<0)return o}}o=m.bG(r,b,l,!0)
p=m.b
if((p&1)!==0){n=A.pP(p)
m.b=0
throw A.c(A.R(n,a,q+m.c))}return o},
bG(a,b,c,d){var s,r,q=this
if(c-b>1000){s=B.a.v(b+c,2)
r=q.bG(a,b,s,!1)
if((q.b&1)!==0)return r
return r+q.bG(a,s,c,d)}return q.eH(a,b,c,d)},
eH(a,b,c,d){var s,r,q,p,o,n,m,l=this,k=65533,j=l.b,i=l.c,h=new A.X(""),g=b+1,f=a[b]
A:for(s=l.a;;){for(;;g=p){r="AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFFFFFFFFFFFFFFFFGGGGGGGGGGGGGGGGHHHHHHHHHHHHHHHHHHHHHHHHHHHIHHHJEEBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBKCCCCCCCCCCCCDCLONNNMEEEEEEEEEEE".charCodeAt(f)&31
i=j<=32?f&61694>>>r:(f&63|i<<6)>>>0
j=" \x000:XECCCCCN:lDb \x000:XECCCCCNvlDb \x000:XECCCCCN:lDb AAAAA\x00\x00\x00\x00\x00AAAAA00000AAAAA:::::AAAAAGG000AAAAA00KKKAAAAAG::::AAAAA:IIIIAAAAA000\x800AAAAA\x00\x00\x00\x00 AAAAA".charCodeAt(j+r)
if(j===0){q=A.o(i)
h.a+=q
if(g===c)break A
break}else if((j&1)!==0){if(s)switch(j){case 69:case 67:q=A.o(k)
h.a+=q
break
case 65:q=A.o(k)
h.a+=q;--g
break
default:q=A.o(k)
h.a=(h.a+=q)+q
break}else{l.b=j
l.c=g-1
return""}j=0}if(g===c)break A
p=g+1
f=a[g]}p=g+1
f=a[g]
if(f<128){for(;;){if(!(p<c)){o=c
break}n=p+1
f=a[p]
if(f>=128){o=n-1
p=n
break}p=n}if(o-g<20)for(m=g;m<o;++m){q=A.o(a[m])
h.a+=q}else{q=A.hE(a,g,o)
h.a+=q}if(o===c)break A
g=p}else g=p}if(d&&j>32)if(s){s=A.o(k)
h.a+=s}else{l.b=77
l.c=c
return""}l.b=j
l.c=i
s=h.a
return s.charCodeAt(0)==0?s:s}}
A.fC.prototype={
$0(){var s=this
return A.an(A.b6("("+s.a+", "+s.b+", "+s.c+", "+s.d+", "+s.e+", "+s.f+", "+s.r+", "+s.w+")",null))},
$S:86}
A.bq.prototype={
F(a,b){var s
if(b==null)return!1
s=!1
if(b instanceof A.bq)if(this.a===b.a)s=this.b===b.b
return s},
gA(a){return A.by(this.a,this.b,B.f,B.f,B.f,B.f)},
T(a,b){var s=B.a.T(this.a,b.a)
if(s!==0)return s
return B.a.T(this.b,b.b)},
l(a){var s=this,r=A.oh(A.lW(s)),q=A.e0(A.lV(s)),p=A.e0(A.lU(s)),o=A.e0(A.oL(s)),n=A.e0(A.oN(s)),m=A.e0(A.oO(s)),l=A.ly(A.oM(s)),k=s.b,j=k===0?"":A.ly(k)
return r+"-"+q+"-"+p+" "+o+":"+n+":"+m+"."+l+j},
$iaa:1}
A.b8.prototype={
F(a,b){if(b==null)return!1
return b instanceof A.b8&&this.a===b.a},
gA(a){return B.a.gA(this.a)},
T(a,b){return B.a.T(this.a,b.a)},
l(a){var s,r,q,p=this.a,o=p%36e8,n=B.a.v(o,6e7)
o%=6e7
s=n<10?"0":""
r=B.a.v(o,1e6)
q=r<10?"0":""
return""+(p/36e8|0)+":"+s+n+":"+q+r+"."+B.b.f2(B.a.l(o%1e6),6,"0")},
$iaa:1}
A.i4.prototype={
l(a){return this.a5()}}
A.A.prototype={
gaQ(){return A.oK(this)}}
A.dR.prototype={
l(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.e3(s)
return"Assertion failed"}}
A.aY.prototype={}
A.ar.prototype={
gbJ(){return"Invalid argument"+(!this.a?"(s)":"")},
gbI(){return""},
l(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+A.u(p),n=s.gbJ()+q+o
if(!s.a)return n
return n+s.gbI()+": "+A.e3(s.gc3())},
gc3(){return this.b}}
A.cd.prototype={
gc3(){return this.b},
gbJ(){return"RangeError"},
gbI(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.u(q):""
else if(q==null)s=": Not greater than or equal to "+A.u(r)
else if(q>r)s=": Not in inclusive range "+A.u(r)+".."+A.u(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.u(r)
return s}}
A.e5.prototype={
gc3(){return this.b},
gbJ(){return"RangeError"},
gbI(){if(this.b<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
gm(a){return this.f}}
A.dg.prototype={
l(a){return"Unsupported operation: "+this.a}}
A.eu.prototype={
l(a){return"UnimplementedError: "+this.a}}
A.bf.prototype={
l(a){return"Bad state: "+this.a}}
A.dZ.prototype={
l(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.e3(s)+"."}}
A.ej.prototype={
l(a){return"Out of Memory"},
gaQ(){return null},
$iA:1}
A.dd.prototype={
l(a){return"Stack Overflow"},
gaQ(){return null},
$iA:1}
A.i5.prototype={
l(a){return"Exception: "+this.a}}
A.as.prototype={
l(a){var s,r,q,p,o,n,m,l,k,j,i,h=this.a,g=""!==h?"FormatException: "+h:"FormatException",f=this.c,e=this.b
if(typeof e=="string"){if(f!=null)s=f<0||f>e.length
else s=!1
if(s)f=null
if(f==null){if(e.length>78)e=B.b.p(e,0,75)+"..."
return g+"\n"+e}for(r=1,q=0,p=!1,o=0;o<f;++o){n=e.charCodeAt(o)
if(n===10){if(q!==o||!p)++r
q=o+1
p=!1}else if(n===13){++r
q=o+1
p=!0}}g=r>1?g+(" (at line "+r+", character "+(f-q+1)+")\n"):g+(" (at character "+(f+1)+")\n")
m=e.length
for(o=f;o<m;++o){n=e.charCodeAt(o)
if(n===10||n===13){m=o
break}}l=""
if(m-q>78){k="..."
if(f-q<75){j=q+75
i=q}else{if(m-f<75){i=m-75
j=m
k=""}else{i=f-36
j=f+36}l="..."}}else{j=m
i=q
k=""}return g+l+B.b.p(e,i,j)+k+"\n"+B.b.aF(" ",f-i+l.length)+"^\n"}else return f!=null?g+(" (at offset "+A.u(f)+")"):g}}
A.e.prototype={
bo(a,b){return A.dV(this,A.q(this).h("e.E"),b)},
dg(a,b,c){return A.kw(this,b,A.q(this).h("e.E"),c)},
B(a,b){var s
for(s=this.gq(this);s.j();)if(J.Y(s.gn(),b))return!0
return!1},
aC(a,b){var s,r=this.gq(this)
if(!r.j())throw A.c(A.cP())
s=r.gn()
while(r.j())s=b.$2(s,r.gn())
return s},
N(a,b){var s,r,q=this.gq(this)
if(!q.j())return""
s=J.b5(q.gn())
if(!q.j())return s
if(b.length===0){r=s
do r+=J.b5(q.gn())
while(q.j())}else{r=s
do r=r+b+J.b5(q.gn())
while(q.j())}return r.charCodeAt(0)==0?r:r},
ae(a,b){var s
for(s=this.gq(this);s.j();)if(b.$1(s.gn()))return!0
return!1},
aE(a,b){var s=A.q(this).h("e.E")
if(b)s=A.at(this,s)
else{s=A.at(this,s)
s.$flags=1
s=s}return s},
b2(a){return this.aE(0,!0)},
gm(a){var s,r=this.gq(this)
for(s=0;r.j();)++s
return s},
gI(a){return!this.gq(this).j()},
gai(a){return!this.gI(this)},
ab(a,b){return A.m5(this,b,A.q(this).h("e.E"))},
a2(a,b){return A.m_(this,b,A.q(this).h("e.E"))},
gJ(a){var s=this.gq(this)
if(!s.j())throw A.c(A.cP())
return s.gn()},
P(a,b){var s,r
A.W(b,"index")
s=this.gq(this)
for(r=b;s.j();){if(r===0)return s.gn();--r}throw A.c(A.fO(b,b-r,this,"index"))},
l(a){return A.or(this,"(",")")}}
A.a8.prototype={
l(a){return"MapEntry("+A.u(this.a)+": "+A.u(this.b)+")"}}
A.N.prototype={
gA(a){return A.k.prototype.gA.call(this,0)},
l(a){return"null"}}
A.k.prototype={$ik:1,
F(a,b){return this===b},
gA(a){return A.cb(this)},
l(a){return"Instance of '"+A.el(this)+"'"},
gK(a){return A.ro(this)},
toString(){return this.l(this)}}
A.eX.prototype={
l(a){return""},
$iax:1}
A.hy.prototype={
gd9(){var s,r=this.b
if(r==null)r=$.kz.$0()
s=r-this.a
if($.l6()===1000)return s
return B.a.v(s,1000)}}
A.X.prototype={
gm(a){return this.a.length},
l(a){var s=this.a
return s.charCodeAt(0)==0?s:s}}
A.hM.prototype={
$2(a,b){throw A.c(A.R("Illegal IPv6 address, "+a,this.a,b))},
$S:35}
A.dF.prototype={
gcT(){var s,r,q,p,o=this,n=o.w
if(n===$){s=o.a
r=s.length!==0?s+":":""
q=o.c
p=q==null
if(!p||s==="file"){s=r+"//"
r=o.b
if(r.length!==0)s=s+r+"@"
if(!p)s+=q
r=o.d
if(r!=null)s=s+":"+A.u(r)}else s=r
s+=o.e
r=o.f
if(r!=null)s=s+"?"+r
r=o.r
if(r!=null)s=s+"#"+r
n=o.w=s.charCodeAt(0)==0?s:s}return n},
gA(a){var s,r=this,q=r.y
if(q===$){s=B.b.gA(r.gcT())
r.y!==$&&A.ao()
r.y=s
q=s}return q},
gce(){return this.b},
gbs(){var s=this.c
if(s==null)return""
if(B.b.D(s,"[")&&!B.b.G(s,"v",1))return B.b.p(s,1,s.length-1)
return s},
gb_(){var s=this.d
return s==null?A.mp(this.a):s},
gb0(){var s=this.f
return s==null?"":s},
gbq(){var s=this.r
return s==null?"":s},
eT(a){var s=this.a
if(a.length!==s.length)return!1
return A.q3(a,s,0)>=0},
dm(a){var s,r,q,p,o,n,m,l=this
a=A.kM(a,0,a.length)
s=a==="file"
r=l.b
q=l.d
if(a!==l.a)q=A.kL(q,a)
p=l.c
if(!(p!=null))p=r.length!==0||q!=null||s?"":null
o=l.e
if(!s)n=p!=null&&o.length!==0
else n=!0
if(n&&!B.b.D(o,"/"))o="/"+o
m=o
return A.f1(a,r,p,q,m,l.f,l.r)},
cG(a,b){var s,r,q,p,o,n,m
for(s=0,r=0;B.b.G(b,"../",r);){r+=3;++s}q=B.b.eX(a,"/")
for(;;){if(!(q>0&&s>0))break
p=B.b.df(a,"/",q-1)
if(p<0)break
o=q-p
n=o!==2
m=!1
if(!n||o===3)if(a.charCodeAt(p+1)===46)n=!n||a.charCodeAt(p+2)===46
else n=m
else n=m
if(n)break;--s
q=p}return B.b.aD(a,q+1,null,B.b.O(b,r-3*s))},
dn(a){return this.b1(A.kG(a))},
b1(a){var s,r,q,p,o,n,m,l,k,j,i,h=this
if(a.gb5().length!==0)return a
else{s=h.a
if(a.gc_()){r=a.dm(s)
return r}else{q=h.b
p=h.c
o=h.d
n=h.e
if(a.gdc())m=a.gbr()?a.gb0():h.f
else{l=A.pM(h,n)
if(l>0){k=B.b.p(n,0,l)
n=a.gbZ()?k+A.cq(a.gaj()):k+A.cq(h.cG(B.b.O(n,k.length),a.gaj()))}else if(a.gbZ())n=A.cq(a.gaj())
else if(n.length===0)if(p==null)n=s.length===0?a.gaj():A.cq(a.gaj())
else n=A.cq("/"+a.gaj())
else{j=h.cG(n,a.gaj())
r=s.length===0
if(!r||p!=null||B.b.D(n,"/"))n=A.cq(j)
else n=A.mu(j,!r||p!=null)}m=a.gbr()?a.gb0():null}}}i=a.gc0()?a.gbq():null
return A.f1(s,q,p,o,n,m,i)},
gc_(){return this.c!=null},
gbr(){return this.f!=null},
gc0(){return this.r!=null},
gdc(){return this.e.length===0},
gbZ(){return B.b.D(this.e,"/")},
l(a){return this.gcT()},
F(a,b){var s,r,q,p=this
if(b==null)return!1
if(p===b)return!0
s=!1
if(t.x.b(b))if(p.a===b.gb5())if(p.c!=null===b.gc_())if(p.b===b.gce())if(p.gbs()===b.gbs())if(p.gb_()===b.gb_())if(p.e===b.gaj()){r=p.f
q=r==null
if(!q===b.gbr()){if(q)r=""
if(r===b.gb0()){r=p.r
q=r==null
if(!q===b.gc0()){s=q?"":r
s=s===b.gbq()}}}}return s},
$iew:1,
gb5(){return this.a},
gaj(){return this.e}}
A.hL.prototype={
gdv(){var s,r,q,p,o=this,n=null,m=o.c
if(m==null){m=o.a
s=o.b[0]+1
r=B.b.aB(m,"?",s)
q=m.length
if(r>=0){p=A.dG(m,r+1,q,256,!1,!1)
q=r}else p=n
m=o.c=new A.eG("data","",n,n,A.dG(m,s,q,128,!1,!1),p,n)}return m},
l(a){var s=this.a
return this.b[0]===-1?"data:"+s:s}}
A.ai.prototype={
gc_(){return this.c>0},
gc1(){return this.c>0&&this.d+1<this.e},
gbr(){return this.f<this.r},
gc0(){return this.r<this.a.length},
gbZ(){return B.b.G(this.a,"/",this.e)},
gdc(){return this.e===this.f},
gb5(){var s=this.w
return s==null?this.w=this.e_():s},
e_(){var s,r=this,q=r.b
if(q<=0)return""
s=q===4
if(s&&B.b.D(r.a,"http"))return"http"
if(q===5&&B.b.D(r.a,"https"))return"https"
if(s&&B.b.D(r.a,"file"))return"file"
if(q===7&&B.b.D(r.a,"package"))return"package"
return B.b.p(r.a,0,q)},
gce(){var s=this.c,r=this.b+3
return s>r?B.b.p(this.a,r,s-1):""},
gbs(){var s=this.c
return s>0?B.b.p(this.a,s,this.d):""},
gb_(){var s,r=this
if(r.gc1())return A.b4(B.b.p(r.a,r.d+1,r.e),null)
s=r.b
if(s===4&&B.b.D(r.a,"http"))return 80
if(s===5&&B.b.D(r.a,"https"))return 443
return 0},
gaj(){return B.b.p(this.a,this.e,this.f)},
gb0(){var s=this.f,r=this.r
return s<r?B.b.p(this.a,s+1,r):""},
gbq(){var s=this.r,r=this.a
return s<r.length?B.b.O(r,s+1):""},
cE(a){var s=this.d+1
return s+a.length===this.e&&B.b.G(this.a,a,s)},
f9(){var s=this,r=s.r,q=s.a
if(r>=q.length)return s
return new A.ai(B.b.p(q,0,r),s.b,s.c,s.d,s.e,s.f,r,s.w)},
dm(a){var s,r,q,p,o,n,m,l,k,j,i,h=this,g=null
a=A.kM(a,0,a.length)
s=!(h.b===a.length&&B.b.D(h.a,a))
r=a==="file"
q=h.c
p=q>0?B.b.p(h.a,h.b+3,q):""
o=h.gc1()?h.gb_():g
if(s)o=A.kL(o,a)
q=h.c
if(q>0)n=B.b.p(h.a,q,h.d)
else n=p.length!==0||o!=null||r?"":g
q=h.a
m=h.f
l=B.b.p(q,h.e,m)
if(!r)k=n!=null&&l.length!==0
else k=!0
if(k&&!B.b.D(l,"/"))l="/"+l
k=h.r
j=m<k?B.b.p(q,m+1,k):g
m=h.r
i=m<q.length?B.b.O(q,m+1):g
return A.f1(a,p,n,o,l,j,i)},
dn(a){return this.b1(A.kG(a))},
b1(a){if(a instanceof A.ai)return this.ex(this,a)
return this.cV().b1(a)},
ex(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=b.b
if(c>0)return b
s=b.c
if(s>0){r=a.b
if(r<=0)return b
q=r===4
if(q&&B.b.D(a.a,"file"))p=b.e!==b.f
else if(q&&B.b.D(a.a,"http"))p=!b.cE("80")
else p=!(r===5&&B.b.D(a.a,"https"))||!b.cE("443")
if(p){o=r+1
return new A.ai(B.b.p(a.a,0,o)+B.b.O(b.a,c+1),r,s+o,b.d+o,b.e+o,b.f+o,b.r+o,a.w)}else return this.cV().b1(b)}n=b.e
c=b.f
if(n===c){s=b.r
if(c<s){r=a.f
o=r-c
return new A.ai(B.b.p(a.a,0,r)+B.b.O(b.a,c),a.b,a.c,a.d,a.e,c+o,s+o,a.w)}c=b.a
if(s<c.length){r=a.r
return new A.ai(B.b.p(a.a,0,r)+B.b.O(c,s),a.b,a.c,a.d,a.e,a.f,s+(r-s),a.w)}return a.f9()}s=b.a
if(B.b.G(s,"/",n)){m=a.e
l=A.mh(this)
k=l>0?l:m
o=k-n
return new A.ai(B.b.p(a.a,0,k)+B.b.O(s,n),a.b,a.c,a.d,m,c+o,b.r+o,a.w)}j=a.e
i=a.f
if(j===i&&a.c>0){while(B.b.G(s,"../",n))n+=3
o=j-n+1
return new A.ai(B.b.p(a.a,0,j)+"/"+B.b.O(s,n),a.b,a.c,a.d,j,c+o,b.r+o,a.w)}h=a.a
l=A.mh(this)
if(l>=0)g=l
else for(g=j;B.b.G(h,"../",g);)g+=3
f=0
for(;;){e=n+3
if(!(e<=c&&B.b.G(s,"../",n)))break;++f
n=e}for(d="";i>g;){--i
if(h.charCodeAt(i)===47){if(f===0){d="/"
break}--f
d="/"}}if(i===g&&a.b<=0&&!B.b.G(h,"/",j)){n-=f*3
d=""}o=i-n+d.length
return new A.ai(B.b.p(h,0,i)+d+B.b.O(s,n),a.b,a.c,a.d,j,c+o,b.r+o,a.w)},
gA(a){var s=this.x
return s==null?this.x=B.b.gA(this.a):s},
F(a,b){if(b==null)return!1
if(this===b)return!0
return t.x.b(b)&&this.a===b.l(0)},
cV(){var s=this,r=null,q=s.gb5(),p=s.gce(),o=s.c>0?s.gbs():r,n=s.gc1()?s.gb_():r,m=s.a,l=s.f,k=B.b.p(m,s.e,l),j=s.r
l=l<j?s.gb0():r
return A.f1(q,p,o,n,k,l,j<m.length?s.gbq():r)},
l(a){return this.a},
$iew:1}
A.eG.prototype={}
A.h3.prototype={
l(a){return"Promise was rejected with a value of `"+(this.a?"undefined":"null")+"`."}}
A.jN.prototype={
$1(a){return this.a.bV(a)},
$S:10}
A.jO.prototype={
$1(a){if(a==null)return this.a.d7(new A.h3(a===undefined))
return this.a.d7(a)},
$S:10}
A.eK.prototype={
dh(a){if(a<=0||a>4294967296)throw A.c(A.oW("max must be in range 0 < max \u2264 2^32, was "+a))
return Math.random()*a>>>0},
aM(){return Math.random()}}
A.bG.prototype={
a5(){return"Side."+this.b}}
A.a3.prototype={
a5(){return"Role."+this.b}}
A.cF.prototype={
a5(){return"CastlingSide."+this.b}}
A.T.prototype={
F(a,b){if(b==null)return!1
return b instanceof A.T&&b.a===this.a&&b.b===this.b&&b.c===this.c},
gA(a){var s=this.c?1:0
return this.a.a*32+this.b.a*2+s},
l(a){return this.a.b+this.b.b}}
A.h0.prototype={
l(a){return"Move("+this.gcd()+")"}}
A.aH.prototype={
gcd(){var s=A.eq(this.b),r=A.eq(this.a),q=this.c
q=q==null?null:q.c
if(q==null)q=""
return s+r+q},
F(a,b){if(b==null)return!1
return b instanceof A.aH&&b.b===this.b&&b.a===this.a&&b.c==this.c},
gA(a){var s=this.c
s=s==null?0:(s.a+1)*4096
return this.b+this.a*64+s}}
A.d7.prototype={
F(a,b){if(b==null)return!1
return b instanceof A.d7&&b.a==this.a},
gA(a){var s=this.a
s=s==null?null:s.a
return s==null?2:s},
l(a){return"winner: "+A.u(this.a)}}
A.aP.prototype={
l(a){return"FenException: "+this.a.b}}
A.aQ.prototype={
a5(){return"IllegalFenCause."+this.b}}
A.bB.prototype={
l(a){return"PositionSetupException: "+this.a.b}}
A.bs.prototype={
a5(){return"IllegalSetupCause."+this.b}}
A.h8.prototype={
l(a){return"PlayException: "+this.a}}
A.cA.prototype={
ga8(){var s,r,q,p,o,n,m,l,k=new A.X("")
for(s=this.a,r=7;r>=0;--r){for(q=r*8,p=0,o=0;o<8;++o){n=$.aq()[s[q+o]]
if(n==null){++p
continue}if(p>0)k.a+=""+p
if(n.c){m=n.a
l=n.b.c
l=(m===B.e?l.toUpperCase():l)+"~"
m=l}else{m=n.a
l=n.b.c
m=m===B.e?l.toUpperCase():l}k.a+=m
p=0}if(p>0)k.a+=""+p
if(r>0)k.a+="/"}s=k.a
return s.charCodeAt(0)==0?s:s},
eV(a){return this.a[a]!==0},
gaN(){var s,r,q,p,o,n=this,m=n.b
if(m===$){s=[]
for(r=n.a,q=0;q<64;++q){p=$.aq()[r[q]]
if(p!=null)s.push(new A.d(q,p))}o=A.lI(s,t.c1)
n.b!==$&&A.ao()
n.b=o
m=o}return m},
bP(a){var s,r,q,p,o=A.b([],t.t)
for(s=this.gaN(),r=s.length,q=0;q<r;++q){p=s[q]
if(a.$1(p.b))o.push(p.a)}return A.bH(o)},
gdi(){var s,r=this,q=r.c
if(q===$){s=r.bP(new A.fk())
r.c!==$&&A.ao()
r.c=s
q=s}return q},
gdk(){var s,r=this,q=r.f
if(q===$){s=r.bT(B.k)
r.f!==$&&A.ao()
r.f=s
q=s}return q},
bT(a){return this.bP(new A.fi(a))},
dl(a,b){return this.bP(new A.fl(a,b))},
ap(a){var s,r,q,p=5+(a===B.i?8:0)
for(s=this.a,r=null,q=0;q<64;++q){if((s[q]&15)!==p)continue
if(r!=null)return null
r=q}return r==null?null:r},
d3(a,b,c){var s=A.b([],t.t)
this.aU(a,b,c,s)
return A.bH(s)},
eB(a,b){return this.d3(a,b,null)},
aU(a,b,c,d){var s,r,q,p={},o=this.a,n=b===B.i?9:1
p.a=!1
s=new A.fh(p,n,o,d)
r=new A.fg(p,n,o,n+5,d,c)
q=!0
if(!r.$2($.li()[a],B.m))if(!r.$2($.lf()[a],B.t))if(!s.$2($.lh()[a],B.w)){r=$.kg()
p=s.$2(r[(b===B.e?B.i:B.e).a][a],B.k)||s.$2($.lg()[a],B.l)||p.a}else p=q
else p=q
else p=q
return p},
aJ(a){var s=new Uint8Array(A.iO(this.a))
a.X(0,new A.fj(s))
return A.lo(s)},
F(a,b){var s,r,q
if(b==null)return!1
if(!(b instanceof A.cA))return!1
for(s=b.a,r=this.a,q=0;q<64;++q)if(s[q]!==r[q])return!1
return!0},
gA(a){return A.lL(this.a)},
l(a){return this.ga8()}}
A.fk.prototype={
$1(a){return!0},
$S:12}
A.fi.prototype={
$1(a){return a.b===this.a},
$S:12}
A.fl.prototype={
$1(a){return a.a===this.a&&a.b===this.b},
$S:12}
A.fh.prototype={
$2(a,b){var s,r,q,p,o,n,m=this,l=m.b+b.a
for(s=m.d,r=s==null,q=m.a,p=m.c,o=0;o<a.length;++o){n=a[o]
if((p[n]&15)!==l)continue
q.a=!0
if(r)return!0
s.push(n)}return!1},
$S:40}
A.fg.prototype={
$2(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.b+b.a
for(s=J.L(a),r=e.f,q=r==null,p=e.c,o=e.d,n=e.e,m=n==null,l=e.a,k=0;k<s.gm(a);++k){j=s.k(a,k)
for(i=J.L(j),h=0;h<i.gm(j);++h){g=i.k(j,h)
f=p[g]&15
if(f===d||f===o){l.a=!0
if(m)return!0
n.push(g)}if(q?f!==0:r.az(g))break}}return!1},
$S:42}
A.fj.prototype={
$2(a,b){var s=b==null?0:A.o0(b),r=this.a
r.$flags&2&&A.l(r)
r[a]=s
return s},
$S:64}
A.bY.prototype={
ca(a,b){var s,r,q,p,o=a===B.e,n=o?this.b:this.c
for(s=new A.aK(this.a.ga3().a()),r=b===B.p;s.j();){q=s.b
p=B.a.i(q,3)
if(p===(o?0:7)&&(q&7)>n===r)return q}return null},
F(a,b){if(b==null)return!1
return b instanceof A.bY&&b.a.F(0,this.a)},
gA(a){var s=this.a
return A.by(s.a,s.b,B.f,B.f,B.f,B.f)},
l(a){return"Castles("+this.a.l(0)+")"}}
A.db.prototype={
gdS(){var s,r,q,p,o,n,m,l,k,j,i=new A.X("")
for(s=this.a,r=this.c,q=0;q<2;++q){p=B.D[q]
o=r.ga3()
o=A.at(o,o.$ti.h("e.E"))
n=A.a0(o).h("d8<1>")
o=new A.d8(o,n)
o=new A.v(o,o.gm(0),n.h("v<x.E>"))
m=p===B.e
n=n.h("x.E")
while(o.j()){l=o.d
if(l==null)l=n.a(l)
k=B.a.i(l,3)
if(k!==(m?0:7))continue
if(l===A.kC(s,p,!0))j="k"
else j=l===A.kC(s,p,!1)?"q":"abcdefgh"[l&7]
l=m?j.toUpperCase():j
i.a+=l}}s=i.a
return s.length===0?"-":s.charCodeAt(0)==0?s:s},
ga8(){var s=this,r=s.a.ga8(),q=s.b===B.e?"w":"b",p=s.gdS(),o=s.d
o=o==null?null:A.eq(o)
if(o==null)o="-"
return r+" "+q+" "+p+" "+o+" "+B.a.M(s.e,0,9999)+" "+B.a.M(s.f,1,9999)},
l(a){return this.ga8()}}
A.hv.prototype={
$2(a,b){var s=this.a
return a<s.length?s[a]:b},
$S:65}
A.bA.prototype={
ga8(){var s=this,r=s.gez()?s.d:null
return new A.db(s.a,s.b,s.c.a,r,s.e,s.f).ga8()},
gez(){var s=this,r=s.d
return r!=null&&s.a.dl(s.b,B.k).ga3().ae(0,new A.ha(s,r))},
gam(){var s,r=this,q=r.r
if(q===$){s=r.a.ap(r.b)
r.r!==$&&A.ao()
r.r=s
q=s}return q},
gau(){var s,r,q,p=this,o=p.w
if(o===$){s=p.gam()
if(s==null)r=B.y
else{q=p.b===B.e?B.i:B.e
r=p.a.eB(s,q)}p.w!==$&&A.ao()
o=p.w=r}return o},
gaL(){var s=this.gc4()
return new A.aT(s,A.q(s).h("aT<2>")).ae(0,new A.he())},
eP(a){var s,r,q,p,o,n,m,l=t.M,k=A.b([],l)
for(s=this.a,r=s.gaN(),q=r.length,p=0;p<q;++p){o=r[p].b
if(o.a===a)k.push(o.b)}l=A.b([],l)
for(p=0;p<q;++p){o=r[p].b
if(o.a!==a)l.push(o.b)}if(B.c.ae(k,new A.hb()))return!1
if(B.c.B(k,B.w))return k.length<=2&&B.c.bY(l,new A.hc())
if(B.c.B(k,B.t)){n=s.w
if(n===$){m=s.bT(B.t)
s.w!==$&&A.ao()
s.w=m
n=m}l=n.ga3()
l=A.kw(l,new A.hd(),l.$ti.h("e.E"),t.y)
k=!1
if(A.lH(l,A.q(l).h("e.E")).a===1){l=s.gdk()
if(l.a===0&&l.b===0){n=s.r
if(n===$){m=s.bT(B.w)
s.r!==$&&A.ao()
s.r=m
n=m}l=n.a===0&&n.b===0}else l=k}else l=k
return l}return!0},
gc4(){var s,r,q,p,o,n,m,l,k=this,j=k.x
if(j===$){s=A.S(t.S,t.bG)
for(r=k.a.gaN(),q=r.length,p=k.b,o=0;o<q;++o){n=r[o]
m=n.a
l=n.b
if(l.a===p)s.t(0,m,k.ec(m,l))}k.x!==$&&A.ao()
k.x=s
j=s}return j},
ec(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=this,g=A.b([],t.t),f=new A.h9(h,b,h.ed(a,b),a,g),e=b.b
if(e===B.k){s=h.b
r=s===B.e
q=r?8:-8
p=a+q
if(p>=0&&p<64&&h.a.a[p]===0){f.$1(p)
o=p+q
n=B.a.i(a,3)
if(n===(r?1:6)&&h.a.a[o]===0)f.$1(o)}for(s=$.kg()[s.a][a],r=s.length,m=h.a.a,l=h.d,k=0;k<s.length;s.length===r||(0,A.r)(s),++k){j=s[k]
if(m[j]!==0||j===l)f.$1(j)}}else A.rf(h.b,e,a,h.a.geU(),f)
s=!1
if(e===B.l)if(a===h.gam()){e=h.gau()
e=e.a===0&&e.b===0}else e=s
else e=s
if(e)for(k=0;k<2;++k){i=h.dR(B.bL[k])
if(i!=null)g.push(i)}return A.bH(g)},
ed(a,b){var s,r,q,p=this,o=p.gam()
if(o==null)return!1
if(b.b!==B.l){s=p.gau()
s=!(s.a===0&&s.b===0)}else s=!0
if(s)return!0
r=Math.abs((a&7)-(o&7))
q=Math.abs(B.a.i(a,3)-B.a.i(o,3))
if(r!==0&&q!==0&&r!==q)return!1
s=p.a.aJ(A.aU([a,null],t.S,t.v))
return s.aU(o,p.b===B.e?B.i:B.e,null,null)},
cP(a,b){var s,r=b==null?this.gam():b
if(r!=null)s=!a.aU(r,this.b===B.e?B.i:B.e,null,null)
else s=!0
return s},
dR(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a=null,a0=b.gam()
a0.toString
s=b.b
r=b.c.ca(s,a1)
if(r!=null){q=B.a.i(a0,3)
p=q!==(s===B.e?0:7)}else p=!0
if(p)return a
o=b.cq(a1)
n=o.a
p=b.a
m=t.S
l=t.v
for(k=[new A.d(a0,n),new A.d(r,o.b)],j=p.aJ(A.aU([a0,null,r,null],m,l)).a,i=0;i<2;++i){h=k[i]
g=h.a
f=h.b
h=f-g
if(h>0)e=1
else e=h<0?-1:h
for(d=g;d!==f;d+=e)if(j[d]!==0)return a
if(j[f]!==0)return a}c=p.aJ(A.aU([a0,null],m,l))
e=B.a.gaG(n-a0)
for(d=a0;d!==n;d+=e)if(c.aU(d,s===B.e?B.i:B.e,a,a))return a
return b.cP(b.bA(a0,r,new A.T(s,B.l,!1),a),n)?r:a},
cq(a){var s=(this.b===B.e?0:7)*8
return a===B.p?new A.d(s+6,s+5):new A.d(s+2,s+3)},
bA(a,b,c,d){var s,r,q,p,o=this
if(o.cD(a,b,c)){s=o.cq(b>a?B.p:B.B)
r=t.S
q=t.v
return o.a.aJ(A.aU([a,null,b,null],r,q)).aJ(A.aU([s.a,c,s.b,new A.T(o.b,B.m,!1)],r,q))}r=o.b
p=r===B.e?b-8:b+8
q=A.S(t.S,t.v)
if(c.b===B.k&&b===o.d)q.t(0,p,null)
q.t(0,a,null)
q.t(0,b,d==null?c:new A.T(r,d,!1))
return o.a.aJ(q)},
cD(a,b,c){var s=c.b===B.l?$.aq()[this.a.a[b]]:null
return s!=null&&s.a===c.a&&s.b===B.m},
c5(a){var s,r,q,p=this,o=a.b,n=p.b
if(!J.Y($.aq()[p.a.a[o]],new A.T(n,B.l,!1))||o!==p.gam())return a
s=a.a
r=s-o
if(r!==2&&r!==-2)return a
if(B.a.i(o,3)!==B.a.i(s,3)||p.c.a.az(s))return a
s=r>0?B.p:B.B
q=p.c.ca(n,s)
return q==null?a:new A.aH(o,null,q)},
bu(a){var s,r,q,p,o=this,n=a.b,m=$.aq()[o.a.a[n]]
if(m==null||m.a!==o.b)return!1
if(m.b===B.k){s=B.a.i(a.a,3)
r=s===0||s===7}else r=!1
q=a.c
if(q!=null&&!r)return!1
if(q===B.k||q===B.l)return!1
p=o.gc4().k(0,n)
if(p==null)p=B.y
return p.az(a.a)||p.az(o.c5(a).a)},
f4(a){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.c5(a),g=h.b,f=i.a.a,e=$.aq()[f[g]]
e.toString
s=h.a
r=i.cD(g,s,e)
q=e.b===B.k
p=i.c
o=p.a
n=o.ga3()
m=i.bA(g,s,e,h.c)
l=i.b
k=l===B.e?B.i:B.e
j=A.b([g,s],t.t)
B.c.ao(j,new A.af(n,new A.hf(i,e),n.$ti.h("af<e.E>")))
j=o.d8(A.bH(j))
g=q&&Math.abs(s-g)===16?B.a.v(g+s,2):null
if(!q)f=f[s]!==0&&!r
else f=!0
f=f?0:i.e+1
e=i.f
if(l===B.i)++e
return A.lS(m,k,new A.bY(j,p.b,p.c),g,f,e)},
dj(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=this,a3=null,a4=$.nq().aw(a5)
if(a4!=null){s=a2.gam()
if(s==null)return a3
r=a4.b[1]==null?B.p:B.B
q=a2.c.ca(a2.b,r)
p=q==null?a3:new A.aH(s,a3,q)
return p!=null&&a2.bu(p)?p:a3}o=$.nr().aw(a5)
if(o==null)return a3
r=o.b
n=r[1]
if(n==null)m=B.k
else{n=n
n.toString
n=A.hp(n)
n.toString
m=n}n=r[4]
n.toString
l=A.kD(n)
for(n=a2.a,k=n.gaN(),j=k.length,i=m===B.k,h=a2.b,g=l&7,n=n.a,f=a3,e=0;e<j;++e){d=k[e]
c=d.a
b=d.b
d=b.a
a=!0
if(d===h)if(b.b===m){a0=r[2]
if(!(a0!=null&&"abcdefgh"[c&7]!==a0)){a=r[3]
a=a!=null&&""+(B.a.i(c,3)+1)!==a}}if(a)continue
if(i)a=r[3]!=null||r[2]==null!==((c&7)===g)
else a=!1
if(a)continue
a1=b.b===B.l?$.aq()[n[l]]:a3
if(a1!=null&&a1.a===d&&a1.b===B.m)continue
d=r[5]
if(d==null)d=a3
else{d=d
d.toString
d=A.hp(d)}p=new A.aH(c,d,l)
if(!a2.bu(p))continue
if(f!=null)return a3
f=p}return f},
F(a,b){var s,r=this
if(b==null)return!1
s=!1
if(b instanceof A.bA)if(b.a.F(0,r.a))if(b.b===r.b){s=r.c.a.F(0,b.c.a)
s=s&&b.d==r.d&&b.e===r.e&&b.f===r.f}return s},
gA(a){var s=this
return A.by(s.a,s.b,s.c,s.d,s.e,s.f)},
l(a){return"Position("+this.ga8()+")"}}
A.ha.prototype={
$1(a){var s,r=this.a.gc4().k(0,a)
if(r==null)r=B.y
s=this.b
return r.az(s)&&(a&7)!==(s&7)},
$S:1}
A.he.prototype={
$1(a){return!(a.a===0&&a.b===0)},
$S:28}
A.hb.prototype={
$1(a){return a===B.k||a===B.m||a===B.x},
$S:21}
A.hc.prototype={
$1(a){return a===B.l||a===B.x},
$S:21}
A.hd.prototype={
$1(a){return((a&7)+B.a.i(a,3)&1)===1},
$S:1}
A.h9.prototype={
$1(a){var s,r,q=this,p=q.a,o=$.aq()[p.a.a[a]]
o=o==null?null:o.a
if(o===p.b)return
o=q.b
s=o.b===B.k&&a===p.d
if(!(!q.c&&!s)){r=q.d
o=p.bA(r,a,o,null)
p=p.cP(o,r===p.gam()?a:null)}else p=!0
if(p)q.e.push(a)},
$S:44}
A.hf.prototype={
$1(a){var s,r
if(this.b.b===B.l){s=B.a.i(a,3)
r=s===(this.a.b===B.e?0:7)}else r=!1
return r},
$S:1}
A.fy.prototype={
$1(a){return this.a.ap(a)==null},
$S:20}
A.fz.prototype={
$1(a){var s=B.a.i(a,3)
return s===0||s===7},
$S:1}
A.aw.prototype={
az(a){return a<32?(B.a.bO(this.a,a)&1)===1:(B.a.bO(this.b,a-32)&1)===1},
gJ(a){var s=new A.aK(this.ga3().a())
if(s.j())return s.b
return null},
ga3(){return new A.aj(this.dI(),t.gL)},
dI(){var s=this
return function(){var r=0,q=1,p=[],o,n
return function $async$ga3(a,b,c){if(b===1){p.push(c)
r=q}for(;;)switch(r){case 0:o=s.a===0,n=0
case 2:if(!(n<64)){r=4
break}if(n===0&&o)n=32
r=s.az(n)?5:6
break
case 5:r=7
return a.b=n,1
case 7:case 6:case 3:++n
r=2
break
case 4:return 0
case 1:return a.c=p.at(-1),3}}}},
d8(a){return new A.aw((this.a&(4294967295^a.a))>>>0,(this.b&(4294967295^a.b))>>>0)},
F(a,b){if(b==null)return!1
return b instanceof A.aw&&b.a===this.a&&b.b===this.b},
gA(a){return A.by(this.a,this.b,B.f,B.f,B.f,B.f)},
l(a){var s=this.ga3()
return"{"+A.kw(s,new A.hw(),s.$ti.h("e.E"),t.N).N(0," ")+"}"}}
A.hw.prototype={
$1(a){return A.eq(a)},
$S:31}
A.eZ.prototype={}
A.hP.prototype={
$0(){var s=this.a,r=s.a,q=s.a=(r^r<<13)>>>0
q=s.a=(q^q>>>17)>>>0
return s.a=(q^q<<5)>>>0},
$S:8}
A.fe.prototype={
el(a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=this
for(s=a4.split(""),r=s.length,q=a3.e,p=q.$flags|0,o=a3.y,n=a3.a,m=0;m<s.length;s.length===r||(0,A.r)(s),++m){l=s[m]
k=l.toLowerCase()
j=l===k?1:0
i=j===0
h=i?0:7
g=o[j]
if(B.a.i(g,4)!==h||n[g]!==(j<<3|6)>>>0)continue
f=g&7
e=(j<<3|4)>>>0
d=k==="k"
if(d||k==="q"){c=d?7:0
if(f===4&&n[h*16+c]===e)b=c
else{a=h*16
a0=c
for(;;){if(!(d?a0>f:a0<f)){b=null
break}if(n[a+a0]===e){b=a0
break}a0+=d?-1:1}}}else{a0=B.b.U("abcdefgh",k)
b=a0>=0&&a0!==f&&n[h*16+a0]===e?a0:null}if(b==null)continue
a1=b>f
i=i?0:2
a2=i+(a1?0:1)
a3.c=(a3.c|B.a.bn(1,a2))>>>0
p&2&&A.l(q)
q[a2]=h*16+b
if(f===4)i=b!==(a1?7:0)
else i=!0
if(i)a3.d=!0}if(!a3.d)return
s=a3.f
B.F.ah(s,0,128,-1)
for(r=s.$flags|0,p=a3.c,a2=0;a2<4;++a2){n=B.a.bn(1,a2)
if((p&n)>>>0===0)continue
j=a2<2?0:1
i=q[a2]
d=s[i]
r&2&&A.l(s)
s[i]=(d&~n)>>>0
n=o[j]
d=s[n]
s[n]=(d&(j===0?4294967292:4294967283))>>>0}},
eD(){var s,r,q,p,o=this
for(s=o.a,r=0,q=0;q<128;++q){if((q&136)!==0)continue
p=s[q]
if(p!==0)r+=$.l8()[p*128+q]}r+=$.l7()[o.c]
s=o.r
if(s>=0)r+=$.f9()[s&7]
return o.b===1?r+$.dP():r},
L(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g=this.a
if(b===0){s=a-15
r=a-17
if((s&136)===0&&g[s]===1)return!0
if((r&136)===0&&g[r]===1)return!0}else{s=a+15
r=a+17
if((s&136)===0&&g[s]===9)return!0
if((r&136)===0&&g[r]===9)return!0}q=b<<3
p=(q|2)>>>0
o=(q|6)>>>0
for(n=0;n<8;++n){m=a+B.Q[n]
if((m&136)===0&&g[m]===p)return!0}for(n=0;n<8;++n){m=a+B.C[n]
if((m&136)===0&&g[m]===o)return!0}l=(q|3)>>>0
k=(q|4)>>>0
j=(q|5)>>>0
for(n=0;n<4;++n){i=B.N[n]
m=a+i
while((m&136)===0){h=g[m]
if(h!==0){if(h===l||h===j)return!0
break}m+=i}}for(n=0;n<4;++n){i=B.O[n]
m=a+i
while((m&136)===0){h=g[m]
if(h!==0){if(h===k||h===j)return!0
break}m+=i}}return!1},
aA(){var s=this.b
return this.L(this.y[s],s^1)},
cg(a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=d.a,b=d.b,a=b^1,a0=b===0,a1=a0?16:-16,a2=a0?1:6,a3=a0?7:0
for(a0=a1-1,s=a1+1,r=0;r<128;++r){if((r&136)!==0){r+=7
continue}q=c[r]
if(q===0||B.a.i(q,3)!==b)continue
p=q&7
if(p===1){o=r+a1
for(n=[a0,s],m=0;m<2;++m){l=r+n[m]
if((l&136)!==0)continue
k=c[l]
if(k!==0&&B.a.i(k,3)===a)if(B.a.i(l,4)===a3)for(j=r|l<<7,i=0;i<4;++i)a4.push((j|B.bD[i]<<14|0)>>>0)
else a4.push((r|l<<7|0)>>>0)
else if(l===d.r)a4.push((r|l<<7|131072)>>>0)}if((o&136)===0&&c[o]===0)if(B.a.i(o,4)===a3){n=r|o<<7
a4.push((n|81920)>>>0)
if(!a5){for(m=0;m<3;++m)a4.push((n|B.bB[m]<<14|0)>>>0)
a5=!1}}else if(!a5){a4.push((r|o<<7|0)>>>0)
h=o+a1
if(r>>>4===a2&&c[h]===0)a4.push((r|h<<7|393216)>>>0)}continue}n=p===2
if(n||p===6){n=n?B.Q:B.C
j=n.length
g=!a5
m=0
for(;m<j;++m){l=r+n[m]
if((l&136)!==0)continue
k=c[l]
if(k===0){if(g)a4.push((r|l<<7|0)>>>0)}else if(B.a.i(k,3)===a)a4.push((r|l<<7|0)>>>0)}if(p===6&&g)d.e7(a4,r)
continue}if(p===3)f=B.N
else f=p===4?B.O:B.C
for(n=f.length,j=!a5,m=0;m<n;++m){e=f[m]
l=r+e
while((l&136)===0){k=c[l]
if(k===0){if(j)a4.push((r|l<<7|0)>>>0)}else{if(B.a.i(k,3)===a)a4.push((r|l<<7|0)>>>0)
break}l+=e}}}},
cf(a){return this.cg(a,!1)},
e7(a,b){var s,r,q,p=this
if(p.d){p.e8(a,b)
return}s=p.a
r=p.b
q=r^1
if(r===0){if(b!==4)return
if((p.c&1)!==0&&s[5]===0&&s[6]===0&&s[7]===4&&!p.L(4,q)&&!p.L(5,q)&&!p.L(6,q))a.push(A.jI(4,6,0,2))
if((p.c&2)!==0&&s[3]===0&&s[2]===0&&s[1]===0&&s[0]===4&&!p.L(4,q)&&!p.L(3,q)&&!p.L(2,q))a.push(A.jI(4,2,0,2))}else{if(b!==116)return
if((p.c&4)!==0&&s[117]===0&&s[118]===0&&s[119]===12&&!p.L(116,q)&&!p.L(117,q)&&!p.L(118,q))a.push(A.jI(116,118,0,2))
if((p.c&8)!==0&&s[115]===0&&s[114]===0&&s[113]===0&&s[112]===12&&!p.L(116,q)&&!p.L(115,q)&&!p.L(114,q))a.push(A.jI(116,114,0,2))}},
e8(a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=this,a3=a2.a,a4=a2.b,a5=a4^1,a6=a4===0,a7=a6?0:7
if(a9>>>4!==a7)return
s=(a4<<3|4)>>>0
for(r=a3.$flags|0,q=a7*16,p=a2.e,o=0;o<2;++o){n=(a6?0:2)+o
if((a2.c&B.a.bn(1,n))>>>0===0)continue
m=p[n]
if(a3[m]!==s)continue
l=o===0
k=q+(l?6:2)
j=l?5:3
for(j=[new A.d(a9,k),new A.d(m,q+j)],i=!0,h=0;h<2;++h){g=j[h]
f=g.a
e=g.b
g=f<e
d=g?f:e
c=g?e:f
for(b=d;b<=c;++b)if(b!==a9&&b!==m&&a3[b]!==0){i=!1
break}if(!i)break}if(!i)continue
a=a3[a9]
r&2&&A.l(a3)
a3[a9]=0
a3[m]=0
a0=k>a9?1:-1
for(b=a9;a1=!0,!0;b+=a0){if(a2.L(b,a5)){a1=!1
break}if(b===k)break}a3[a9]=a
a3[m]=s
if(a1)a8.push((a9|m<<7|262144)>>>0)}},
S(){var s,r,q,p=t.t,o=A.b([],p)
this.cf(o)
s=A.b([],p)
for(p=o.length,r=0;r<o.length;o.length===p||(0,A.r)(o),++r){q=o[r]
if(this.H(q))s.push(q)
this.V()}return s},
H(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=this,a4=a3.as[a3.at++]
a4.a=a5
a4.c=a3.c
a4.d=a3.r
a4.e=a3.w
s=a3.z
a4.f=s
a3.Q.push(s)
r=a5&127
q=B.a.i(a5,7)&127
p=B.a.i(a5,17)&7
o=B.a.i(a5,14)&7
n=a3.a
m=n[r]
l=a3.b
k=a3.z
j=$.l8()
s=p===2
i=s&&a3.d
h=i?0:n[q]
if(p===1){g=l===0?q-16:q+16
h=n[g]}else g=q
a4.b=h
if(i){f=q>r
e=f?6:2
d=(r>>>4)*16
c=d+e
b=d+(f?5:3)
a=n[q]
n.$flags&2&&A.l(n)
n[r]=0
n[q]=0
n[c]=m
n[b]=a
e=m*128
d=a*128
k=k-j[e+r]+j[e+c]-j[d+q]+j[d+b]
d=a3.y
d.$flags&2&&A.l(d)
d[l]=c
a4.w=a4.r=m
a4.y=a4.x=q
a4.z=b
a4.Q=c
d=a3.ay
e=2*a3.at
d.$flags&2&&A.l(d)
d[e]=0
d[e+1]=0}if(!i){if(h!==0){k-=j[h*128+g]
n.$flags&2&&A.l(n)
n[g]=0}e=j[m*128+r]
n.$flags&2&&A.l(n)
n[r]=0
a0=o!==0?(l<<3|o)>>>0:m
n[q]=a0
k=k-e+j[a0*128+q]
a4.r=m
a4.w=a0
a4.x=g
a4.y=-1
a4.Q=q
e=a3.ay
d=2*a3.at
e.$flags&2&&A.l(e)
e[d]=0
e[d+1]=0
if((m&7)===6){e=a3.y
e.$flags&2&&A.l(e)
e[l]=q
if(s){s=q>r
a1=s?q+1:q-2
b=s?q-1:q+1
a=n[a1]
n[a1]=0
n[b]=a
s=a*128
k=k-j[s+a1]+j[s+b]
a4.y=a1
a4.z=b}}}s=$.l7()
e=a3.c
d=s[e]
if(a3.d){a2=a3.f
a2=a2[r]&a2[q]}else a2=A.lq(r)&A.lq(q)
a2=(e&a2)>>>0
a3.c=a2
k=k-d+s[a2]
s=a3.r
if(s>=0)k-=$.f9()[s&7]
s=p===3?r+q>>>1:-1
a3.r=s
if(s>=0)k+=$.f9()[s&7]
a3.w=(m&7)===1||h!==0?0:a3.w+1
if(l===1)++a3.x
s=a3.b=l^1
a3.z=s===1?k+$.dP():k-$.dP()
return!a3.L(a3.y[l],s)},
V(){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.as[--g.at]
g.Q.pop()
s=g.b^=1
r=f.a
q=r&127
p=B.a.i(r,7)&127
o=B.a.i(r,17)&7
n=B.a.i(r,14)
m=g.a
l=o===2
if(l&&g.d){n=f.Q
m.$flags&2&&A.l(m)
m[n]=0
m[f.z]=0
m[q]=f.r
m[p]=(s<<3|4)>>>0
n=g.y
n.$flags&2&&A.l(n)
n[s]=q
g.c=f.c
g.r=f.d
g.w=f.e
if(s===1)--g.x
g.z=f.f
return}k=m[p]
if((n&7)!==0)k=(s<<3|1)>>>0
m.$flags&2&&A.l(m)
m[q]=k
m[p]=0
n=f.b
if(n!==0){if(o===1)j=s===0?p-16:p+16
else j=p
m[j]=n}if((k&7)===6){n=g.y
n.$flags&2&&A.l(n)
n[s]=q
if(l){n=p>q
i=n?p+1:p-2
h=n?p-1:p+1
m[i]=m[h]
m[h]=0}}g.c=f.c
g.r=f.d
g.w=f.e
if(s===1)--g.x
g.z=f.f},
du(){var s=this,r=s.as[--s.at]
s.Q.pop()
s.b^=1
s.r=r.d
s.z=r.f
s.w=r.e},
fo(a){var s,r,q=this
for(s=q.as;r=q.at,r>a;)if(s[r-1].a===0)q.du()
else q.V()},
eC(a){var s
this.H(a)
this.at=0
s=this.ay
s.$flags&2&&A.l(s)
s[0]=0
s[1]=0},
dd(){var s=this.Q,r=s.length,q=r-this.w,p=r-2,o=this.z
for(;;){if(!(p>=0&&p>=q))break
if(s[p]===o)return!0
p-=2}return!1},
eQ(){var s,r,q,p
for(s=this.a,r=0,q=0;q<128;++q){if((q&136)!==0)continue
p=s[q]&7
if(p===0||p===6)continue
if(p===1||p===4||p===5)return!1;++r
if(r>1)return!1}return!0},
aR(a,b){var s,r,q,p=this.ch
if(p===$){s=A.V(2050,null,!1,t.gS)
this.ch!==$&&A.ao()
this.ch=s
p=s}r=2*a+b
q=p[r]
if(q==null){q=new Float32Array(640)
p[r]=q
r=q}else r=q
return r},
cO(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.aR(h.at,a),f=b.f
if(f===$){s=b.b
r=J.z(s.gu(s),0,null)
b.f!==$&&A.ao()
b.f=r
f=r}B.h.ak(g,0,f)
q=A.kj(a,h.y[a])
p=b.gde()
for(s=g.$flags|0,o=h.a,n=0;n<128;++n){if((n&136)!==0)continue
m=o[n]
if(m===0)continue
l=A.cB(a,q,m,n)*4
for(k=0;k<640;++k,++l){j=g[k]
i=p[l]
s&2&&A.l(g)
g[k]=j+i}}s=h.ay
o=h.at
s.$flags&2&&A.l(s)
s[2*o+a]=1},
cw(a,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this,b=c.ay
if(b[2*c.at+a]!==0)return
s=A.kj(a,c.y[a])
r=c.at
q=c.as
for(;;){if(!(r>0&&b[2*r+a]===0))break;--r
p=q[r]
o=p.a
if(o!==0){n=p.r
o=(n&7)===6&&B.a.i(n,3)===a&&A.kj(a,o&127)!==s}else o=!1
if(o){c.cO(a,a0)
return}}if(b[2*r+a]===0||c.at-r>12){c.cO(a,a0)
return}for(o=b.$flags|0,m=r;m<c.at;m=k){l=c.aR(m,a)
k=m+1
j=c.aR(k,a)
p=q[m]
if(p.a===0)B.h.ak(j,0,l)
else{i=p.y>=0
h=(B.a.i(p.r,3)<<3|4)>>>0
n=a0.gde()
g=A.cB(a,s,p.w,p.Q)
f=A.cB(a,s,p.r,p.a&127)
if(i)e=A.cB(a,s,h,p.y)*4
else{e=p.b
e=e!==0?A.cB(a,s,e,p.x)*4:-1}d=i?A.cB(a,s,h,p.z)*4:-1
A.o1(j,l,n,g*4,f*4,e,d)}o&2&&A.l(b)
b[2*k+a]=1}return},
f0(a){var s,r,q,p,o=this
o.cw(0,a)
o.cw(1,a)
for(s=o.a,r=0,q=0;q<128;++q)if((q&136)===0&&s[q]!==0)++r
p=B.a.v(r-2,4)
return B.a.v(B.d.fk(a.eM(o.aR(o.at,o.b),o.aR(o.at,o.b^1),p))*100,306)},
a_(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f
if(a.length===4&&!this.d){s=B.b.p(a,0,2)
r=A.jS(s)
q=A.jS(B.b.p(a,2,4))
p=this.a
o=p[r]
n=p[q]
if((o&7)===6&&n!==0&&(n&7)===4&&B.a.i(n,3)===B.a.i(o,3)){p=(q&7)>(r&7)?6:2
m=s+A.jT(B.a.i(r,4)*16+p)}else m=a}else m=a
for(s=this.S(),p=s.length,l=0;l<s.length;s.length===p||(0,A.r)(s),++l){k=s[l]
o=B.a.i(k,14)&7
j=k&127
i=A.o(97+(j&7))
h=B.a.i(k,7)&127
g=A.o(97+(h&7))
f=o===0?"":" pnbrqk"[o]
if(i+((j>>>4)+1)+(g+((h>>>4)+1))+f===m)return k}return null}}
A.F.prototype={}
A.fm.prototype={
$1(a){return a.a===this.a},
$S:32}
A.fn.prototype={
$0(){return B.V},
$S:33}
A.j3.prototype={
$2(a,b){var s=this.a.d
return s>0&&this.b.f7((a&127)<<7|B.a.i(a,7)&127,this.c.gf_())<Math.min(0.92,s*b)},
$S:34}
A.j2.prototype={
$2(a,b){return a+b},
$S:22}
A.fo.prototype={}
A.bP.prototype={}
A.dU.prototype={
e3(a8,a9,b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this.d,a0=new Float32Array(64*a),a1=a8.b,a2=a1===0,a3=a2?0:56,a4=new A.fv(this,a3,a0),a5=new Int32Array(128),a6=new Int32Array(128),a7=new A.ft(a1,a5,a6,a8)
for(s=a8.a,r=0;r<64;++r){q=(r>>>3)*16+(r&7)
p=s[q]
if(p===0)continue
o=B.a.i(p,3)
n=p&7
m=o===a1
l=m?0:6
a4.$2(r,n-1+l)
if(n===1){l=o===0?B.bx:B.cc
k=l.length
j=0
for(;j<k;++j){i=l[j]
h=q+i
if((h&136)!==0)continue
a7.$4(o,q,i,!1)
g=B.a.i(h,4)*8+(h&7)
f=m?24:25
e=m?24:25
a4.$3(g,f,a0[((g^a3)>>>0)*a+e]+1)}}else if(n===2)for(j=0;j<8;++j)a7.$4(o,q,B.Q[j],!1)
else{if(n!==4)for(m=n!==6,j=0;j<4;++j)a7.$4(o,q,B.N[j],m)
if(n!==3)for(m=n!==6,j=0;j<4;++j)a7.$4(o,q,B.O[j],m)}}d=a8.c
d=a2?d:(d>>>2|(d&3)<<2)>>>0
c=a8.r>=0&&B.c.ae(a8.S(),new A.fs())?a8.r&7:-1
for(r=0;r<64;++r){for(b=0;b<4;++b)if((B.a.bN(d,b)&1)!==0)a4.$2(r,12+b)
a=r&7
if(a===c)a4.$2(r,16)
a4.$2(r,21)
a=(r>>>3)*16+a
a4.$3(r,22,a5[a]/4)
a4.$3(r,23,a6[a]/4)}a=new A.fu(a4)
a.$2(a9,17)
a.$2(b0,19)
return a0},
bX(d5,d6,d7,d8,d9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9=this,d0=(d6-1500)/500,d1=Math.min(d0,0),d2=d9?1:0,d3=t.n,d4=A.cD(c9.e,new Float32Array(A.iO(A.b([d0,d0,d0*d0,d1,d2],d3))))
A.cE(d4)
s=J.z(B.h.gu(d4.a),0,null)
A.kk(c9.f,c9.e3(d5,d7,d8),c9.d,c9.at)
A.cE(c9.at)
r=c9.a
q=B.a.v(r,4)
d2=$.ke()
d2.$flags&2&&A.l(d2)
d2[0]=1
d1=d2[0]
d2[0]=1
p=d2[0]
d2[0]=1
o=d2[0]
d2[0]=1
n=new A.bb(d1,p,o,d2[0])
for(d1=c9.as,d2=d1.length,p=c9.ay,o=c9.b,m=r+o,l=q*4,k=0;k<d1.length;d1.length===d2||(0,A.r)(d1),++k){j=d1[k]
A.kk(j[0],J.z(B.h.gu(c9.at.a),0,null),r,c9.ax)
A.cE(c9.ax)
A.kk(j[1],J.z(B.h.gu(c9.ax.a),0,null),r,p)
i=new Float32Array(m)
h=new Float32Array(l)
g=J.z(new A.au(h).gu(0),0,null)
f=J.z(p.gu(0),0,null)
for(e=0;e<64;++e)A.fr(g,0,f,e*r,r,1)
d=J.z(B.h.gu(h),0,null)
for(c=0;c<r;++c)i[c]=d[c]/64
B.h.aq(i,r,m,s)
b=A.cD(j[2],i)
A.cE(b)
a=A.cD(j[3],J.z(B.h.gu(b.a),0,null))
a0=J.z(B.h.gu(a.a),0,null)
for(h=a0.$flags|0,c=0;c<r;++c){a1=Math.exp(-a0[c])
h&2&&A.l(a0)
a0[c]=2/(1+a1)}a2=J.z(c9.at.gu(0),0,null)
f=J.z(p.gu(0),0,null)
a3=J.z(c9.ax.gu(0),0,null)
for(h=a3.$flags|0,c=0,e=0;e<64;++e)for(a4=0;a4<r;++a4,++c){a5=a2[c]+f[c]*a0[a4]+a0[r+a4]
a1=a5>0?a5:0
h&2&&A.l(a3)
a3[c]=a1}c=0
e=0
for(;;){if(!!1)break
for(a4=0;a4<q;++a4,++c){h=c9.ax
a1=c9.at.k(0,c).aO(0,p.k(0,c).aF(0,a.k(0,a4))).aO(0,a.k(0,q+a4).aF(0,n))
a6=a1.a
a6=a6>0?a6:0
a7=a1.b
a7=a7>0?a7:0
a8=a1.c
a8=a8>0?a8:0
a9=a1.d
h.t(0,c,new A.bb(a6,a7,a8,a9>0?a9:0))}++e}b0=c9.at
c9.at=c9.ax
c9.ax=b0}b1=J.z(B.h.gu(c9.at.a),0,null)
d1=c9.r
b2=A.kl(d1,b1,r)
a4=A.kl(c9.w,b1,r)
b3=d1.c
b4=d5.b===0?0:56
b5=Math.sqrt(c9.c)
d1=t.t
d2=A.b([],d1)
for(p=d5.S(),m=p.length,k=0;k<p.length;p.length===m||(0,A.r)(p),++k){b6=p[k]
l=B.a.i(b6,14)&7
if(l===0||l===5)d2.push(b6)}p=Math.max(1,d2.length)
b7=new Float32Array(p)
for(m=b3*4,c=0;c<d2.length;++c){l=d2[c]
h=l&127
l=A.lv(l)
a1=B.a.i(l,4)
b8=J.z(b2.gu(0),0,null)
b9=J.z(a4.gu(0),0,null)
for(h=(((h>>>4)*8+(h&7)^b4)>>>0)*b3*4,l=((a1*8+(l&7)^b4)>>>0)*b3*4,c0=0,c1=0;c1<m;++c1)c0+=b8[h+c1]*b9[l+c1]
b7[c]=c0/b5
continue}g=A.km(b7,p)
p=A.b([],d1)
for(c=0;c<d2.length;++c)p.push(c)
B.c.aH(p,new A.fw(g))
c2=A.kl(c9.x,b1,r)
A.cE(c2)
c3=J.z(B.h.gu(c2.a),0,null)
o=512+o
c4=new Float32Array(o)
for(e=0;e<64;++e)for(m=e*8,c=0;c<8;++c)c4[c*64+e]=c3[m+c]
B.h.aq(c4,512,o,s)
c5=A.cD(c9.y,c4)
A.cE(c5)
c6=J.z(B.h.gu(c5.a),0,null)
c7=A.km(J.z(B.h.gu(A.cD(c9.z,c6).a),0,null),3)
c8=A.km(J.z(B.h.gu(A.cD(c9.Q,c6).a),0,null),8)
d1=A.b([],d1)
for(o=p.length,k=0;k<p.length;p.length===o||(0,A.r)(p),++k)d1.push(d2[p[k]])
d2=A.b([],d3)
for(d3=p.length,k=0;k<p.length;p.length===d3||(0,A.r)(p),++k)d2.push(g[p[k]])
return new A.fo(d1,d2,c7[1],c7[2],c8)}}
A.fp.prototype={
$1(a){return this.a.getInt32(4+a*4,!0)},
$S:36}
A.fq.prototype={
$2(a,b){var s,r,q,p,o,n,m=B.a.v(b+3,4),l=m*4,k=new Float32Array(b),j=new Float32Array(l)
for(s=this.b,r=this.a,q=0;q<b;++q){k[q]=s.getFloat32(r.a+q*4,!0)
j[q]=s.getFloat32(r.a+(b+q)*4,!0)}r.a=r.a+b*8
p=new Float32Array(a*l)
for(o=0;o<b;++o){n=k[o]
for(q=0;q<a;++q)p[q*l+o]=s.getInt8(r.a++)*n}return new A.bP(a,m,J.fa(B.h.gu(p),0,null),J.fa(B.h.gu(j),0,null))},
$S:37}
A.fv.prototype={
$3(a,b,c){var s=this.c
s.$flags&2&&A.l(s)
s[((a^this.b)>>>0)*this.a.d+b]=c
return c},
$2(a,b){return this.$3(a,b,1)},
$S:27}
A.ft.prototype={
$4(a,b,c,d){var s,r,q,p,o=this,n=a===o.a?o.b:o.c
for(s=b+c,r=n.$flags|0,q=o.d.a;(s&136)===0;s+=c){p=n[s]
r&2&&A.l(n)
n[s]=p+1
if(!d||q[s]!==0)return}},
$S:39}
A.fs.prototype={
$1(a){return(B.a.i(a,17)&7)===1},
$S:1}
A.fu.prototype={
$2(a,b){var s,r
if(a<=0)return
s=this.a
r=a&127
s.$2((r>>>4)*8+(r&7),b)
r=A.lv(a)
s.$2(B.a.i(r,4)*8+(r&7),b+1)},
$S:23}
A.fw.prototype={
$2(a,b){var s=this.a
return B.d.T(s[b],s[a])},
$S:4}
A.aE.prototype={
a5(){return"BotStyle."+this.b}}
A.C.prototype={}
A.fM.prototype={
$1(a){return a.a===this.a},
$S:24}
A.fN.prototype={
$0(){return B.a4},
$S:43}
A.fK.prototype={
$1(a){return a.a<=this.a},
$S:24}
A.fL.prototype={
$2(a,b){return a+(b-a)*this.a},
$S:88}
A.br.prototype={
a0(){var s=this
return[s.a,s.b,s.c,s.d,s.e,s.f]}}
A.jw.prototype={
$0(){var s,r=this.a,q=r.aM(),p=this.b.f,o=0
for(;;){if(o<7){q-=p[o]
s=q>0}else s=!1
if(!s)break;++o}p=B.bC[o]
return p+(B.ce[o]-p)*r.aM()},
$S:18}
A.jv.prototype={
$2(a,b){return a+b},
$S:22}
A.jV.prototype={
$2(a,b){return Math.max(Math.abs((a&7)-(b&7)),Math.abs((a>>>4)-B.a.i(b,4)))},
$S:4}
A.jW.prototype={
$2(a,b){return a+b},
$S:4}
A.jK.prototype={
$1(a){return(B.a.i(a,17)&7)===2&&(B.a.i(a,7)&7)<(a&7)===this.a},
$S:1}
A.jL.prototype={
$1(a){var s,r=this
if((B.a.i(a,7)&127)!==r.a||(r.b.a[a&127]&7)!==r.c||(B.a.i(a,17)&7)===2)return!1
s=B.a.i(a,14)&7
if(s!==0&&s!==5)return!1
return B.c.bY(A.b(r.d.split(""),t.s),new A.jJ(a))},
$S:1}
A.jJ.prototype={
$1(a){return B.b.B(A.jT(this.a&127),a)},
$S:45}
A.c9.prototype={
a0(){var s,r,q=this,p=[q.a,q.b,q.c]
for(s=q.d.gav(),s=s.gq(s);s.j();){r=s.gn()
B.c.ao(p,[r.a,r.b])}return p}}
A.h1.prototype={
gde(){var s,r,q=this,p=q.e
if(p===$){s=q.a
r=J.z(s.gu(s),0,null)
q.e!==$&&A.ao()
q.e=r
p=r}return p},
eM(a,b,c){var s,r,q,p,o,n,m,l=this,k=l.r
if(k===$){s=l.c
r=J.z(s.gu(s),0,null)
l.r!==$&&A.ao()
l.r=r
k=r}q=c*2*640
for(p=0,o=0;o<640;++o,++q){n=a[o]
if(n>0){m=n<255?n:255
p+=m*m*k[q]}}for(o=0;o<640;++o,++q){n=b[o]
if(n>0){m=n<255?n:255
p+=m*m*k[q]}}return(p/255+l.d[c])*400/16320}}
A.h2.prototype={
$1(a){var s,r,q,p=new Float32Array(a)
for(s=this.b,r=this.a,q=0;q<a;++q){p[q]=s.getInt16(r.a,!0)
r.a+=2}return J.fa(B.h.gu(p),0,null)},
$S:46}
A.h5.prototype={}
A.aI.prototype={}
A.eo.prototype={}
A.eU.prototype={}
A.hq.prototype={
cX(a,b,c,d,e,f){var s,r,q=this
if(c>29500)c+=f
if(c<-29500)c-=f
s=(a&q.b)>>>0
q.c[s]=a
r=q.d
r.$flags&2&&A.l(r)
r[s]=(b|d<<21|e<<29)>>>0
r=q.e
r.$flags&2&&A.l(r)
r[s]=c},
Y(a,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this
b.z=a
j=a.at
b.Q=a0
i=new A.hy()
$.l6()
h=$.kz.$0()
i.a=h
i.b=null
b.as=i
b.y=0
for(i=b.f,g=0;g<128;++g){f=i[g]
f[0]=0
f[1]=0}B.F.ah(b.r,0,2048,0)
i=a.S()
h=A.a0(i).h("af<1>")
e=A.at(new A.af(i,new A.ht(b),h),h.h("e.E"))
s=e
if(J.aN(s)===0)return new A.eo(0,a.aA()?-3e4:0,B.c8)
r=J.nU(s)
q=0
p=A.b([r],t.t)
o=0
for(n=1,i=a0.a,h=a0.c;n<=i;++n){try{m=-32e3
l=32e3
if(n>=4&&Math.abs(q)<=29500){m=q-40
l=q+40}k=null
for(;;){k=b.es(n,m,l,s,r)
if(k<=m)m=-32e3
else if(k>=l)l=32e3
else break}q=k
r=b.ax
p=b.eo(r)
o=n
if(Math.abs(k)>29500){d=k
if(Math.abs(d)>29500)d=d>0?3e4-d:-(3e4+d)
else d=null
d.toString
d=Math.abs(d)<=n}else d=!1
if(d)break}catch(c){if(A.U(c) instanceof A.eU)break
else throw c}if(b.as.gd9()*2.2>h)break}a.fo(j)
return new A.eo(r,q,p)},
es(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i,h=this
B.c.aH(d,new A.hs(h,e))
s=B.c.gJ(d)
for(r=d.length,q=a-1,p=-c,o=b,n=-32e3,m=!0,l=0;l<d.length;d.length===r||(0,A.r)(d),++l,m=!1){k=d[l]
j=h.z
j===$&&A.a6()
j.H(k)
j=-o
if(m)i=-h.an(q,p,j,1,!0)
else{i=-h.an(q,j-1,j,1,!0)
if(i>o&&i<c)i=-h.an(q,p,j,1,!0)}h.z.V()
if(i>n){s=k
n=i}if(i>o)o=i
if(o>=c)break}h.ax=s
r=h.z
r===$&&A.a6()
r=r.z
if(n<=b)q=3
else q=n>=c?2:1
h.cX(r,s,n,a,q,0)
return n},
eo(a){var s,r,q,p,o,n,m,l,k,j=this,i=A.b([a],t.t),h=j.z
h===$&&A.a6()
h.H(a)
s=A.fY([j.z.z],t.S)
for(h=j.d,r=j.c,q=j.b,p=1;i.length<16;){o=j.z
n=o.z
m=(n&q)>>>0
if(r[m]!==n)break
l=h[m]&2097151
if(l===0)break
if(!B.c.B(o.S(),l))break
j.z.H(l);++p
if(!s.a4(0,j.z.z))break
i.push(l)}for(;k=p-1,p>0;p=k)j.z.V()
return i},
ct(){var s=this,r=s.y,q=s.Q
q===$&&A.a6()
if(r<q.b){r=s.as
r===$&&A.a6()
r=r.gd9()>=s.Q.c}else r=!0
if(r)throw A.c(new A.eU())},
bi(a,b,c){var s,r,q,p,o,n,m
if(a===c)return 1073741824
s=this.z
s===$&&A.a6()
r=s.a
q=B.a.i(a,17)&7
A:{if(1===q){s=1
break A}if(2===q){s=0
break A}s=r[B.a.i(a,7)&127]&7
break A}p=B.a.i(a,14)&7
if(s!==0||p===5){o=r[a&127]
n=p===5?900:0
return 16777216+s*16-(o&7)+n}if(b<128){m=this.f[b]
if(a===m[0])return 4194305
if(a===m[1])return 4194304}return this.r[r[a&127]*128+(B.a.i(a,7)&127)]},
an(d5,d6,d7,d8,d9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4=this
if((++d4.y&1023)===0)d4.ct()
s=d4.z
s===$&&A.a6()
if(d8>0)r=s.dd()||s.w>=100||s.eQ()
else r=!1
if(r)return 0
q=s.aA()
if(q)++d5
if(d5<=0)return d4.cN(d6,d7,d8)
if(d8>=100)return A.kY(s)
p=-3e4+d8
o=3e4-d8
if(d6<p)d6=p
if(d7>o)d7=o
if(d6>=d7)return d6
n=d7-d6>1
m=s.z
l=(m&d4.b)>>>0
if(d4.c[l]===m){k=d4.d[l]
j=k&2097151
r=B.a.i(k,21)
i=d4.e[l]
h=B.a.i(k,29)&3
if(i>29500)i-=d8
if(i<-29500)i+=d8
if(!n&&(r&255)>=d5){if(h===1)return i
if(h===2&&i>=d7)return i
if(h===3&&i<=d6)return i}}else j=0
g=q?-32e3:A.kY(s)
r=d4.a
f=r?6:3
e=r?80:90
d=!n
if(d&&!q&&d5<=f&&g-e*d5>=d7&&Math.abs(d7)<=29500)return g
if(d9&&d&&!q&&d5>=3&&g>=d7&&d4.e9(s.b)){if(r)c=3+B.a.v(d5,4)+Math.min(3,B.a.v(g-d7,200))
else c=d5>=6?3:2
b=s.at
a=b+1
s.at=a
a0=s.as[b]
a0.a=0
a0.d=s.r
b=s.z
a0.f=b
a0.e=s.w
a0.c=s.c
a1=s.ay
a=2*a
a1.$flags&2&&A.l(a1)
a1[a]=0
a1[a+1]=0
s.Q.push(b)
b=s.r
if(b>=0)s.z=s.z-$.f9()[b&7]
s.r=-1
b=s.b^=1
a=s.z
s.z=b===1?a+$.dP():a-$.dP()
a=-d7
a2=-d4.an(d5-1-c,a,a+1,d8+1,!1)
s.du()
if(a2>=d7&&Math.abs(a2)<=29500)return d7}if(r&&j===0&&d5>=5)--d5
a3=r&&d&&!q&&d5<=3&&Math.abs(d6)<=29500&&g+110*d5<=d6
a4=d4.w[d8]
B.c.d5(a4)
s.cf(a4)
a5=d4.x[d8]
a6=a4.length
for(b=a5.$flags|0,a7=0;a7<a6;++a7){a=d4.bi(a4[a7],d8,j)
b&2&&A.l(a5)
a5[a7]=a}for(a=d5-1,a1=d8+1,a8=d5>=3,a9=!a3,b0=!q,b1=d5<=4,b2=d5*d5,b3=3+b2,b4=d5>=6,b5=d5-2,b6=-d7,b7=d6,b8=-32e3,b9=0,c0=0,a7=0;a7<a6;a7=c1){for(c1=a7+1,c2=c1,c3=a7;c2<a6;++c2)if(a5[c2]>a5[c3])c3=c2
c4=a4[c3]
a4[c3]=a4[a7]
a4[a7]=c4
c5=a5[c3]
c6=a5[a7]
b&2&&A.l(a5)
a5[c3]=c6
a5[a7]=c5
c7=c5<4194304&&c5!==1073741824
if(!s.H(c4)){s.V()
continue}++c0
c8=s.aA()
if(r&&c7&&!c8&&c0>1&&b8>-29500){if(a9)c6=d&&b0&&b1&&c0>b3
else c6=!0
if(c6){s.V()
continue}}if(c0===1)a2=-d4.an(a,b6,-b7,a1,!0)
else{c9=0
if(r){if(a8)c6=c0>(n?3:2)&&c7&&b0&&!c8
else c6=!1
if(c6){c9=$.ns()[Math.min(d5,63)][Math.min(c0,63)]
if(n)--c9
c9=B.a.M(c5>=4194304?c9-1:c9,0,b5)}}else if(a8&&c0>3&&c7&&b0&&!c8){c9=c0>8?2:1
if(b4&&c0>14)c9=3}c6=-b7
d0=c6-1
a2=-d4.an(a-c9,d0,c6,a1,!0)
if(a2>b7&&c9>0)a2=-d4.an(a,d0,c6,a1,!0)
if(a2>b7&&a2<d7)a2=-d4.an(a,b6,c6,a1,!0)}s.V()
if(a2>b8){b9=c4
b8=a2}if(a2>b7){if(a2>=d7){if(c7){d1=d4.f[d8]
r=d1[0]
if(r!==c4){d1[1]=r
d1[0]=c4}d2=s.a[c4&127]*128+(c4>>>7&127)
r=d4.r
d=r[d2]
r.$flags&2&&A.l(r)
r[d2]=d+b2
if(r[d2]>1048576)for(d3=0;d3<2048;++d3)r[d3]=B.a.i(r[d3],1)}break}b7=a2}}if(c0===0)return q?p:0
if(b8<=d6)h=3
else h=b8>=d7?2:1
d4.cX(m,b9,b8,d5,h,d8)
return b8},
e9(a){var s,r,q,p,o=this.z
o===$&&A.a6()
s=o.a
for(r=0;r<128;++r){if((r&136)!==0)continue
q=s[r]
if(q!==0&&B.a.i(q,3)===a){p=q&7
if(p!==1&&p!==6)return!0}}return!1},
cN(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=this
if((++a2.y&1023)===0)a2.ct()
s=a2.z
s===$&&A.a6()
r=A.kY(s)
if(r>=a4)return r
if(r>a3)a3=r
if(a5>=120)return r
q=a2.w[a5]
B.c.d5(q)
s.cg(q,!0)
p=a2.x[a5]
o=q.length
for(n=p.$flags|0,m=0;m<o;++m){l=a2.bi(q[m],127,0)
n&2&&A.l(p)
p[m]=l}for(l=-a4,k=a5+1,j=a2.a,i=s.a,h=r,m=0;m<o;m=g){for(g=m+1,f=g,e=m;f<o;++f)if(p[f]>p[e])e=f
d=q[e]
q[e]=q[m]
q[m]=d
c=p[e]
b=p[m]
n&2&&A.l(p)
p[e]=b
p[m]=c
b=B.P[(d>>>17&7)===1?1:i[d>>>7&127]&7]
a=d>>>14&7
if(r+(b+(a===5?850:0))+200<a3)continue
if(j&&a===0){a0=i[d&127]&7
if(a0!==6&&B.P[a0]>b+50&&s.L(d>>>7&127,s.b^1))continue}if(!s.H(d)){s.V()
continue}a1=-a2.cN(l,-a3,k)
s.V()
if(a1>h)h=a1
if(a1>a3){if(a1>=a4)break
a3=a1}}return h}}
A.hr.prototype={
$1(a){var s,r,q=new Int8Array(64)
for(s=a>0,r=1;r<64;++r)if(s)q[r]=B.a.M(B.d.R(0.75+Math.log(a)*Math.log(r)/2.25),0,30)
return q},
$S:47}
A.ht.prototype={
$1(a){return!this.a.at.B(0,a)},
$S:1}
A.hs.prototype={
$2(a,b){var s=this.a,r=this.b
return s.bi(b,0,r)-s.bi(a,0,r)},
$S:4}
A.j5.prototype={
$2(a,b){var s,r
for(s=this.a,r=0;r<8;++r){if(s[r]!=null)continue
if(a===0){s[r]=b
return}--a}},
$S:48}
A.e4.prototype={
l(a){return""+this.a+"/"+this.b+" "+B.c.N(this.c," ")}}
A.aV.prototype={
a5(){return"PgnProblem."+this.b}}
A.bz.prototype={
a6(a){var s=this.a.k(0,a),r=s==null?null:B.b.a1(s)
return r==null||r.length===0||r==="?"||r==="-"||r==="????.??.??"?null:r},
bd(a){var s,r=this.a6(a)
if(r==null)r=""
s=A.bC(A.aM(r,"?",""),null)
return s==null||s<=0||s>4000?null:s},
geF(){var s,r,q,p,o,n,m,l,k=null
for(s=0;s<2;++s){r=B.c1[s]
q=A.D("^(\\d{4})[./-](\\d{1,2})[./-](\\d{1,2})$",!0)
p=this.a6(r)
o=q.aw(p==null?"":p)
if(o==null)continue
q=o.b
p=q[1]
p.toString
n=A.b4(p,k)
p=q[2]
p.toString
m=A.b4(p,k)
q=q[3]
q.toString
l=A.b4(q,k)
if(n<1000||m<1||m>12||l<1||l>31)continue
return A.ko(n,m,l,0,0,0)}return k}}
A.bk.prototype={}
A.iZ.prototype={
$0(){return B.c.gaY(this.a)},
$S:49}
A.iY.prototype={
$1(a){var s=a.k(0,1)
s.toString
return s},
$S:50}
A.iU.prototype={
$5$at$fen$move$moves(a,b,c,d,e){return new A.bz(this.a,c,e,null,null,null,a)},
$1(a){return this.$5$at$fen$move$moves(a,null,"",null,B.a8)},
$2$fen(a,b){return this.$5$at$fen$move$moves(a,null,b,null,B.a8)},
$S:51}
A.iV.prototype={
$1(a){return a==null||a==="*"?null:a},
$S:52}
A.cL.prototype={
a5(){return"EndgamePiece."+this.b}}
A.fD.prototype={}
A.fE.prototype={
$1(a){return a>=0},
$S:1}
A.h6.prototype={}
A.hi.prototype={}
A.hn.prototype={
$1(a){return a>=0},
$S:1}
A.ho.prototype={
$2(a,b){var s,r=this,q=r.a,p=r.b
if(!A.hl(a,b,q,p,!0))return
s=A.oT(a,b,q,p)
q=r.c
if(q[s]>=0)return
q.$flags&2&&A.l(q)
q[s]=r.d
r.e.push(s*2)},
$S:23}
A.ju.prototype={
$0(){var s=0,r=A.aC(t.e),q,p=this,o,n,m,l,k
var $async$$0=A.al(function(a,b){if(a===1)return A.ay(b,r)
for(;;)switch(s){case 0:n=v.G
m=new n.Headers()
s=3
return A.a5(A.nd(n.fetch(p.b.l(0),{headers:m}),t.m),$async$$0)
case 3:l=b
if(!J.Y(l.status,200)){n=l.status
q=new A.d(n,new Uint8Array(0))
s=1
break}k=A
s=4
return A.a5(A.nd(l.arrayBuffer(),t.e9),$async$$0)
case 4:o=k.lK(b,0,null)
n=p.c
if(o.length<=n){q=new A.d(200,o)
s=1
break}n=A.cf(o,0,n)
q=new A.d(200,n)
s=1
break
case 1:return A.az(q,r)}})
return A.aA($async$$0,r)},
$S:53}
A.k2.prototype={
$3(a,b,c){return[A.f4(new A.k1(a))]},
$S:2}
A.k1.prototype={
$0(){var s=this.a,r=A.a9(s[0]),q=J.ah(t.j.a(s[1]),t.N),p=A.b1(s[2])
s=A.iH(s[3])
return A.r3(A.o2(p),r,q,null,s)},
$S:55}
A.k3.prototype={
$3(a,b,c){return[A.f4(new A.k0(a))]},
$S:2}
A.k0.prototype={
$0(){var s=this.a
return A.t1(A.a9(s[0]),J.ah(t.j.a(s[1]),t.N))},
$S:56}
A.k4.prototype={
$3(a,b,c){return this.dG(a,b,c)},
dG(a,b,c){var s=0,r=A.aC(t.W),q,p,o,n
var $async$$3=A.al(function(d,e){if(d===1)return A.ay(e,r)
for(;;)switch(s){case 0:o=A
n=A
s=3
return A.a5(A.dN(b),$async$$3)
case 3:p=o.f4(new n.k_(e,a))
q=[p==null?null:p.a0()]
s=1
break
case 1:return A.az(q,r)}})
return A.aA($async$$3,r)},
$S:3}
A.k_.prototype={
$0(){var s=this.b,r=A.a9(s[0]),q=J.ah(t.j.a(s[1]),t.N),p=A.b1(s[2]),o=B.bI[A.b1(s[3])],n=A.dI(s[4])
s=A.iH(s[5])
return A.n6(this.a,A.oo(p),r,q,B.ci,null,n,o,s)},
$S:13}
A.k6.prototype={
$3(a,b,c){return this.dF(a,b,c)},
dF(a,b,c){var s=0,r=A.aC(t.W),q,p,o,n
var $async$$3=A.al(function(d,e){if(d===1)return A.ay(e,r)
for(;;)switch(s){case 0:o=A
n=A
s=3
return A.a5(A.dN(b),$async$$3)
case 3:p=o.f4(new n.jZ(e,a))
q=[p==null?null:p.a0()]
s=1
break
case 1:return A.az(q,r)}})
return A.aA($async$$3,r)},
$S:3}
A.jZ.prototype={
$0(){var s=this.b,r=A.a9(s[0]),q=J.ah(t.j.a(s[1]),t.N),p=A.dI(s[2])
return A.rE(this.a,r,q,A.dI(s[3]),p)},
$S:59}
A.k7.prototype={
$3(a,b,c){return this.dE(a,b,c)},
dE(a,b,c){var s=0,r=A.aC(t.W),q,p,o,n
var $async$$3=A.al(function(d,e){if(d===1)return A.ay(e,r)
for(;;)switch(s){case 0:o=A
n=A
s=3
return A.a5(A.dN(b),$async$$3)
case 3:p=o.f4(new n.jY(e,a))
q=[p==null?null:p.a0()]
s=1
break
case 1:return A.az(q,r)}})
return A.aA($async$$3,r)},
$S:3}
A.jY.prototype={
$0(){var s,r=this.b,q=A.b1(r[0]),p=t.N,o=J.ah(t.j.a(r[1]),p),n=A.iH(r[2]),m=A.dI(r[3])
p=A.S(p,t.i)
for(r=t.L.a(r[4]).gav(),r=r.gq(r);r.j();){s=r.gn()
p.t(0,A.a9(s.a),A.mz(s.b))}return A.t_(this.a,q,o,p,m,n)},
$S:13}
A.k8.prototype={
$3(a,b,c){var s,r,q,p,o,n=[]
for(s=A.rk(J.ah(t.j.a(a[0]),t.N),A.a9(a[1]),B.bO[A.b1(a[2])]),r=s.length,q=t.f,p=0;p<s.length;s.length===r||(0,A.r)(s),++p){o=s[p]
n.push(A.b([o.a,o.e.a,o.eJ()],q))}return n},
$S:2}
A.k9.prototype={
$3(a,b,c){var s=A.oj(B.bN[A.b1(a[0])])
return[A.cf(s.b,0,null),A.cf(s.c,0,null)]},
$S:2}
A.ka.prototype={
$3(a,b,c){var s=A.oG()
return[A.cf(s.a,0,null),A.cf(s.b,0,null)]},
$S:2}
A.kb.prototype={
$3(a,b,c){var s=A.oV()
return[A.cf(s.a,0,null),A.cf(s.b,0,null)]},
$S:2}
A.kc.prototype={
$3(a,b,c){return this.dD(a,b,c)},
dD(a,b,c){var s=0,r=A.aC(t.W),q,p,o,n
var $async$$3=A.al(function(d,e){if(d===1)return A.ay(e,r)
for(;;)switch(s){case 0:n=A
s=3
return A.a5(b.$1("assets/assets/recog/pieces.bin"),$async$$3)
case 3:p=n.oI(e)
o=A.rG(new A.d9(A.b1(a[0]),A.b1(a[1]),t.D.a(a[2])),p)
q=[o==null?null:o.a0()]
s=1
break
case 1:return A.az(q,r)}})
return A.aA($async$$3,r)},
$S:3}
A.kd.prototype={
$3(a,b,c){return this.dC(a,b,c)},
dC(a,b,c){var s=0,r=A.aC(t.W),q,p,o,n,m,l,k
var $async$$3=A.al(function(d,e){if(d===1)return A.ay(e,r)
for(;;)switch(s){case 0:s=3
return A.a5(A.f3(b),$async$$3)
case 3:p=A.b([],t.Q)
for(o=t.j,o=A.nf(A.a9(a[0]),J.ah(o.a(a[1]),t.N),J.ah(o.a(a[2]),t.S),700),o=new A.ad(o,A.q(o).h("ad<1,2>")).gq(0),n=t.f;o.j();){m=o.d
l=m.a
k=m.b
p.push(A.b([l,""+k.b+" "+B.c.N(k.c," ")],n))}q=[p]
s=1
break
case 1:return A.az(q,r)}})
return A.aA($async$$3,r)},
$S:3}
A.k5.prototype={
$3(a,b,c){return this.dB(a,b,c)},
dB(a,b,c){var s=0,r=A.aC(t.W),q,p=2,o=[],n=[],m,l,k,j,i,h,g
var $async$$3=A.al(function(d,e){if(d===1){o.push(e)
s=p}for(;;)switch(s){case 0:s=3
return A.a5(A.f3(b),$async$$3)
case 3:s=4
return A.a5(b.$1("data/openings.txt"),$async$$3)
case 4:h=e
m=A.oF(B.eb.eE(h))
h=new A.co(A.am(A.cx(A.p1(t.d1.a(a[0])),m),"stream",t.K))
p=5
g=t.H
case 8:s=10
return A.a5(h.j(),$async$$3)
case 10:if(!e){s=9
break}l=h.gn()
k=null
j=null
i=l
k=i.a
j=i.b
c.$1([k,j])
s=11
return A.a5(A.om(B.a2,g),$async$$3)
case 11:s=8
break
case 9:n.push(7)
s=6
break
case 5:n=[2]
case 6:p=2
s=12
return A.a5(h.af(),$async$$3)
case 12:s=n.pop()
break
case 7:q=B.c7
s=1
break
case 1:return A.az(q,r)
case 2:return A.ay(o.at(-1),r)}})
return A.aA($async$$3,r)},
$S:3}
A.d9.prototype={
f3(a){var s,r,q,p,o,n,m,l=this.a,k=2*a,j=l+k,i=this.b,h=i+k,g=new Uint8Array(j*h*3)
for(k=l-1,s=this.c,--i,r=0;r<h;++r)for(q=r*j,p=B.a.M(r-a,0,i)*l,o=0;o<j;++o){n=(q+o)*3
m=(p+B.a.M(o-a,0,k))*3
g[n]=s[m]
g[n+1]=s[m+1]
g[n+2]=s[m+2]}return new A.d9(j,h,g)},
ci(b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=this,a7=a6.a,a8=a6.b,a9=b0/Math.max(a7,a8)
if(a9>=1)return a6
s=Math.max(1,B.d.R(a7*a9))
r=Math.max(1,B.d.R(a8*a9))
q=A.kp(a6)
p=new Uint8Array(s*r*3)
for(o=q.c,n=q.a,m=0;m<r;m=k){l=B.d.R(m*a8/r)
k=m+1
j=Math.max(l+1,B.d.R(k*a8/r))
for(i=m*s,h=j*n,g=l*n,f=j-l,e=0;e<s;e=c){d=B.d.R(e*a7/s)
c=e+1
b=Math.max(d+1,B.d.R(c*a7/s))
for(a=(i+e)*3,a0=(h+b)*3,a1=(h+d)*3,a2=(g+b)*3,a3=(g+d)*3,a4=(b-d)*f,a5=0;a5<3;++a5)p[a+a5]=B.a.M(B.d.E((o[a0+a5]-o[a1+a5]-o[a2+a5]+o[a3+a5])/a4),0,255)}}return new A.d9(s,r,p)}}
A.fR.prototype={
dK(a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a0.a
for(s=a0.b,r=a0.c,q=this.c,p=this.a,o=q.$flags|0,n=0;n<s;n=k){m=new Float64Array(3)
for(l=n*a,k=n+1,j=k*p,i=n*p,h=0;h<a;++h)for(g=(l+h)*3,f=(j+h+1)*3,e=(i+h+1)*3,d=0;d<3;++d){m[d]=m[d]+r[g+d]
c=q[e+d]
b=m[d]
o&2&&A.l(q)
q[f+d]=c+b}}}}
A.dT.prototype={
l(a){return"BoardBox("+B.d.cc(this.a,1)+", "+B.d.cc(this.b,1)+", "+B.d.cc(this.c,1)+")"}}
A.ji.prototype={
$3(a,b,c){var s=this,r=s.a,q=s.b,p=s.c,o=(b+q)*p+a,n=s.d
p=(b+n)*p+a
return A.qz(r[(o+q)*3+c],r[(o+n)*3+c],r[(p+q)*3+c],r[(p+n)*3+c])},
$S:60}
A.iM.prototype={
$2(a,b){var s,r,q,p,o
for(s=this.a,r=a*3,q=0,p=0;p<3;++p){o=s[r+p]-b[p]
q+=o*o}return Math.sqrt(q)},
$S:61}
A.fx.prototype={}
A.j4.prototype={
$2(a,b){var s,r,q,p,o,n,m,l,k=A.b([0,0,0],t.n)
for(s=a+2,r=b+2,q=this.a,p=a;p<s;++p)for(o=p*24,n=b;n<r;++n)for(m=(o+n)*3,l=0;l<3;++l)k[l]=k[l]+q[m+l]/4
return k},
$S:87}
A.ff.prototype={
a0(){var s=this,r=s.a,q=s.f,p=q==null,o=p?null:q.a
q=p?null:q.b
return[r.a,r.b,r.c,s.b,s.c,s.d,s.e,o,q]},
gf5(){var s,r,q
if(this.gbp().a>12)return!0
s=this.gaN()
r=new A.aT(s,A.q(s).h("aT<2>"))
s=r.B(0,"K")?0:1
q=r.B(0,"k")?0:1
return s+q>this.gbp().a},
cl(a){var s=B.a.v(a,8),r=B.a.C(a,8)
if(this.d){s=7-s
r=7-r}return A.o(97+r)+(8-s)},
gaN(){var s,r,q,p=t.N
p=A.S(p,p)
for(s=this.b,r=0;r<64;++r){q=s[r]
if(q>0&&q<13)p.t(0,this.cl(r),".PNBRQKpnbrqk?"[s[r]])}return p},
gbp(){var s,r,q,p=A.c5(t.N)
for(s=this.c,r=this.b,q=0;q<64;++q)if(s[q]<0.9||r[q]===13)p.a4(0,this.cl(q))
return p}}
A.j0.prototype={
$1(a){var s=this.a[a]
return s>0&&s<13},
$S:1}
A.iS.prototype={
$2(a,b){var s,r,q,p=this.a[a]
for(s=p.length,r=-1,q=0;q<s;++q){if(b.B(0,q))continue
if(r<0||p[q]>p[r])r=q}this.b[a]=r
s=this.c
s[a]=Math.min(s[a],0.5)},
$S:63}
A.iR.prototype={
$2(a,b){var s=this.a,r=this.b
return B.d.T(s[b][r],s[a][r])},
$S:4}
A.iP.prototype={
$1(a){var s,r,q,p
for(s=this.a,r=0,q=0,p=0;p<64;++p)if(s[p]===a){++r
q+=B.a.v(p,8)}return r===0?0/0:q/r},
$S:25}
A.jl.prototype={
$2(a,b){var s=this.a,r=s.k(0,a),q=r.a,p=r.b,o=s.k(0,b),n=o.a,m=o.b
return(q[0]*n[0]+q[1]*n[1]+q[2]*n[2])/(p*m)},
$S:26}
A.jp.prototype={
$2(a,b){var s,r,q=this.a
if(!q.ag(a)||!q.ag(b))return!1
s=q.k(0,a).b
r=q.k(0,b).b
q=!1
if(s>=20)if(r>=20){q=s/r
q=q>0.6&&q<1.6&&this.b.$2(a,b)>=0.95}return q},
$S:66}
A.jn.prototype={
$3(a,b,c){var s,r,q,p,o,n
for(s=this.a,r=this.b,q=0,p=0;p<3;++p){o=s[a][p]+r.k(0,a)[p]/c
n=s[b][p]+r.k(0,b)[p]/c
if(o<-20||o>275||n<-20||n>275)return 999
q=Math.max(q,Math.abs(o-n))}return q},
$S:67}
A.jm.prototype={
$2(a,b){var s,r=this.a
if(!r.ag(a)||!r.ag(b))return null
for(r=this.b,s=1;s>=0.3;s-=0.05)if(r.$3(a,b,s)<30)return s
return null},
$S:68}
A.jj.prototype={
$1(a){var s,r=this,q=r.a,p=!1
if(a!==q){s=r.b
if(a!==s){p=r.c
q=p.ag(a)&&p.k(0,a).b>0.6*Math.min(p.k(0,q).b,p.k(0,s).b)&&r.d.$2(a,q)>0.95}else q=p}else q=p
return q},
$S:1}
A.jk.prototype={
$1(a){var s=this,r=s.a
return a!==r&&a!==s.b&&s.c.$3(a,r,s.d)<30},
$S:1}
A.jo.prototype={
$1(a){var s=this.a[a]
return s>0&&s<13},
$S:1}
A.jb.prototype={
$1(a){var s=this.a,r=this.b
return new A.d(s.a+(B.a.C(a,8)+0.5)*r,s.b+(B.a.v(a,8)+0.5)*r)},
$S:69}
A.jh.prototype={
$2(a,b){var s,r=B.d.E(a),q=B.d.E(b),p=!0
if(r>=0)if(q>=0){p=this.a
p=r>=p.a||q>=p.b}if(p)return null
p=this.a
s=(q*p.a+r)*3
p=p.c
return A.b([p[s],p[s+1],p[s+2]],t.t)},
$S:70}
A.ja.prototype={
$2(a,b){var s=this.a,r=this.b,q=B.d.R((a-s.a)/r),p=B.d.R((b-s.b)/r)
if(q<0||p<0||q>7||p>7)return null
return p*8+q},
$S:71}
A.jd.prototype={
$2(a,b){var s=new A.je(a),r=B.a.C(b,8)===7?b-1:b+1,q=this.a,p=s.$1(q[b])
q=s.$1(q[r])
return Math.min(A.n2(p),A.n2(q))},
$S:72}
A.je.prototype={
$1(a){var s=this.a
return Math.max(Math.abs(s[0]-a[0]),Math.max(Math.abs(s[1]-a[1]),Math.abs(s[2]-a[2])))},
$S:73}
A.j9.prototype={
$5(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i,h,g
for(s=this.c,r=c*e,q=d*e,p=this.a,o=this.b,n=0,m=null,l=-2;l<=2;++l){k=a+r*l/2
j=b+q*l/2
i=p.$2(k,j)
h=o.$2(k,j)
if(i==null||h==null)continue
g=s.$2(h,i)
if(g>n){m=h
n=g}}return new A.d(n,m)},
$S:74}
A.jg.prototype={
$1(a){var s=this.a[a]
return s>0&&s<13},
$S:1}
A.jc.prototype={
$1(a){var s=J.L(a),r=this.a
return Math.abs(s.k(a,0)-r[0])<40&&Math.abs(s.k(a,1)-r[1])<40&&Math.abs(s.k(a,2)-r[2])<40},
$S:75}
A.jf.prototype={
$2(a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this.a,c=d.$1(a1),b=c.a,a=c.b,a0=d.$1(a2)
d=b-a0.a
s=a-a0.b
r=Math.sqrt(d*d+s*s)
q=d/r
p=s/r
o=-p
for(d=[0.25,0.35,0.45],s=this.b,n=this.c,m=0.03*s,l=0,k=0;k<3;++k){j=d[k]
for(i=[-0.15,0.15],h=b-q*j*s,g=a-p*j*s,f=0;f<2;++f){e=i[f]
if(n.$5(h+o*e*s,g+q*e*s,q,p,m).a>45)++l}}return l},
$S:26}
A.eN.prototype={}
A.h7.prototype={
f6(a){var s,r,q,p,o,n=this.a,m=A.lR(A.lR(A.ky(A.ky(A.ky(a,24,3,n[0]),12,n[0].b,n[1]),6,n[1].b,n[2]),n[3],!0),n[4],!1),l=m[0]
for(n=m.length,s=0;s<n;++s){r=m[s]
if(r>l)l=r}q=new Float64Array(n)
for(p=0,o=0;o<n;++o){q[o]=Math.exp(m[o]-l)
p+=q[o]}for(o=0;o<n;++o)q[o]=q[o]/p
return q}}
A.bN.prototype={
a5(){return"TwinSource."+this.b}}
A.aJ.prototype={
eJ(){var s,r=this,q=A.S(t.N,t.X)
q.t(0,"s",r.b.a)
q.t(0,"w",r.c?1:0)
q.t(0,"m",J.nX(r.d," "))
s=r.f
if(s!=null)q.t(0,"r",s)
s=r.r
if(s!=null)q.t(0,"e",s)
s=r.w
if(s!=null)q.t(0,"me",s)
s=r.x
if(s!=null)q.t(0,"oe",s)
s=r.y
if(s!=null)q.t(0,"n",s)
s=r.z
if(s!=null)q.t(0,"o",s)
s=r.at
if(s.a!==0){s=A.at(s,A.q(s).c)
q.t(0,"d",s)}return B.o.aX(q,null)}}
A.dc.prototype={
a5(){return"SlipKind."+this.b}}
A.aX.prototype={
a0(){var s=this
return A.b([s.a,s.b,s.c.a,s.d,s.e],t.f)}}
A.fI.prototype={
a0(){var s,r,q,p,o,n=this,m=B.c.N(n.a,","),l=A.b([],t.Q)
for(s=n.b,r=s.length,q=t.f,p=0;p<s.length;s.length===r||(0,A.r)(s),++p){o=s[p]
l.push(A.b([o.a,o.b,o.c.a,o.d,o.e],q))}return A.aU(["l",m,"p",l,"b",n.c,"w",n.d],t.N,t.K)}}
A.jq.prototype={
$2(a,b){return b.e.T(0,a.e)},
$S:76}
A.fJ.prototype={
a0(){var s=this
return A.aU(["l",s.a,"b",s.b,"r",B.c.N(s.c," "),"v",B.c.N(s.d," ")],t.N,t.K)}}
A.jP.prototype={
$1(a){var s,r
if(a===0)return!1
s=B.a.i(a,17)&7
if(s===1||(B.a.i(a,14)&7)!==0)return!0
if(s!==2&&this.a.a[B.a.i(a,7)&127]!==0)return!0
s=this.a
s.H(a)
r=s.aA()
s.V()
return r},
$S:1}
A.jQ.prototype={
$1(a){var s
if(this.a[a]===this.b[a])s=0
else{s=this.c
s=A.j8(s[a],-s[a+1])}return s},
$S:25}
A.jX.prototype={
$2(a,b){return B.a.T(b.b,a.b)},
$S:77}
A.hF.prototype={
a0(){var s,r,q,p,o,n,m=this,l=t.Q,k=A.b([],l)
for(s=m.a,r=s.length,q=t.f,p=0;p<s.length;s.length===r||(0,A.r)(s),++p){o=s[p]
k.push(A.b([o.a,o.b,o.c],q))}s=A.b([],l)
for(r=m.b,o=r.length,p=0;p<r.length;r.length===o||(0,A.r)(r),++p){n=r[p]
s.push(A.b([n.a,n.b,n.c],q))}l=A.b([],l)
for(r=m.c,o=r.length,p=0;p<r.length;r.length===o||(0,A.r)(r),++p){n=r[p]
l.push(A.b([n.a,n.b,n.c],q))}return A.aU(["s",k,"c",s,"h",l,"w",m.d],t.N,t.X)}}
A.hG.prototype={
$1(a){a.toString
return J.ah(t.j.a(a),t.N)},
$S:78}
A.jU.prototype={
dA(a){var s=this
return function(){var r=a
var q=0,p=1,o=[],n,m,l,k,j,i,h,g,f,e,d,c
return function $async$$1(b,a0,a1){if(a0===1){o.push(a1)
q=p}for(;;)switch(q){case 0:n=r.$ti,m=new A.v(r,r.gm(0),n.h("v<x.E>")),l=s.a,k=s.b,j=t.S,n=n.h("x.E"),i=s.c
case 2:if(!m.j()){q=3
break}h=m.d
if(h==null)h=n.a(h)
g=h.a
f=h.b
e=h.c
h=A.ko(2026,1,1,0,0,0)
d=A.rM(new A.aJ(g,B.ao,f,e,h,null,null,null,null,null,null,A.c5(j)),l,k)
q=4
return b.b=new A.d("g"+g,B.o.aX(d.a0(),null)),1
case 4:c=A.rW(d)
h=c.length
if(h!==0)i.push(new A.bR(g,e,c))
q=2
break
case 3:return 0
case 1:return b.c=o.at(-1),3}}}},
$1(a){return new A.aj(this.dA(a),t.el)},
$S:79}
A.jF.prototype={
$1(a){var s=this.a,r=s.k(0,a)
if(r==null){r=new A.jG(a).$0()
s.t(0,a,r)
s=r}else s=r
return s},
$S:80}
A.jG.prototype={
$0(){var s=0,r=A.aC(t.D),q,p=this,o,n,m,l
var $async$$0=A.al(function(a,b){if(a===1)return A.ay(b,r)
for(;;)switch(s){case 0:o=p.a
s=3
return A.a5(A.l_(A.kG(v.G.self.location.href).dn(o)),$async$$0)
case 3:n=b
m=n.a
l=n.b
if(m!==200)throw A.c(A.bJ(o+": "+m))
q=l
s=1
break
case 1:return A.az(q,r)}})
return A.aA($async$$0,r)},
$S:81}
A.jD.prototype={
$1(a){var s,r,q,p,o,n=t.c.a(a.data),m=n[0]
m.toString
s=A.a9(n[1])
r=[]
for(q=B.c.a2(n,2),p=q.$ti,q=new A.v(q,q.gm(0),p.h("v<x.E>")),p=p.h("x.E");q.j();){o=q.d
r.push(A.t0(o==null?p.a(o):o))}q=this.a
q.a=q.a.dt(new A.jC(new A.jE(m),s,r,this.b),t.H)},
$S:82}
A.jE.prototype={
$2(a,b){return v.G.self.postMessage(A.rC([this.a,a],b))},
$S:83}
A.jC.prototype={
$1(a){var s=0,r=A.aC(t.H),q=1,p=[],o=this,n,m,l,k,j,i,h,g
var $async$$1=A.al(function(b,c){if(b===1){p.push(c)
s=q}for(;;)switch(s){case 0:q=3
l=o.a
k=$.nO().k(0,o.b).$3(o.c,o.d,new A.jB(l))
if(!t.dE.b(k)){j=new A.p($.t,t.d8)
j.a=8
j.c=k
k=j}g=l
s=6
return A.a5(k,$async$$1)
case 6:g.$2("done",c)
q=1
s=5
break
case 3:q=2
h=p.pop()
n=A.U(h)
m=A.a1(h)
o.a.$2("error",[o.b+": "+A.u(n)+"\n"+A.u(m)])
s=5
break
case 2:s=1
break
case 5:return A.az(null,r)
case 1:return A.ay(p.at(-1),r)}})
return A.aA($async$$1,r)},
$S:84}
A.jB.prototype={
$1(a){return this.a.$2("step",a)},
$S:85};(function aliases(){var s=J.ba.prototype
s.dJ=s.l
s=A.m.prototype
s.cn=s.W})();(function installTearOffs(){var s=hunkHelpers._static_2,r=hunkHelpers._static_0,q=hunkHelpers._static_1,p=hunkHelpers._instance_2u,o=hunkHelpers._instance_1u,n=hunkHelpers._instance_0u,m=hunkHelpers.installStaticTearOff
s(J,"qh","ot",14)
r(A,"qu","oJ",8)
q(A,"r_","pc",7)
q(A,"r0","pd",7)
q(A,"r1","pe",7)
r(A,"n1","qS",0)
s(A,"r2","qD",6)
p(A.p.prototype,"gdV","dW",6)
var l
o(l=A.cn.prototype,"gdO","b8",15)
p(l,"gdQ","aS",6)
n(l,"gdT","bb",0)
n(l=A.dl.prototype,"gcJ","bg",0)
n(l,"gcK","bh",0)
n(l=A.dj.prototype,"gcJ","bg",0)
n(l,"gcK","bh",0)
o(l=A.co.prototype,"gef","eg",15)
p(l,"gej","ek",6)
n(l,"geh","ei",0)
s(A,"n3","ox",14)
q(A,"rb","q6",19)
m(A,"n9",2,null,["$1$2","$2"],["na",function(a,b){return A.na(a,b,t.q)}],58,0)
n(A.eK.prototype,"gf_","aM",18)
o(A.cA.prototype,"geU","eV",1)
o(A.bA.prototype,"geO","eP",20)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.inherit,q=hunkHelpers.inheritMany
r(A.k,null)
q(A.k,[A.kt,J.e6,A.da,J.bX,A.e,A.dW,A.A,A.m,A.bp,A.hu,A.v,A.ee,A.dh,A.es,A.et,A.ep,A.e1,A.c0,A.df,A.cm,A.bZ,A.cj,A.be,A.hJ,A.h4,A.cM,A.dy,A.H,A.fX,A.ec,A.ed,A.c4,A.cT,A.ck,A.eA,A.er,A.iy,A.eP,A.f0,A.bb,A.av,A.eJ,A.eY,A.iz,A.eB,A.eD,A.dp,A.aK,A.I,A.hI,A.eF,A.bj,A.p,A.eC,A.ce,A.cn,A.eE,A.dj,A.ey,A.eH,A.i3,A.cl,A.co,A.iG,A.iq,A.eO,A.dY,A.e_,A.io,A.iC,A.bq,A.b8,A.i4,A.ej,A.dd,A.i5,A.as,A.a8,A.N,A.eX,A.hy,A.X,A.dF,A.hL,A.ai,A.h3,A.eK,A.T,A.h0,A.d7,A.aP,A.bB,A.h8,A.cA,A.bY,A.db,A.bA,A.aw,A.eZ,A.fe,A.F,A.fo,A.bP,A.dU,A.C,A.br,A.c9,A.h1,A.h5,A.aI,A.eo,A.eU,A.hq,A.e4,A.bz,A.bk,A.fD,A.h6,A.hi,A.d9,A.fR,A.dT,A.fx,A.ff,A.eN,A.h7,A.aJ,A.aX,A.fI,A.fJ,A.hF])
q(J.e6,[J.e8,J.cS,J.cU,J.c2,J.c3,J.bu,J.b9])
q(J.cU,[J.ba,J.n,A.c7,A.d4])
q(J.ba,[J.ek,J.bg,J.aR])
r(J.e7,A.da)
r(J.fT,J.n)
q(J.bu,[J.cR,J.e9])
q(A.e,[A.bi,A.j,A.bv,A.af,A.bL,A.bM,A.aW,A.dq,A.ez,A.eW,A.aj])
q(A.bi,[A.bo,A.dH])
r(A.dn,A.bo)
r(A.dk,A.dH)
r(A.aO,A.dk)
q(A.A,[A.cX,A.aY,A.ea,A.ev,A.en,A.eI,A.cW,A.dR,A.ar,A.dg,A.eu,A.bf,A.dZ])
r(A.cg,A.m)
r(A.dX,A.cg)
q(A.bp,[A.fA,A.fP,A.fB,A.hH,A.jx,A.jz,A.hT,A.hS,A.iK,A.iJ,A.ig,A.ij,A.hA,A.hC,A.fZ,A.jN,A.jO,A.fk,A.fi,A.fl,A.ha,A.he,A.hb,A.hc,A.hd,A.h9,A.hf,A.fy,A.fz,A.hw,A.fm,A.fp,A.fv,A.ft,A.fs,A.fM,A.fK,A.jK,A.jL,A.jJ,A.h2,A.hr,A.ht,A.iY,A.iU,A.iV,A.fE,A.hn,A.k2,A.k3,A.k4,A.k6,A.k7,A.k8,A.k9,A.ka,A.kb,A.kc,A.kd,A.k5,A.ji,A.j0,A.iP,A.jn,A.jj,A.jk,A.jo,A.jb,A.je,A.j9,A.jg,A.jc,A.jP,A.jQ,A.hG,A.jU,A.jF,A.jD,A.jC,A.jB])
q(A.fA,[A.jM,A.hg,A.hU,A.hV,A.iA,A.iI,A.hX,A.hY,A.hZ,A.i_,A.i0,A.hW,A.fH,A.i6,A.ib,A.ia,A.i8,A.i7,A.ie,A.id,A.ic,A.ii,A.hB,A.hz,A.hD,A.ix,A.iw,A.hQ,A.i2,A.i1,A.is,A.ir,A.iv,A.iX,A.iE,A.iD,A.fC,A.hP,A.fn,A.fN,A.jw,A.iZ,A.ju,A.k1,A.k0,A.k_,A.jZ,A.jY,A.jG])
q(A.j,[A.x,A.cK,A.Z,A.aT,A.ad])
q(A.x,[A.bK,A.cY,A.d8,A.eM])
r(A.cI,A.bv)
r(A.cJ,A.bL)
r(A.c_,A.aW)
q(A.cm,[A.eR,A.eS,A.eT])
r(A.d,A.eR)
r(A.bR,A.eS)
r(A.bS,A.eT)
q(A.bZ,[A.aF,A.cN])
q(A.be,[A.cG,A.dx])
r(A.cH,A.cG)
r(A.bt,A.fP)
r(A.d6,A.aY)
q(A.hH,[A.hx,A.cC])
q(A.H,[A.aS,A.eL])
r(A.cV,A.aS)
q(A.fB,[A.jy,A.iL,A.j1,A.ih,A.ik,A.hR,A.h_,A.ip,A.hM,A.fh,A.fg,A.fj,A.hv,A.j3,A.j2,A.fq,A.fu,A.fw,A.fL,A.jv,A.jV,A.jW,A.hs,A.j5,A.ho,A.iM,A.j4,A.iS,A.iR,A.jl,A.jp,A.jm,A.jh,A.ja,A.jd,A.jf,A.jq,A.jX,A.jE])
r(A.c6,A.c7)
r(A.eQ,A.eP)
r(A.au,A.eQ)
r(A.f2,A.au)
r(A.f_,A.f2)
q(A.d4,[A.ef,A.c8])
q(A.c8,[A.dt,A.dv])
r(A.du,A.dt)
r(A.bc,A.du)
r(A.dw,A.dv)
r(A.ae,A.dw)
q(A.bc,[A.cZ,A.d_])
q(A.ae,[A.d1,A.d2,A.d3,A.eg,A.eh,A.d5,A.bx])
r(A.dA,A.eI)
r(A.di,A.eF)
r(A.bh,A.cn)
q(A.ce,[A.dz,A.dr])
r(A.ch,A.dz)
r(A.dl,A.dj)
r(A.eV,A.ey)
q(A.eH,[A.ci,A.dm])
r(A.ds,A.bh)
r(A.iu,A.iG)
r(A.b0,A.dx)
q(A.dY,[A.fc,A.fU])
q(A.e_,[A.fd,A.fW,A.fV,A.hN])
r(A.eb,A.cW)
r(A.im,A.io)
q(A.ar,[A.cd,A.e5])
r(A.eG,A.dF)
q(A.i4,[A.bG,A.a3,A.cF,A.aQ,A.bs,A.aE,A.aV,A.cL,A.bN,A.dc])
r(A.aH,A.h0)
s(A.cg,A.df)
s(A.dH,A.m)
s(A.eP,A.m)
s(A.eQ,A.c0)
s(A.dt,A.m)
s(A.du,A.c0)
s(A.dv,A.m)
s(A.dw,A.c0)
s(A.f2,A.df)
s(A.bh,A.eE)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{a:"int",h:"double",Q:"num",i:"String",w:"bool",N:"Null",f:"List",k:"Object",aG:"Map",G:"JSObject"},mangledNames:{},types:["~()","w(a)","f<k?>(f<k?>,B<a_>(i),~(f<k?>))","B<f<k?>>(f<k?>,B<a_>(i),~(f<k?>))","a(a,a)","N()","~(k,ax)","~(~())","a()","N(@)","~(@)","N(k,ax)","w(T)","br?()","a(@,@)","~(k?)","~(k?,k?)","@()","h()","@(@)","w(bG)","w(a3)","h(h,h)","~(a,a)","w(C)","h(a)","h(a,a)","~(a,a[h])","w(aw)","@(i)","B<~>()","i(a)","w(F)","F()","w(a,h)","0&(i,a?)","a(a)","bP(a,a)","@(@,i)","~(a,a,a,w)","w(f<a>,a3)","N(@,ax)","w(f<f<a>>,a3)","C()","~(a)","w(i)","c1(a)","cO(a)","~(a,i)","bk()","i(bw)","bz(aV{at:bA?,fen:i,move:i?,moves:f<i>})","i?(i?)","B<+(a,a_)>()","~(a,@)","i?()","w()","p<@>?()","0^(0^,0^)<Q>","c9?()","h(a,a,a)","h(a,f<h>)","N(~())","~(a,bF<a>)","~(a,T?)","i(a,i)","w(a,a)","h(a,a,h)","h?(a,a)","+(h,h)(a)","f<a>?(h,h)","a?(h,h)","h(f<a>,a)","h(f<h>)","+(h,f<a>?)(h,h,h,h,h)","w(f<a>)","a(aJ,aJ)","a(aX,aX)","f<i>(k?)","e<+(i,i)>(e<+(i,w,f<i>)>)","B<a_>(i)","B<a_>()","N(G)","~(i,f<k?>)","B<~>(~)","~(f<k?>)","0&()","f<h>(a,a)","h(Q,Q)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.d&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.bR&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"4;":a=>b=>b instanceof A.bS&&A.rD(a,b.a)}}
A.pA(v.typeUniverse,JSON.parse('{"ek":"ba","bg":"ba","aR":"ba","tf":"c7","e8":{"w":[],"y":[]},"cS":{"N":[],"y":[]},"cU":{"G":[]},"ba":{"G":[]},"n":{"f":["1"],"j":["1"],"G":[],"e":["1"]},"e7":{"da":[]},"fT":{"n":["1"],"f":["1"],"j":["1"],"G":[],"e":["1"]},"bu":{"h":[],"Q":[],"aa":["Q"]},"cR":{"h":[],"a":[],"Q":[],"aa":["Q"],"y":[]},"e9":{"h":[],"Q":[],"aa":["Q"],"y":[]},"b9":{"i":[],"aa":["i"],"y":[]},"bi":{"e":["2"]},"bo":{"bi":["1","2"],"e":["2"],"e.E":"2"},"dn":{"bo":["1","2"],"bi":["1","2"],"j":["2"],"e":["2"],"e.E":"2"},"dk":{"m":["2"],"f":["2"],"bi":["1","2"],"j":["2"],"e":["2"]},"aO":{"dk":["1","2"],"m":["2"],"f":["2"],"bi":["1","2"],"j":["2"],"e":["2"],"m.E":"2","e.E":"2"},"cX":{"A":[]},"dX":{"m":["a"],"f":["a"],"j":["a"],"e":["a"],"m.E":"a"},"j":{"e":["1"]},"x":{"j":["1"],"e":["1"]},"bK":{"x":["1"],"j":["1"],"e":["1"],"x.E":"1","e.E":"1"},"bv":{"e":["2"],"e.E":"2"},"cI":{"bv":["1","2"],"j":["2"],"e":["2"],"e.E":"2"},"cY":{"x":["2"],"j":["2"],"e":["2"],"x.E":"2","e.E":"2"},"af":{"e":["1"],"e.E":"1"},"bL":{"e":["1"],"e.E":"1"},"cJ":{"bL":["1"],"j":["1"],"e":["1"],"e.E":"1"},"bM":{"e":["1"],"e.E":"1"},"aW":{"e":["1"],"e.E":"1"},"c_":{"aW":["1"],"j":["1"],"e":["1"],"e.E":"1"},"cK":{"j":["1"],"e":["1"],"e.E":"1"},"cg":{"m":["1"],"f":["1"],"j":["1"],"e":["1"]},"d8":{"x":["1"],"j":["1"],"e":["1"],"x.E":"1","e.E":"1"},"bZ":{"aG":["1","2"]},"aF":{"bZ":["1","2"],"aG":["1","2"]},"dq":{"e":["1"],"e.E":"1"},"cN":{"bZ":["1","2"],"aG":["1","2"]},"cG":{"be":["1"],"bF":["1"],"j":["1"],"e":["1"]},"cH":{"be":["1"],"bF":["1"],"j":["1"],"e":["1"]},"d6":{"aY":[],"A":[]},"ea":{"A":[]},"ev":{"A":[]},"dy":{"ax":[]},"en":{"A":[]},"aS":{"H":["1","2"],"aG":["1","2"],"H.V":"2","H.K":"1"},"Z":{"j":["1"],"e":["1"],"e.E":"1"},"aT":{"j":["1"],"e":["1"],"e.E":"1"},"ad":{"j":["a8<1,2>"],"e":["a8<1,2>"],"e.E":"a8<1,2>"},"cV":{"aS":["1","2"],"H":["1","2"],"aG":["1","2"],"H.V":"2","H.K":"1"},"ck":{"em":[],"bw":[]},"ez":{"e":["em"],"e.E":"em"},"er":{"bw":[]},"eW":{"e":["bw"],"e.E":"bw"},"c6":{"G":[],"y":[]},"c7":{"G":[],"y":[]},"au":{"c1":[],"m":["ab"],"f":["ab"],"j":["ab"],"e":["ab"],"y":[],"m.E":"ab"},"f_":{"c1":[],"m":["ab"],"f":["ab"],"j":["ab"],"e":["ab"],"y":[],"m.E":"ab"},"d4":{"G":[]},"ef":{"G":[],"y":[]},"c8":{"ac":["1"],"G":[]},"bc":{"m":["h"],"f":["h"],"ac":["h"],"j":["h"],"G":[],"e":["h"]},"ae":{"m":["a"],"f":["a"],"ac":["a"],"j":["a"],"G":[],"e":["a"]},"cZ":{"bc":[],"fF":[],"m":["h"],"f":["h"],"ac":["h"],"j":["h"],"G":[],"e":["h"],"y":[],"m.E":"h"},"d_":{"bc":[],"fG":[],"m":["h"],"f":["h"],"ac":["h"],"j":["h"],"G":[],"e":["h"],"y":[],"m.E":"h"},"d1":{"ae":[],"m":["a"],"f":["a"],"ac":["a"],"j":["a"],"G":[],"e":["a"],"y":[],"m.E":"a"},"d2":{"ae":[],"fQ":[],"m":["a"],"f":["a"],"ac":["a"],"j":["a"],"G":[],"e":["a"],"y":[],"m.E":"a"},"d3":{"ae":[],"cO":[],"m":["a"],"f":["a"],"ac":["a"],"j":["a"],"G":[],"e":["a"],"y":[],"m.E":"a"},"eg":{"ae":[],"m":["a"],"f":["a"],"ac":["a"],"j":["a"],"G":[],"e":["a"],"y":[],"m.E":"a"},"eh":{"ae":[],"m":["a"],"f":["a"],"ac":["a"],"j":["a"],"G":[],"e":["a"],"y":[],"m.E":"a"},"d5":{"ae":[],"m":["a"],"f":["a"],"ac":["a"],"j":["a"],"G":[],"e":["a"],"y":[],"m.E":"a"},"bx":{"ae":[],"a_":[],"m":["a"],"f":["a"],"ac":["a"],"j":["a"],"G":[],"e":["a"],"y":[],"m.E":"a"},"bb":{"ab":[]},"eI":{"A":[]},"dA":{"aY":[],"A":[]},"p":{"B":["1"]},"aj":{"e":["1"],"e.E":"1"},"I":{"A":[]},"di":{"eF":["1"]},"bh":{"cn":["1"]},"ch":{"ce":["1"]},"dz":{"ce":["1"]},"dr":{"ce":["1"]},"ds":{"bh":["1"],"cn":["1"],"kx":["1"]},"b0":{"be":["1"],"bF":["1"],"j":["1"],"e":["1"]},"m":{"f":["1"],"j":["1"],"e":["1"]},"H":{"aG":["1","2"]},"be":{"bF":["1"],"j":["1"],"e":["1"]},"dx":{"be":["1"],"bF":["1"],"j":["1"],"e":["1"]},"eL":{"H":["i","@"],"aG":["i","@"],"H.V":"@","H.K":"i"},"eM":{"x":["i"],"j":["i"],"e":["i"],"x.E":"i","e.E":"i"},"cW":{"A":[]},"eb":{"A":[]},"bq":{"aa":["bq"]},"h":{"Q":[],"aa":["Q"]},"b8":{"aa":["b8"]},"a":{"Q":[],"aa":["Q"]},"f":{"j":["1"],"e":["1"]},"Q":{"aa":["Q"]},"em":{"bw":[]},"bF":{"j":["1"],"e":["1"]},"i":{"aa":["i"]},"dR":{"A":[]},"aY":{"A":[]},"ar":{"A":[]},"cd":{"A":[]},"e5":{"A":[]},"dg":{"A":[]},"eu":{"A":[]},"bf":{"A":[]},"dZ":{"A":[]},"ej":{"A":[]},"dd":{"A":[]},"eX":{"ax":[]},"dF":{"ew":[]},"ai":{"ew":[]},"eG":{"ew":[]},"cO":{"f":["a"],"j":["a"],"e":["a"]},"a_":{"f":["a"],"j":["a"],"e":["a"]},"p5":{"f":["a"],"j":["a"],"e":["a"]},"op":{"f":["a"],"j":["a"],"e":["a"]},"p3":{"f":["a"],"j":["a"],"e":["a"]},"fQ":{"f":["a"],"j":["a"],"e":["a"]},"p4":{"f":["a"],"j":["a"],"e":["a"]},"fF":{"f":["h"],"j":["h"],"e":["h"]},"fG":{"f":["h"],"j":["h"],"e":["h"]},"c1":{"f":["ab"],"j":["ab"],"e":["ab"]}}'))
A.pz(v.typeUniverse,JSON.parse('{"dh":1,"ep":1,"e1":1,"c0":1,"df":1,"cg":1,"dH":2,"cG":1,"ec":1,"ed":1,"c8":1,"kx":1,"aK":1,"eE":1,"dl":1,"ey":1,"eV":1,"dj":1,"dz":1,"eH":1,"ci":1,"cl":1,"co":1,"dx":1,"dY":2,"e_":2}'))
var u={f:"\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\u03f6\x00\u0404\u03f4 \u03f4\u03f6\u01f6\u01f6\u03f6\u03fc\u01f4\u03ff\u03ff\u0584\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u05d4\u01f4\x00\u01f4\x00\u0504\u05c4\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u0400\x00\u0400\u0200\u03f7\u0200\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u0200\u0200\u0200\u03f7\x00",b:"Error handler must accept one Object or one Object and a StackTrace as arguments, and return a value of the returned future's type",c:"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"}
var t=(function rtii(){var s=A.K
return{V:s("dU"),d:s("aa<@>"),l:s("aF<i,i>"),O:s("j<@>"),C:s("A"),Z:s("tb"),dE:s("B<f<k?>>"),eg:s("B<a_>"),eo:s("e4"),an:s("fQ"),w:s("n<fG>"),dB:s("n<f<f<f<a>>>>"),o:s("n<f<f<a>>>"),Q:s("n<f<k>>"),gr:s("n<f<bP>>"),b:s("n<f<h>>"),p:s("n<f<a>>"),f:s("n<k>"),fV:s("n<bz>"),J:s("n<+(a,f<i>)>"),G:s("n<+(a,i)>"),u:s("n<+(a,a)>"),f8:s("n<+(f<i>,i,i)>"),k:s("n<+(i,f<i>,f<a>)>"),d3:s("n<+(i,w,f<i>)>"),M:s("n<a3>"),I:s("n<aX>"),s:s("n<i>"),b8:s("n<aJ>"),a:s("n<bP>"),aY:s("n<eN>"),aZ:s("n<bk>"),f7:s("n<w>"),n:s("n<h>"),gn:s("n<@>"),t:s("n<a>"),c:s("n<k?>"),T:s("cS"),m:s("G"),g:s("aR"),aU:s("ac<@>"),r:s("f<h>"),j:s("f<@>"),bW:s("f<a>"),W:s("f<k?>"),d1:s("aG<i,@>"),L:s("aG<@,@>"),e9:s("c6"),d4:s("bc"),eB:s("ae"),bm:s("bx"),P:s("N"),K:s("k"),gT:s("tl"),bQ:s("+()"),e3:s("+(f<h>,h)"),Y:s("+(i,i)"),c1:s("+(a,T)"),e:s("+(a,a_)"),bF:s("+(i,f<i>,f<a>)"),F:s("em"),gE:s("aX"),bG:s("aw"),gm:s("ax"),N:s("i"),h9:s("bK<a>"),cO:s("bM<a>"),dm:s("y"),eX:s("aJ"),eK:s("aY"),D:s("a_"),ak:s("bg"),x:s("ew"),fg:s("af<f<a>>"),d8:s("p<f<k?>>"),h:s("p<w>"),_:s("p<@>"),fJ:s("p<a>"),U:s("p<~>"),el:s("aj<+(i,i)>"),dj:s("aj<i>"),gL:s("aj<a>"),g6:s("eZ"),y:s("w"),i:s("h"),z:s("@"),A:s("@(k)"),R:s("@(k,ax)"),S:s("a"),gS:s("fF?"),cD:s("c1?"),eH:s("B<N>?"),bX:s("G?"),X:s("k?"),v:s("T?"),B:s("i?"),fQ:s("w?"),fW:s("h?"),h6:s("a?"),cg:s("Q?"),q:s("Q"),H:s("~"),d5:s("~(k)"),E:s("~(k,ax)")}})();(function constants(){var s=hunkHelpers.makeConstList
B.bq=J.e6.prototype
B.c=J.n.prototype
B.a=J.cR.prototype
B.d=J.bu.prototype
B.b=J.b9.prototype
B.br=J.aR.prototype
B.bs=J.cU.prototype
B.h=A.cZ.prototype
B.cj=A.d_.prototype
B.ab=A.d1.prototype
B.F=A.d2.prototype
B.u=A.d3.prototype
B.v=A.bx.prototype
B.ah=J.ek.prototype
B.U=J.bg.prototype
B.V=new A.F(1000,2,200,0.135,0)
B.z=new A.aE(0,"chessini")
B.aF=new A.bt(A.n9(),A.K("bt<h>"))
B.a_=new A.bt(A.n9(),A.K("bt<a>"))
B.ec=new A.fd()
B.aG=new A.fc()
B.aH=new A.e1()
B.a0=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.aI=function() {
  var toStringFunction = Object.prototype.toString;
  function getTag(o) {
    var s = toStringFunction.call(o);
    return s.substring(8, s.length - 1);
  }
  function getUnknownTag(object, tag) {
    if (/^HTML[A-Z].*Element$/.test(tag)) {
      var name = toStringFunction.call(object);
      if (name == "[object Object]") return null;
      return "HTMLElement";
    }
  }
  function getUnknownTagGenericBrowser(object, tag) {
    if (object instanceof HTMLElement) return "HTMLElement";
    return getUnknownTag(object, tag);
  }
  function prototypeForTag(tag) {
    if (typeof window == "undefined") return null;
    if (typeof window[tag] == "undefined") return null;
    var constructor = window[tag];
    if (typeof constructor != "function") return null;
    return constructor.prototype;
  }
  function discriminator(tag) { return null; }
  var isBrowser = typeof HTMLElement == "function";
  return {
    getTag: getTag,
    getUnknownTag: isBrowser ? getUnknownTagGenericBrowser : getUnknownTag,
    prototypeForTag: prototypeForTag,
    discriminator: discriminator };
}
B.aN=function(getTagFallback) {
  return function(hooks) {
    if (typeof navigator != "object") return hooks;
    var userAgent = navigator.userAgent;
    if (typeof userAgent != "string") return hooks;
    if (userAgent.indexOf("DumpRenderTree") >= 0) return hooks;
    if (userAgent.indexOf("Chrome") >= 0) {
      function confirm(p) {
        return typeof window == "object" && window[p] && window[p].name == p;
      }
      if (confirm("Window") && confirm("HTMLElement")) return hooks;
    }
    hooks.getTag = getTagFallback;
  };
}
B.aJ=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.aM=function(hooks) {
  if (typeof navigator != "object") return hooks;
  var userAgent = navigator.userAgent;
  if (typeof userAgent != "string") return hooks;
  if (userAgent.indexOf("Firefox") == -1) return hooks;
  var getTag = hooks.getTag;
  var quickMap = {
    "BeforeUnloadEvent": "Event",
    "DataTransfer": "Clipboard",
    "GeoGeolocation": "Geolocation",
    "Location": "!Location",
    "WorkerMessageEvent": "MessageEvent",
    "XMLDocument": "!Document"};
  function getTagFirefox(o) {
    var tag = getTag(o);
    return quickMap[tag] || tag;
  }
  hooks.getTag = getTagFirefox;
}
B.aL=function(hooks) {
  if (typeof navigator != "object") return hooks;
  var userAgent = navigator.userAgent;
  if (typeof userAgent != "string") return hooks;
  if (userAgent.indexOf("Trident/") == -1) return hooks;
  var getTag = hooks.getTag;
  var quickMap = {
    "BeforeUnloadEvent": "Event",
    "DataTransfer": "Clipboard",
    "HTMLDDElement": "HTMLElement",
    "HTMLDTElement": "HTMLElement",
    "HTMLPhraseElement": "HTMLElement",
    "Position": "Geoposition"
  };
  function getTagIE(o) {
    var tag = getTag(o);
    var newTag = quickMap[tag];
    if (newTag) return newTag;
    if (tag == "Object") {
      if (window.DataView && (o instanceof window.DataView)) return "DataView";
    }
    return tag;
  }
  function prototypeForTagIE(tag) {
    var constructor = window[tag];
    if (constructor == null) return null;
    return constructor.prototype;
  }
  hooks.getTag = getTagIE;
  hooks.prototypeForTag = prototypeForTagIE;
}
B.aK=function(hooks) {
  var getTag = hooks.getTag;
  var prototypeForTag = hooks.prototypeForTag;
  function getTagFixed(o) {
    var tag = getTag(o);
    if (tag == "Document") {
      if (!!o.xmlVersion) return "!Document";
      return "!HTMLDocument";
    }
    return tag;
  }
  function prototypeForTagFixed(tag) {
    if (tag == "Document") return null;
    return prototypeForTag(tag);
  }
  hooks.getTag = getTagFixed;
  hooks.prototypeForTag = prototypeForTagFixed;
}
B.a1=function(hooks) { return hooks; }

B.o=new A.fU()
B.aO=new A.ej()
B.f=new A.hu()
B.L=new A.i3()
B.n=new A.eK()
B.j=new A.iu()
B.A=new A.eX()
B.B=new A.cF(0,"queen")
B.p=new A.cF(1,"king")
B.a2=new A.b8(0)
B.ed=new A.b8(1e7)
B.aP=new A.b8(6e7)
B.a3=new A.cL(1,"queen")
B.be=new A.aQ(0,"format")
B.aR=new A.aP(B.be)
B.bf=new A.aQ(1,"board")
B.M=new A.aP(B.bf)
B.bg=new A.aQ(2,"turn")
B.aS=new A.aP(B.bg)
B.bh=new A.aQ(3,"castling")
B.aT=new A.aP(B.bh)
B.bi=new A.aQ(4,"enPassant")
B.aU=new A.aP(B.bi)
B.bj=new A.aQ(5,"halfmoveClock")
B.aV=new A.aP(B.bj)
B.bk=new A.aQ(6,"fullmoveNumber")
B.aW=new A.aP(B.bk)
B.aX=new A.as("not a piece net",null,null)
B.aY=new A.as("not a Chessini network",null,null)
B.a4=new A.C(1000,960,1.05,1500,2)
B.bt=new A.fV(null)
B.bu=new A.fW(null)
B.bw=s([0,7,56,63],t.t)
B.bx=s([15,17],t.t)
B.N=s([17,15,-17,-15],t.t)
B.S=new A.d(1,0)
B.T=new A.d(-1,0)
B.G=new A.d(0,1)
B.R=new A.d(0,-1)
B.by=s([B.S,B.T,B.G,B.R],t.u)
B.bz=s([1,-1],t.t)
B.O=s([1,-1,16,-16],t.t)
B.bB=s([2,4,3],t.t)
B.bC=s([0.04,0.1,0.25,0.5,0.9,1.5,2.5,5],t.n)
B.bD=s([5,2,4,3],t.t)
B.bE=s([0,120,300,320,540,1000,0],t.t)
B.dO=new A.bS([0,0.3,!0,"rb"])
B.dP=new A.bS([7.7,8,!0,"lb"])
B.dR=new A.bS([-0.6,-0.03,!1,""])
B.dQ=new A.bS([8.03,8.6,!1,""])
B.bF=s([B.dO,B.dP,B.dR,B.dQ],A.K("n<+(h,h,w,i)>"))
B.bH=s([7,0,119,112],t.t)
B.P=s([0,100,320,330,500,950,0],t.t)
B.W=new A.aE(1,"storm")
B.X=new A.aE(2,"spark")
B.Y=new A.aE(3,"harmony")
B.Z=new A.aE(4,"fortress")
B.bI=s([B.z,B.W,B.X,B.Y,B.Z],A.K("n<aE>"))
B.cw=new A.d(0,2)
B.cx=new A.d(0,3)
B.cy=new A.d(0,4)
B.ai=new A.d(1,2)
B.cD=new A.d(1,3)
B.cE=new A.d(1,4)
B.cJ=new A.d(2,3)
B.cK=new A.d(2,4)
B.cN=new A.d(3,4)
B.bJ=s([B.G,B.cw,B.cx,B.cy,B.ai,B.cD,B.cE,B.cJ,B.cK,B.cN],t.u)
B.C=s([1,-1,16,-16,17,15,-17,-15],t.t)
B.J=new A.d(-1,1)
B.H=new A.d(1,1)
B.bK=s([B.J,B.H],t.u)
B.bL=s([B.B,B.p],A.K("n<cF>"))
B.aQ=new A.cL(0,"rook")
B.bN=s([B.aQ,B.a3],A.K("n<cL>"))
B.ao=new A.bN(0,"bot")
B.dW=new A.bN(1,"own")
B.dX=new A.bN(2,"lichess")
B.dY=new A.bN(3,"chesscom")
B.bO=s([B.ao,B.dW,B.dX,B.dY],A.K("n<bN>"))
B.K=new A.d(-1,-1)
B.I=new A.d(1,-1)
B.bR=s([B.K,B.I],t.u)
B.c6=s([0,0,0,0,0,0,0,0,80,80,75,70,70,75,80,80,50,50,45,40,40,45,50,50,25,22,18,15,15,18,22,25,12,10,6,4,4,6,10,12,4,4,2,0,0,2,4,4,2,2,2,0,0,2,2,2,0,0,0,0,0,0,0,0],t.t)
B.bS=s([-50,-40,-30,-30,-30,-30,-40,-50,-40,-20,0,0,0,0,-20,-40,-30,0,10,15,15,10,0,-30,-30,5,15,20,20,15,5,-30,-30,0,15,20,20,15,0,-30,-30,5,10,15,15,10,5,-30,-40,-20,0,5,5,0,-20,-40,-50,-40,-30,-30,-30,-30,-40,-50],t.t)
B.ca=s([-20,-10,-10,-10,-10,-10,-10,-20,-10,0,0,0,0,0,0,-10,-10,0,5,10,10,5,0,-10,-10,5,10,12,12,10,5,-10,-10,5,10,12,12,10,5,-10,-10,0,5,10,10,5,0,-10,-10,0,0,0,0,0,0,-10,-20,-10,-10,-10,-10,-10,-10,-20],t.t)
B.bQ=s([5,5,5,5,5,5,5,5,10,10,10,10,10,10,10,10,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],t.t)
B.bP=s([-20,-10,-10,-5,-5,-10,-10,-20,-10,0,5,5,5,5,0,-10,-10,5,10,10,10,10,5,-10,-5,5,10,15,15,10,5,-5,-5,5,10,15,15,10,5,-5,-10,5,10,10,10,10,5,-10,-10,0,5,5,5,5,0,-10,-20,-10,-10,-5,-5,-10,-10,-20],t.t)
B.bM=s([-50,-40,-30,-20,-20,-30,-40,-50,-30,-20,-10,0,0,-10,-20,-30,-30,-10,20,30,30,20,-10,-30,-30,-10,30,40,40,30,-10,-30,-30,-10,30,40,40,30,-10,-30,-30,-10,20,30,30,20,-10,-30,-30,-30,0,0,0,0,-30,-30,-50,-30,-30,-30,-30,-30,-30,-50],t.t)
B.bT=s([B.c6,B.bS,B.ca,B.bQ,B.bP,B.bM],t.p)
B.a5=s([0,10,18,30,50,80,120,0],t.t)
B.a6=s([B.S,B.T,B.G,B.R,B.H,B.I,B.J,B.K],t.u)
B.bU=s([0,0,1,1,2,4,0],t.t)
B.cI=new A.d(2,1)
B.cL=new A.d(2,-1)
B.cF=new A.d(1,-2)
B.du=new A.d(-1,-2)
B.dw=new A.d(-2,-1)
B.dv=new A.d(-2,1)
B.dt=new A.d(-1,2)
B.bW=s([B.ai,B.cI,B.cL,B.cF,B.du,B.dw,B.dv,B.dt],t.u)
B.k=new A.a3("p",0,"pawn")
B.w=new A.a3("n",1,"knight")
B.t=new A.a3("b",2,"bishop")
B.m=new A.a3("r",3,"rook")
B.l=new A.a3("k",4,"king")
B.x=new A.a3("q",5,"queen")
B.a7=s([B.k,B.w,B.t,B.m,B.l,B.x],t.M)
B.aC=new A.F(400,1,500,0.57,0)
B.ar=new A.F(500,1,420,0.47,0)
B.aB=new A.F(600,1,360,0.37,0)
B.ay=new A.F(700,2,330,0.3,0)
B.az=new A.F(800,2,280,0.23,0)
B.aA=new A.F(900,2,240,0.165,0)
B.aq=new A.F(1100,2,165,0.115,0)
B.at=new A.F(1200,2,135,0.083,0)
B.as=new A.F(1300,3,125,0.075,0)
B.au=new A.F(1400,3,100,0.06,0)
B.av=new A.F(1500,3,90,0.048,0)
B.aD=new A.F(1600,3,50,0.014,0)
B.aw=new A.F(1700,4,45,0.012,0)
B.ax=new A.F(1800,4,30,0.004,0)
B.aE=new A.F(1900,5,18,0,0)
B.ap=new A.F(2000,64,0,0,1500)
B.bZ=s([B.aC,B.ar,B.aB,B.ay,B.az,B.aA,B.V,B.aq,B.at,B.as,B.au,B.av,B.aD,B.aw,B.ax,B.aE,B.ap],A.K("n<F>"))
B.e=new A.bG(0,"white")
B.i=new A.bG(1,"black")
B.D=s([B.e,B.i],A.K("n<bG>"))
B.c1=s(["UTCDate","Date"],t.s)
B.c2=s([0,1,-1,16,-16,17,15,-17,-15],t.t)
B.c3=s([B.H,B.I,B.J,B.K],t.u)
B.E=s([700,900,1100,1300,1500,1700,1900,2100,2300],t.t)
B.bY=s([0,0,0,0,0,0,0,0,50,50,50,50,50,50,50,50,10,12,20,30,30,20,12,10,5,6,10,25,25,10,6,5,0,0,5,20,20,5,0,0,5,-2,-5,4,4,-5,-2,5,5,10,10,-20,-20,10,10,5,0,0,0,0,0,0,0,0],t.t)
B.bX=s([-50,-40,-30,-30,-30,-30,-40,-50,-40,-20,0,0,0,0,-20,-40,-30,0,10,15,15,10,0,-30,-30,5,15,20,20,15,5,-30,-30,0,15,20,20,15,0,-30,-30,5,10,15,15,10,5,-30,-40,-20,0,5,5,0,-20,-40,-50,-35,-30,-30,-30,-30,-35,-50],t.t)
B.bV=s([-20,-10,-10,-10,-10,-10,-10,-20,-10,0,0,0,0,0,0,-10,-10,0,5,10,10,5,0,-10,-10,5,5,10,10,5,5,-10,-10,0,10,10,10,10,0,-10,-10,10,10,10,10,10,10,-10,-10,5,0,0,0,0,5,-10,-20,-10,-12,-10,-10,-12,-10,-20],t.t)
B.bv=s([0,0,0,0,0,0,0,0,5,10,10,10,10,10,10,5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,-3,2,8,8,5,-3,-5],t.t)
B.bG=s([-20,-10,-10,-5,-5,-10,-10,-20,-10,0,0,0,0,0,0,-10,-10,0,5,5,5,5,0,-10,-5,0,5,5,5,5,0,-5,-5,0,5,5,5,5,0,-5,-10,2,5,5,5,5,0,-10,-10,0,2,0,0,0,0,-10,-20,-10,-10,-2,-5,-10,-10,-20],t.t)
B.c0=s([-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-20,-30,-30,-40,-40,-30,-30,-20,-10,-20,-20,-25,-25,-20,-20,-10,15,15,-5,-15,-15,-5,15,15,20,30,10,-10,0,-5,30,20],t.t)
B.c5=s([B.bY,B.bX,B.bV,B.bv,B.bG,B.c0],t.p)
B.a8=s([],t.s)
B.c8=s([],t.t)
B.c7=s([],t.c)
B.c9=s([],t.J)
B.cb=s([0,0,1,1,1,1,0,0,2,2,3,3,3,3,2,2,2,2,3,3,3,3,2,2,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4],t.t)
B.q=s([0,1,3,3,5,9,0],t.t)
B.b6=new A.C(400,400,1.9,0,0)
B.b4=new A.C(500,480,1.4,0,0)
B.b1=new A.C(600,560,1.2,0,0)
B.bb=new A.C(700,650,1.08,0,0)
B.b0=new A.C(800,760,1.1,2500,1)
B.b2=new A.C(900,850,1.05,2200,2)
B.aZ=new A.C(1100,1080,1,1200,2)
B.b_=new A.C(1200,1200,1,850,2)
B.b7=new A.C(1300,1300,1,300,2)
B.bc=new A.C(1400,1400,1,220,3)
B.ba=new A.C(1500,1500,1,210,3)
B.b8=new A.C(1600,1600,1,110,4)
B.bd=new A.C(1700,1700,1,50,4)
B.b9=new A.C(1800,1850,1,34,4)
B.b3=new A.C(1900,2000,0.9,18,5)
B.b5=new A.C(2000,2150,0.8,6,7)
B.r=s([B.b6,B.b4,B.b1,B.bb,B.b0,B.b2,B.a4,B.aZ,B.b_,B.b7,B.bc,B.ba,B.b8,B.bd,B.b9,B.b3,B.b5],A.K("n<C>"))
B.a9=s([0,5,10,15,25,40,60,0],t.t)
B.cc=s([-15,-17],t.t)
B.ce=s([0.1,0.25,0.5,0.9,1.5,2.5,5,6],t.n)
B.Q=s([33,31,18,14,-33,-31,-18,-14],t.t)
B.dc=new A.d(6,"e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bg5 e6 f4")
B.dn=new A.d(4,"e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nc3")
B.dx=new A.d(4,"e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 d6 Bg5")
B.cO=new A.d(3,"e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3")
B.df=new A.d(4,"e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O")
B.al=new A.d(3,"e4 e5 Nf3 Nf6 d4")
B.dF=new A.d(4,"e4 c6 d4 d5 e5 Bf5 h4")
B.cG=new A.d(3,"e4 c6 d4 d5 Nc3 dxe4 Nxe4")
B.cV=new A.d(4,"e4 e6 d4 d5 Nc3 Bb4 e5 c5 a3")
B.aj=new A.d(3,"e4 e6 d4 d5 Nc3 Nf6 Bg5")
B.dm=new A.d(3,"e4 d6 d4 Nf6 Nc3 g6 f4")
B.dN=new A.d(3,"e4 d5 exd5 Qxd5 Nc3")
B.dy=new A.d(-6,"d4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 e4 g6")
B.cR=new A.d(-4,"d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5")
B.cB=new A.d(-2,"d4 Nf6 Nf3 g6")
B.dM=new A.d(-6,"e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6")
B.cU=new A.d(-3,"e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 d6")
B.d6=new A.d(-3,"e4 c5 Nc3 Nc6")
B.d3=new A.d(-3,"c4 Nf6 Nc3 g6")
B.da=new A.d(-3,"Nf3 Nf6 c4 g6")
B.bA=s([B.dc,B.dn,B.dx,B.cO,B.df,B.al,B.dF,B.cG,B.cV,B.aj,B.dm,B.dN,B.dy,B.cR,B.cB,B.dM,B.cU,B.d6,B.d3,B.da],t.G)
B.dL=new A.d(6,"e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4")
B.cT=new A.d(4,"e4 e5 Nf3 Nc6 Bc4 Nf6 d4 exd4 O-O")
B.dk=new A.d(5,"e4 e5 f4 exf4 Nf3 g5 h4")
B.cX=new A.d(4,"e4 e5 f4 exf4 Nf3 d5 exd5")
B.cv=new A.d(4,"e4 e5 Nf3 d6 d4")
B.d_=new A.d(4,"e4 c5 d4 cxd4 Nf3 Nc6 Nxd4")
B.dl=new A.d(3,"e4 e6 d4 d5 exd5 exd5 Nf3")
B.dC=new A.d(3,"e4 c6 d4 d5 exd5 cxd5 Bd3")
B.d1=new A.d(3,"e4 d5 exd5 Qxd5 Nc3 Qa5 d4")
B.d8=new A.d(-5,"e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5")
B.cW=new A.d(-5,"e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Bc5")
B.db=new A.d(-3,"e4 e5 Nf3 d6 d4 f5")
B.dH=new A.d(-4,"e4 e5 f4 exf4 Nf3 g5")
B.d9=new A.d(-4,"e4 e5 f4 d5 exd5 e4")
B.d0=new A.d(-4,"d4 f5 c4 Nf6 Nc3 e6")
B.dg=new A.d(-3,"d4 f5 Nf3 Nf6")
B.d4=new A.d(-3,"c4 e5 Nc3 Nf6")
B.c_=s([B.dL,B.cT,B.dk,B.cX,B.cv,B.al,B.d_,B.aj,B.dl,B.dC,B.d1,B.d8,B.cW,B.db,B.dH,B.d9,B.d0,B.dg,B.d4],t.G)
B.dA=new A.d(6,"d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 Nbd7 Rc1")
B.dJ=new A.d(4,"d4 d5 c4 c6 Nf3 Nf6 e3 e6 Bd3")
B.cA=new A.d(3,"d4 d5 c4 dxc4 Nf3 Nf6 e3 e6 Bxc4")
B.dB=new A.d(4,"d4 Nf6 c4 e6 Nc3 Bb4 Qc2")
B.dG=new A.d(3,"d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3")
B.ds=new A.d(5,"e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1")
B.cY=new A.d(3,"e4 c5 Nf3 Nc6 d4 cxd4 Nxd4")
B.di=new A.d(3,"e4 e6 d4 d5 Nc3 Nf6 exd5 exd5 Bg5")
B.dE=new A.d(3,"e4 c6 d4 d5 exd5 cxd5 Bd3 Nc6 c3")
B.cM=new A.d(-6,"d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 Nbd7 Rc1 c6 Bd3 dxc4 Bxc4 Nd5")
B.de=new A.d(-3,"d4 d5 Nf3 Nf6 c4 e6")
B.dI=new A.d(-3,"d4 Nf6 c4 e6 Nf3 b6")
B.d7=new A.d(-5,"e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6")
B.cz=new A.d(-3,"e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Be7")
B.cC=new A.d(-3,"e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5")
B.ak=new A.d(-3,"c4 Nf6 Nc3 e6")
B.dD=new A.d(-3,"Nf3 Nf6 c4 e6")
B.cd=s([B.dA,B.dJ,B.cA,B.dB,B.dG,B.ds,B.cY,B.di,B.dE,B.cM,B.de,B.dI,B.d7,B.cz,B.cC,B.ak,B.dD],t.G)
B.cZ=new A.d(6,"d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 d5")
B.dh=new A.d(5,"d4 Nf6 c4 e6 Nf3 b6 a3")
B.cQ=new A.d(4,"d4 d5 c4 e6 Nc3 Be7 cxd5 exd5 Bf4")
B.cP=new A.d(3,"d4 d5 c4 c6 Nf3 Nf6 e3")
B.d5=new A.d(3,"d4 d5 Nf3 Nf6 Bg5")
B.cH=new A.d(4,"c4 e5 Nc3 Nf6 g3")
B.dq=new A.d(4,"Nf3 Nf6 g3 d5 Bg2")
B.dp=new A.d(3,"Nf3 d5 g3 Nf6 Bg2")
B.dK=new A.d(-6,"e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nd7")
B.dr=new A.d(-3,"e4 c6 d4 d5 e5 Bf5")
B.dj=new A.d(-3,"e4 c6 d4 d5 exd5 cxd5")
B.dd=new A.d(-5,"e4 e6 d4 d5 Nc3 Bb4 e5 b6")
B.dz=new A.d(-3,"e4 e6 d4 d5 e5 c5 c3 Nc6")
B.cS=new A.d(-5,"d4 d5 c4 e6 Nc3 Be7 Nf3 Nf6 Bg5 O-O e3 h6 Bh4 b6")
B.cu=new A.d(-3,"d4 Nf6 c4 e6 Nf3 b6 g3 Ba6")
B.d2=new A.d(-3,"Nf3 d5 g3 Nf6")
B.c4=s([B.cZ,B.dh,B.cQ,B.cP,B.d5,B.cH,B.dq,B.dp,B.dK,B.dr,B.dj,B.dd,B.dz,B.cS,B.cu,B.ak,B.d2],t.G)
B.cf=new A.cN([B.W,B.bA,B.X,B.c_,B.Y,B.cd,B.Z,B.c4],A.K("cN<aE,f<+(a,i)>>"))
B.cm={"\u2654":0,"\u265a":1,"\u2655":2,"\u265b":3,"\u2656":4,"\u265c":5,"\u2657":6,"\u265d":7,"\u2658":8,"\u265e":9,"\u2659":10,"\u265f":11,H:12,W:13,G:14,S:15,D:16,T:17,L:18,"\u0424":19,"\u041b":20,"\u0421":21,"\u041a":22}
B.cg=new A.aF(B.cm,["K","K","Q","Q","R","R","B","B","N","N","","","Q","R","B","N","Q","R","B","Q","R","B","N"],t.l)
B.ac={}
B.ci=new A.aF(B.ac,[],A.K("aF<i,h>"))
B.ch=new A.aF(B.ac,[],A.K("aF<a,a>"))
B.ck={"1-0":0,"1:0":1,"1\u20130":2,"1\u22120":3,"0-1":4,"0:1":5,"0\u20131":6,"0\u22121":7,"1/2-1/2":8,"1/2\u20131/2":9,"\xbd-\xbd":10,"\xbd\u2013\xbd":11,"1/2":12,"\xbd":13,"*":14}
B.aa=new A.aF(B.ck,["1-0","1-0","1-0","1-0","0-1","0-1","0-1","0-1","1/2-1/2","1/2-1/2","1/2-1/2","1/2-1/2","1/2-1/2","1/2-1/2","*"],t.l)
B.cn=new A.d7(null)
B.ad=new A.aV(0,"noMoves")
B.ae=new A.aV(1,"badMove")
B.af=new A.aV(2,"variant")
B.ag=new A.aV(3,"badStart")
B.co=new A.aV(4,"tooLong")
B.bl=new A.bs(0,"empty")
B.cp=new A.bB(B.bl)
B.bm=new A.bs(1,"oppositeCheck")
B.cq=new A.bB(B.bm)
B.bn=new A.bs(2,"impossibleCheck")
B.cr=new A.bB(B.bn)
B.bo=new A.bs(3,"pawnsOnBackrank")
B.cs=new A.bB(B.bo)
B.bp=new A.bs(4,"kings")
B.ct=new A.bB(B.bp)
B.dS=new A.aI(14,6000,1073741824)
B.dT=new A.aI(7,0,700)
B.cl={"":0,standard:1,chess:2,normal:3,classical:4,"from position":5,fromposition:6,rapid:7,blitz:8,bullet:9}
B.dU=new A.cH(B.cl,10,A.K("cH<i>"))
B.am=new A.dc(0,"missed")
B.dV=new A.dc(1,"allowed")
B.an=new A.dc(2,"quiet")
B.y=new A.aw(0,0)
B.dZ=A.ap("t4")
B.e_=A.ap("t5")
B.e0=A.ap("fF")
B.e1=A.ap("c1")
B.e2=A.ap("fG")
B.e3=A.ap("op")
B.e4=A.ap("fQ")
B.e5=A.ap("cO")
B.e6=A.ap("k")
B.e7=A.ap("p3")
B.e8=A.ap("p4")
B.e9=A.ap("p5")
B.ea=A.ap("a_")
B.eb=new A.hN(!1)})();(function staticFields(){$.il=null
$.bT=A.b([],t.f)
$.lT=null
$.hh=0
$.kz=A.qu()
$.lt=null
$.ls=null
$.n5=null
$.n0=null
$.ne=null
$.j7=null
$.jA=null
$.l0=null
$.it=A.b([],A.K("n<f<k>?>"))
$.cr=null
$.dL=null
$.dM=null
$.kQ=!1
$.t=B.j
$.ei=null
$.mB=null})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal,r=hunkHelpers.lazy
s($,"t9","no",()=>A.jr("_$dart_dartClosure"))
s($,"t8","l4",()=>A.jr("_$dart_dartClosure_dartJSInterop"))
s($,"tY","nN",()=>B.j.dq(new A.jM()))
s($,"tR","nK",()=>A.b([new J.e7()],A.K("n<da>")))
s($,"tq","nu",()=>A.aZ(A.hK({
toString:function(){return"$receiver$"}})))
s($,"tr","nv",()=>A.aZ(A.hK({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"ts","nw",()=>A.aZ(A.hK(null)))
s($,"tt","nx",()=>A.aZ(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(q){return q.message}}()))
s($,"tw","nA",()=>A.aZ(A.hK(void 0)))
s($,"tx","nB",()=>A.aZ(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(q){return q.message}}()))
s($,"tv","nz",()=>A.aZ(A.m7(null)))
s($,"tu","ny",()=>A.aZ(function(){try{null.$method$}catch(q){return q.message}}()))
s($,"tz","nD",()=>A.aZ(A.m7(void 0)))
s($,"ty","nC",()=>A.aZ(function(){try{(void 0).$method$}catch(q){return q.message}}()))
s($,"te","ke",()=>A.oB(4))
s($,"tE","l9",()=>A.pb())
s($,"td","dO",()=>$.nN())
s($,"tc","np",()=>A.ph(!1,B.j,t.y))
s($,"tI","nH",()=>A.oC(4096))
s($,"tG","nF",()=>new A.iE().$0())
s($,"tH","nG",()=>new A.iD().$0())
s($,"tF","nE",()=>new Int8Array(A.iO(A.b([-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-1,-2,-2,-2,-2,-2,62,-2,62,-2,63,52,53,54,55,56,57,58,59,60,61,-2,-2,-2,-1,-2,-2,-2,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,-2,-2,-2,-2,63,-2,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,-2,-2,-2,-2,-2],t.t))))
s($,"tL","cy",()=>A.l3(B.e6))
s($,"to","l6",()=>{A.oP()
return $.hh})
s($,"tW","lg",()=>A.j_(B.a6))
s($,"tX","lh",()=>A.j_(B.bW))
s($,"u_","li",()=>A.mQ(B.by))
s($,"tV","lf",()=>A.mQ(B.c3))
s($,"tZ","kg",()=>A.b([A.j_(B.bK),A.j_(B.bR)],t.o))
s($,"t3","nl",()=>A.lp("rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR"))
s($,"t2","aq",()=>{var q,p,o,n=A.b([],A.K("n<T?>"))
for(q=0;q<32;++q){p=q&7
if(p===0||p>6)n.push(null)
else{o=(q&8)===0?B.e:B.i
n.push(A.oH(o,(q&16)!==0,B.a7[p-1]))}}return n})
s($,"t6","nm",()=>A.o8(4,A.bH(B.bw),4))
s($,"tn","nt",()=>A.oY($.nl(),$.nm().a,null,1,0,B.e))
s($,"ti","nr",()=>A.D("^([NBRQK])?([a-h])?([1-8])?[-x]?([a-h][1-8])(?:=?([nbrqkNBRQK]))?[+#]?$",!0))
s($,"th","nq",()=>A.D("^O-O(-O)?[+#]?$",!0))
s($,"t7","nn",()=>A.lw($.nt()))
s($,"tC","l8",()=>A.hO(2048,1))
s($,"tA","l7",()=>A.hO(16,2))
s($,"tB","f9",()=>A.hO(8,3))
s($,"tD","dP",()=>A.hO(1,4)[0])
r($,"tT","nM",()=>{var q=A.oQ("")
return q==null?6:q})
s($,"tQ","nJ",()=>{var q,p,o,n,m,l,k=A.S(A.K("aE"),A.K("f<+(a,f<i>)>"))
for(q=B.cf.gav().gq(0),p=t.J;q.j();){o=q.gn()
n=o.a
m=A.b([],p)
for(o=J.a2(o.b);o.j();){l=o.gn()
m.push(new A.d(l.a,A.qW(l.b)))}k.t(0,n,m)}return k})
s($,"tm","ns",()=>A.oz(64,new A.hr(),A.K("cO")))
s($,"tM","lb",()=>A.D('\\[\\s*([A-Za-z0-9_]+)\\s+["\u201c\u201d\u201e]((?:[^"\u201c\u201d\\\\]|\\\\.)*)["\u201c\u201d]\\s*\\]',!0))
s($,"tK","nI",()=>A.D("1\\s*(\\.|\u2026|\\)|\\s+(?=[a-hNS\u041a\u0421]))",!0))
s($,"tP","le",()=>A.D("^\\d+\\s*(\\.+|\u2026|\\))\\s*(\u2026|\\.+)?",!0))
s($,"tS","nL",()=>A.D("^(O-O(-O)?|[KQRBN]?[a-h]?[1-8]?x?[a-h][1-8](=[QRBN])?)$",!0))
s($,"tO","ld",()=>A.D("^[KQRBN]?([a-h][1-8])[-x]?([a-h][1-8])(?:=([QRBN]))?$",!0))
s($,"ta","f7",()=>{var q,p,o,n,m,l,k,j=A.b([],t.p)
for(q=t.t,p=0;p<64;++p){o=A.b([],q)
for(n=-1;n<=1;++n)for(m=n===0,l=p+n,k=-1;k<=1;++k)if((!m||k!==0)&&A.lz(p)+n>=0&&A.lz(p)+n<8&&A.lA(p)+k>=0&&A.lA(p)+k<8)o.push(l+8*k)
j.push(o)}return j})
s($,"tg","kf",()=>{var q,p,o,n,m,l,k,j=A.b([],t.p)
for(q=t.t,p=0;p<64;++p){o=A.b([],q)
for(n=-1;n<=1;++n)for(m=n===0,l=p+n,k=-1;k<=1;++k)if((!m||k!==0)&&A.lN(p)+n>=0&&A.lN(p)+n<8&&A.lP(p)+k>=0&&A.lP(p)+k<8)o.push(l+8*k)
j.push(o)}return j})
s($,"tj","f8",()=>{var q,p,o,n,m,l,k,j=A.b([],t.p)
for(q=t.t,p=0;p<64;++p){o=A.b([],q)
for(n=-1;n<=1;++n)for(m=n===0,l=p+n,k=-1;k<=1;++k)if((!m||k!==0)&&A.hj(p)+n>=0&&A.hj(p)+n<8&&A.hm(p)+k>=0&&A.hm(p)+k<8)o.push(l+8*k)
j.push(o)}return j})
s($,"tk","l5",()=>{var q,p,o,n,m,l,k,j,i,h,g,f,e=A.b([],t.o)
for(q=t.t,p=t.p,o=0;o<64;++o){n=A.b([],p)
for(m=0;m<8;++m){l=B.a6[m]
k=l.a
j=l.b
l=A.b([],q)
for(i=8*j,h=1;h<8;++h){g=k*h
f=!1
if(A.hj(o)+g>=0)if(A.hj(o)+g<8){f=j*h
f=A.hm(o)+f>=0&&A.hm(o)+f<8}if(f)l.push(o+g+i*h)
else l.push(-1)}n.push(B.c.fi(l,new A.hn()).b2(0))}e.push(n)}return e})
s($,"u0","nO",()=>A.aU(["bot",new A.k2(),"draw",new A.k3(),"human",new A.k4(),"like",new A.k6(),"twin",new A.k7(),"games",new A.k8(),"mates",new A.k9(),"pawn",new A.ka(),"queenPawn",new A.kb(),"read",new A.kc(),"puzzles",new A.kd(),"study",new A.k5()],t.N,A.K("f<k?>/(f<k?>,B<a_>(i),~(f<k?>))")))
s($,"tN","lc",()=>A.b([A.d0(32),A.d0(32),A.d0(32)],t.w))
s($,"tJ","la",()=>A.b([A.d0(32),A.d0(32),A.d0(32)],t.w))})();(function nativeSupport(){!function(){var s=function(a){var m={}
m[a]=1
return Object.keys(hunkHelpers.convertToFastObject(m))[0]}
v.getIsolateTag=function(a){return s("___dart_"+a+v.isolateTag)}
var r="___dart_isolate_tags_"
var q=Object[r]||(Object[r]=Object.create(null))
var p="_ZxYxX"
for(var o=0;;o++){var n=s(p+"_"+o+"_")
if(!(n in q)){q[n]=1
v.isolateTag=n
break}}v.dispatchPropertyName=v.getIsolateTag("dispatch_record")}()
hunkHelpers.setOrUpdateInterceptorsByTag({SharedArrayBuffer:A.c7,ArrayBuffer:A.c6,ArrayBufferView:A.d4,DataView:A.ef,Float32Array:A.cZ,Float64Array:A.d_,Int16Array:A.d1,Int32Array:A.d2,Int8Array:A.d3,Uint16Array:A.eg,Uint32Array:A.eh,Uint8ClampedArray:A.d5,CanvasPixelArray:A.d5,Uint8Array:A.bx})
hunkHelpers.setOrUpdateLeafTags({SharedArrayBuffer:true,ArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.c8.$nativeSuperclassTag="ArrayBufferView"
A.dt.$nativeSuperclassTag="ArrayBufferView"
A.du.$nativeSuperclassTag="ArrayBufferView"
A.bc.$nativeSuperclassTag="ArrayBufferView"
A.dv.$nativeSuperclassTag="ArrayBufferView"
A.dw.$nativeSuperclassTag="ArrayBufferView"
A.ae.$nativeSuperclassTag="ArrayBufferView"})()
Function.prototype.$0=function(){return this()}
Function.prototype.$1=function(a){return this(a)}
Function.prototype.$2=function(a,b){return this(a,b)}
Function.prototype.$1$1=function(a){return this(a)}
Function.prototype.$3=function(a,b,c){return this(a,b,c)}
Function.prototype.$4=function(a,b,c,d){return this(a,b,c,d)}
Function.prototype.$1$0=function(){return this()}
Function.prototype.$5=function(a,b,c,d,e){return this(a,b,c,d,e)}
convertAllToFastObject(w)
convertToFastObject($);(function(a){if(typeof document==="undefined"){a(null)
return}if(typeof document.currentScript!="undefined"){a(document.currentScript)
return}var s=document.scripts
function onLoad(b){for(var q=0;q<s.length;++q){s[q].removeEventListener("load",onLoad,false)}a(b.target)}for(var r=0;r<s.length;++r){s[r].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var s=A.ry
if(typeof dartMainRunner==="function"){dartMainRunner(s,[])}else{s([])}})})()