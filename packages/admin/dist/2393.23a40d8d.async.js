(self.webpackChunk_vanblog_admin=self.webpackChunk_vanblog_admin||[]).push([[2393],{25807:function(bt){(function($,F){bt.exports=F()})(this,function(){"use strict";return function($,F){var lt=F.prototype,A=lt.format;lt.format=function(O){var L=this,z=this.$locale();if(!this.isValid())return A.bind(this)(O);var v=this.$utils(),f=(O||"YYYY-MM-DDTHH:mm:ssZ").replace(/\[([^\]]+)]|Q|wo|ww|w|WW|W|zzz|z|gggg|GGGG|Do|X|x|k{1,2}|S/g,function(V){switch(V){case"Q":return Math.ceil((L.$M+1)/3);case"Do":return z.ordinal(L.$D);case"gggg":return L.weekYear();case"GGGG":return L.isoWeekYear();case"wo":return z.ordinal(L.week(),"W");case"w":case"ww":return v.s(L.week(),V==="w"?1:2,"0");case"W":case"WW":return v.s(L.isoWeek(),V==="W"?1:2,"0");case"k":case"kk":return v.s(String(L.$H===0?24:L.$H),V==="k"?1:2,"0");case"X":return Math.floor(L.$d.getTime()/1e3);case"x":return L.$d.getTime();case"z":return"["+L.offsetName()+"]";case"zzz":return"["+L.offsetName("long")+"]";default:return V}});return A.bind(this)(f)}}})},77711:function(bt){(function($,F){bt.exports=F()})(this,function(){"use strict";var $={LTS:"h:mm:ss A",LT:"h:mm A",L:"MM/DD/YYYY",LL:"MMMM D, YYYY",LLL:"MMMM D, YYYY h:mm A",LLLL:"dddd, MMMM D, YYYY h:mm A"},F=/(\[[^[]*\])|([-_:/.,()\s]+)|(A|a|Q|YYYY|YY?|ww?|MM?M?M?|Do|DD?|hh?|HH?|mm?|ss?|S{1,3}|z|ZZ?)/g,lt=/\d/,A=/\d\d/,O=/\d\d?/,L=/\d*[^-_:/,()\s\d]+/,z={},v=function(k){return(k=+k)+(k>68?1900:2e3)},f=function(k){return function(x){this[k]=+x}},V=[/[+-]\d\d:?(\d\d)?|Z/,function(k){(this.zone||(this.zone={})).offset=function(x){if(!x||x==="Z")return 0;var E=x.match(/([+-]|\d\d)/g),I=60*E[1]+(+E[2]||0);return I===0?0:E[0]==="+"?-I:I}(k)}],R=function(k){var x=z[k];return x&&(x.indexOf?x:x.s.concat(x.f))},kt=function(k,x){var E,I=z.meridiem;if(I){for(var K=1;K<=24;K+=1)if(k.indexOf(I(K,0,x))>-1){E=K>12;break}}else E=k===(x?"pm":"PM");return E},N={A:[L,function(k){this.afternoon=kt(k,!1)}],a:[L,function(k){this.afternoon=kt(k,!0)}],Q:[lt,function(k){this.month=3*(k-1)+1}],S:[lt,function(k){this.milliseconds=100*+k}],SS:[A,function(k){this.milliseconds=10*+k}],SSS:[/\d{3}/,function(k){this.milliseconds=+k}],s:[O,f("seconds")],ss:[O,f("seconds")],m:[O,f("minutes")],mm:[O,f("minutes")],H:[O,f("hours")],h:[O,f("hours")],HH:[O,f("hours")],hh:[O,f("hours")],D:[O,f("day")],DD:[A,f("day")],Do:[L,function(k){var x=z.ordinal,E=k.match(/\d+/);if(this.day=E[0],x)for(var I=1;I<=31;I+=1)x(I).replace(/\[|\]/g,"")===k&&(this.day=I)}],w:[O,f("week")],ww:[A,f("week")],M:[O,f("month")],MM:[A,f("month")],MMM:[L,function(k){var x=R("months"),E=(R("monthsShort")||x.map(function(I){return I.slice(0,3)})).indexOf(k)+1;if(E<1)throw new Error;this.month=E%12||E}],MMMM:[L,function(k){var x=R("months").indexOf(k)+1;if(x<1)throw new Error;this.month=x%12||x}],Y:[/[+-]?\d+/,f("year")],YY:[A,function(k){this.year=v(k)}],YYYY:[/\d{4}/,f("year")],Z:V,ZZ:V};function pt(k){var x,E;x=k,E=z&&z.formats;for(var I=(k=x.replace(/(\[[^\]]+])|(LTS?|l{1,4}|L{1,4})/g,function(rt,Z,j){var B=j&&j.toUpperCase();return Z||E[j]||$[j]||E[B].replace(/(\[[^\]]+])|(MMMM|MM|DD|dddd)/g,function(et,ot,ut){return ot||ut.slice(1)})})).match(F),K=I.length,Q=0;Q<K;Q+=1){var ct=I[Q],U=N[ct],q=U&&U[0],tt=U&&U[1];I[Q]=tt?{regex:q,parser:tt}:ct.replace(/^\[|\]$/g,"")}return function(rt){for(var Z={},j=0,B=0;j<K;j+=1){var et=I[j];if(typeof et=="string")B+=et.length;else{var ot=et.regex,ut=et.parser,xt=rt.slice(B),yt=ot.exec(xt)[0];ut.call(Z,yt),rt=rt.replace(yt,"")}}return function(dt){var _t=dt.afternoon;if(_t!==void 0){var X=dt.hours;_t?X<12&&(dt.hours+=12):X===12&&(dt.hours=0),delete dt.afternoon}}(Z),Z}}return function(k,x,E){E.p.customParseFormat=!0,k&&k.parseTwoDigitYear&&(v=k.parseTwoDigitYear);var I=x.prototype,K=I.parse;I.parse=function(Q){var ct=Q.date,U=Q.utc,q=Q.args;this.$u=U;var tt=q[1];if(typeof tt=="string"){var rt=q[2]===!0,Z=q[3]===!0,j=rt||Z,B=q[2];Z&&(B=q[2]),z=this.$locale(),!rt&&B&&(z=E.Ls[B]),this.$d=function(xt,yt,dt,_t){try{if(["x","X"].indexOf(yt)>-1)return new Date((yt==="X"?1e3:1)*xt);var X=pt(yt)(xt),Lt=X.year,wt=X.month,ee=X.day,ne=X.hours,se=X.minutes,ie=X.seconds,re=X.milliseconds,Rt=X.zone,Nt=X.week,It=new Date,Yt=ee||(Lt||wt?1:It.getDate()),Ft=Lt||It.getFullYear(),Dt=0;Lt&&!wt||(Dt=wt>0?wt-1:It.getMonth());var Et,Ot=ne||0,Wt=se||0,Ct=ie||0,Pt=re||0;return Rt?new Date(Date.UTC(Ft,Dt,Yt,Ot,Wt,Ct,Pt+60*Rt.offset*1e3)):dt?new Date(Date.UTC(Ft,Dt,Yt,Ot,Wt,Ct,Pt)):(Et=new Date(Ft,Dt,Yt,Ot,Wt,Ct,Pt),Nt&&(Et=_t(Et).week(Nt).toDate()),Et)}catch(ue){return new Date("")}}(ct,tt,U,E),this.init(),B&&B!==!0&&(this.$L=this.locale(B).$L),j&&ct!=this.format(tt)&&(this.$d=new Date("")),z={}}else if(tt instanceof Array)for(var et=tt.length,ot=1;ot<=et;ot+=1){q[1]=tt[ot-1];var ut=E.apply(this,q);if(ut.isValid()){this.$d=ut.$d,this.$L=ut.$L,this.init();break}ot===et&&(this.$d=new Date(""))}else K.call(this,Q)}}})},24917:function(bt){(function($,F){bt.exports=F()})(this,function(){"use strict";var $="day";return function(F,lt,A){var O=function(v){return v.add(4-v.isoWeekday(),$)},L=lt.prototype;L.isoWeekYear=function(){return O(this).year()},L.isoWeek=function(v){if(!this.$utils().u(v))return this.add(7*(v-this.isoWeek()),$);var f,V,R,kt,N=O(this),pt=(f=this.isoWeekYear(),V=this.$u,R=(V?A.utc:A)().year(f).startOf("year"),kt=4-R.isoWeekday(),R.isoWeekday()>4&&(kt+=7),R.add(kt,$));return N.diff(pt,"week")+1},L.isoWeekday=function(v){return this.$utils().u(v)?this.day()||7:this.day(this.day()%7?v:v-7)};var z=L.startOf;L.startOf=function(v,f){var V=this.$utils(),R=!!V.u(f)||f;return V.p(v)==="isoweek"?R?this.date(this.date()-(this.isoWeekday()-1)).startOf("day"):this.date(this.date()-1-(this.isoWeekday()-1)+7).endOf("day"):z.bind(this)(v,f)}}})},22393:function(bt,$,F){"use strict";F.r($),F.d($,{diagram:function(){return Ye}});var lt=F(66327),A=F(82393),O=F(24917),L=F(77711),z=F(25807),v=F(63606),f=F(75151),V=F(35356),R=function(){var t=function(T,s,u,d){for(u=u||{},d=T.length;d--;u[T[d]]=s);return u},n=[6,8,10,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,30,32,33,35,37],i=[1,25],a=[1,26],r=[1,27],m=[1,28],h=[1,29],J=[1,30],G=[1,31],zt=[1,9],at=[1,10],nt=[1,11],Tt=[1,12],gt=[1,13],st=[1,14],C=[1,15],jt=[1,16],Xt=[1,18],Gt=[1,19],Ht=[1,20],Kt=[1,21],Qt=[1,22],qt=[1,24],Jt=[1,32],y={trace:function(){},yy:{},symbols_:{error:2,start:3,gantt:4,document:5,EOF:6,line:7,SPACE:8,statement:9,NL:10,weekday:11,weekday_monday:12,weekday_tuesday:13,weekday_wednesday:14,weekday_thursday:15,weekday_friday:16,weekday_saturday:17,weekday_sunday:18,dateFormat:19,inclusiveEndDates:20,topAxis:21,axisFormat:22,tickInterval:23,excludes:24,includes:25,todayMarker:26,title:27,acc_title:28,acc_title_value:29,acc_descr:30,acc_descr_value:31,acc_descr_multiline_value:32,section:33,clickStatement:34,taskTxt:35,taskData:36,click:37,callbackname:38,callbackargs:39,href:40,clickStatementDebug:41,$accept:0,$end:1},terminals_:{2:"error",4:"gantt",6:"EOF",8:"SPACE",10:"NL",12:"weekday_monday",13:"weekday_tuesday",14:"weekday_wednesday",15:"weekday_thursday",16:"weekday_friday",17:"weekday_saturday",18:"weekday_sunday",19:"dateFormat",20:"inclusiveEndDates",21:"topAxis",22:"axisFormat",23:"tickInterval",24:"excludes",25:"includes",26:"todayMarker",27:"title",28:"acc_title",29:"acc_title_value",30:"acc_descr",31:"acc_descr_value",32:"acc_descr_multiline_value",33:"section",35:"taskTxt",36:"taskData",37:"click",38:"callbackname",39:"callbackargs",40:"href"},productions_:[0,[3,3],[5,0],[5,2],[7,2],[7,1],[7,1],[7,1],[11,1],[11,1],[11,1],[11,1],[11,1],[11,1],[11,1],[9,1],[9,1],[9,1],[9,1],[9,1],[9,1],[9,1],[9,1],[9,1],[9,1],[9,2],[9,2],[9,1],[9,1],[9,1],[9,2],[34,2],[34,3],[34,3],[34,4],[34,3],[34,4],[34,2],[41,2],[41,3],[41,3],[41,4],[41,3],[41,4],[41,2]],performAction:function(s,u,d,c,g,e,P){var l=e.length-1;switch(g){case 1:return e[l-1];case 2:this.$=[];break;case 3:e[l-1].push(e[l]),this.$=e[l-1];break;case 4:case 5:this.$=e[l];break;case 6:case 7:this.$=[];break;case 8:c.setWeekday("monday");break;case 9:c.setWeekday("tuesday");break;case 10:c.setWeekday("wednesday");break;case 11:c.setWeekday("thursday");break;case 12:c.setWeekday("friday");break;case 13:c.setWeekday("saturday");break;case 14:c.setWeekday("sunday");break;case 15:c.setDateFormat(e[l].substr(11)),this.$=e[l].substr(11);break;case 16:c.enableInclusiveEndDates(),this.$=e[l].substr(18);break;case 17:c.TopAxis(),this.$=e[l].substr(8);break;case 18:c.setAxisFormat(e[l].substr(11)),this.$=e[l].substr(11);break;case 19:c.setTickInterval(e[l].substr(13)),this.$=e[l].substr(13);break;case 20:c.setExcludes(e[l].substr(9)),this.$=e[l].substr(9);break;case 21:c.setIncludes(e[l].substr(9)),this.$=e[l].substr(9);break;case 22:c.setTodayMarker(e[l].substr(12)),this.$=e[l].substr(12);break;case 24:c.setDiagramTitle(e[l].substr(6)),this.$=e[l].substr(6);break;case 25:this.$=e[l].trim(),c.setAccTitle(this.$);break;case 26:case 27:this.$=e[l].trim(),c.setAccDescription(this.$);break;case 28:c.addSection(e[l].substr(8)),this.$=e[l].substr(8);break;case 30:c.addTask(e[l-1],e[l]),this.$="task";break;case 31:this.$=e[l-1],c.setClickEvent(e[l-1],e[l],null);break;case 32:this.$=e[l-2],c.setClickEvent(e[l-2],e[l-1],e[l]);break;case 33:this.$=e[l-2],c.setClickEvent(e[l-2],e[l-1],null),c.setLink(e[l-2],e[l]);break;case 34:this.$=e[l-3],c.setClickEvent(e[l-3],e[l-2],e[l-1]),c.setLink(e[l-3],e[l]);break;case 35:this.$=e[l-2],c.setClickEvent(e[l-2],e[l],null),c.setLink(e[l-2],e[l-1]);break;case 36:this.$=e[l-3],c.setClickEvent(e[l-3],e[l-1],e[l]),c.setLink(e[l-3],e[l-2]);break;case 37:this.$=e[l-1],c.setLink(e[l-1],e[l]);break;case 38:case 44:this.$=e[l-1]+" "+e[l];break;case 39:case 40:case 42:this.$=e[l-2]+" "+e[l-1]+" "+e[l];break;case 41:case 43:this.$=e[l-3]+" "+e[l-2]+" "+e[l-1]+" "+e[l];break}},table:[{3:1,4:[1,2]},{1:[3]},t(n,[2,2],{5:3}),{6:[1,4],7:5,8:[1,6],9:7,10:[1,8],11:17,12:i,13:a,14:r,15:m,16:h,17:J,18:G,19:zt,20:at,21:nt,22:Tt,23:gt,24:st,25:C,26:jt,27:Xt,28:Gt,30:Ht,32:Kt,33:Qt,34:23,35:qt,37:Jt},t(n,[2,7],{1:[2,1]}),t(n,[2,3]),{9:33,11:17,12:i,13:a,14:r,15:m,16:h,17:J,18:G,19:zt,20:at,21:nt,22:Tt,23:gt,24:st,25:C,26:jt,27:Xt,28:Gt,30:Ht,32:Kt,33:Qt,34:23,35:qt,37:Jt},t(n,[2,5]),t(n,[2,6]),t(n,[2,15]),t(n,[2,16]),t(n,[2,17]),t(n,[2,18]),t(n,[2,19]),t(n,[2,20]),t(n,[2,21]),t(n,[2,22]),t(n,[2,23]),t(n,[2,24]),{29:[1,34]},{31:[1,35]},t(n,[2,27]),t(n,[2,28]),t(n,[2,29]),{36:[1,36]},t(n,[2,8]),t(n,[2,9]),t(n,[2,10]),t(n,[2,11]),t(n,[2,12]),t(n,[2,13]),t(n,[2,14]),{38:[1,37],40:[1,38]},t(n,[2,4]),t(n,[2,25]),t(n,[2,26]),t(n,[2,30]),t(n,[2,31],{39:[1,39],40:[1,40]}),t(n,[2,37],{38:[1,41]}),t(n,[2,32],{40:[1,42]}),t(n,[2,33]),t(n,[2,35],{39:[1,43]}),t(n,[2,34]),t(n,[2,36])],defaultActions:{},parseError:function(s,u){if(u.recoverable)this.trace(s);else{var d=new Error(s);throw d.hash=u,d}},parse:function(s){var u=this,d=[0],c=[],g=[null],e=[],P=this.table,l="",o=0,p=0,Y=2,D=1,S=e.slice.call(arguments,1),w=Object.create(this.lexer),M={yy:{}};for(var Vt in this.yy)Object.prototype.hasOwnProperty.call(this.yy,Vt)&&(M.yy[Vt]=this.yy[Vt]);w.setInput(s,M.yy),M.yy.lexer=w,M.yy.parser=this,typeof w.yylloc=="undefined"&&(w.yylloc={});var Bt=w.yylloc;e.push(Bt);var Fe=w.options&&w.options.ranges;typeof M.yy.parseError=="function"?this.parseError=M.yy.parseError:this.parseError=Object.getPrototypeOf(this).parseError;function Oe(){var mt;return mt=c.pop()||w.lex()||D,typeof mt!="number"&&(mt instanceof Array&&(c=mt,mt=c.pop()),mt=u.symbols_[mt]||mt),mt}for(var H,vt,it,oe,At={},$t,ht,ve,te;;){if(vt=d[d.length-1],this.defaultActions[vt]?it=this.defaultActions[vt]:((H===null||typeof H=="undefined")&&(H=Oe()),it=P[vt]&&P[vt][H]),typeof it=="undefined"||!it.length||!it[0]){var le="";te=[];for($t in P[vt])this.terminals_[$t]&&$t>Y&&te.push("'"+this.terminals_[$t]+"'");w.showPosition?le="Parse error on line "+(o+1)+`:
`+w.showPosition()+`
Expecting `+te.join(", ")+", got '"+(this.terminals_[H]||H)+"'":le="Parse error on line "+(o+1)+": Unexpected "+(H==D?"end of input":"'"+(this.terminals_[H]||H)+"'"),this.parseError(le,{text:w.match,token:this.terminals_[H]||H,line:w.yylineno,loc:Bt,expected:te})}if(it[0]instanceof Array&&it.length>1)throw new Error("Parse Error: multiple actions possible at state: "+vt+", token: "+H);switch(it[0]){case 1:d.push(H),g.push(w.yytext),e.push(w.yylloc),d.push(it[1]),H=null,p=w.yyleng,l=w.yytext,o=w.yylineno,Bt=w.yylloc;break;case 2:if(ht=this.productions_[it[1]][1],At.$=g[g.length-ht],At._$={first_line:e[e.length-(ht||1)].first_line,last_line:e[e.length-1].last_line,first_column:e[e.length-(ht||1)].first_column,last_column:e[e.length-1].last_column},Fe&&(At._$.range=[e[e.length-(ht||1)].range[0],e[e.length-1].range[1]]),oe=this.performAction.apply(At,[l,p,o,M.yy,it[1],g,e].concat(S)),typeof oe!="undefined")return oe;ht&&(d=d.slice(0,-1*ht*2),g=g.slice(0,-1*ht),e=e.slice(0,-1*ht)),d.push(this.productions_[it[1]][0]),g.push(At.$),e.push(At._$),ve=P[d[d.length-2]][d[d.length-1]],d.push(ve);break;case 3:return!0}}return!0}},_=function(){var T={EOF:1,parseError:function(u,d){if(this.yy.parser)this.yy.parser.parseError(u,d);else throw new Error(u)},setInput:function(s,u){return this.yy=u||this.yy||{},this._input=s,this._more=this._backtrack=this.done=!1,this.yylineno=this.yyleng=0,this.yytext=this.matched=this.match="",this.conditionStack=["INITIAL"],this.yylloc={first_line:1,first_column:0,last_line:1,last_column:0},this.options.ranges&&(this.yylloc.range=[0,0]),this.offset=0,this},input:function(){var s=this._input[0];this.yytext+=s,this.yyleng++,this.offset++,this.match+=s,this.matched+=s;var u=s.match(/(?:\r\n?|\n).*/g);return u?(this.yylineno++,this.yylloc.last_line++):this.yylloc.last_column++,this.options.ranges&&this.yylloc.range[1]++,this._input=this._input.slice(1),s},unput:function(s){var u=s.length,d=s.split(/(?:\r\n?|\n)/g);this._input=s+this._input,this.yytext=this.yytext.substr(0,this.yytext.length-u),this.offset-=u;var c=this.match.split(/(?:\r\n?|\n)/g);this.match=this.match.substr(0,this.match.length-1),this.matched=this.matched.substr(0,this.matched.length-1),d.length-1&&(this.yylineno-=d.length-1);var g=this.yylloc.range;return this.yylloc={first_line:this.yylloc.first_line,last_line:this.yylineno+1,first_column:this.yylloc.first_column,last_column:d?(d.length===c.length?this.yylloc.first_column:0)+c[c.length-d.length].length-d[0].length:this.yylloc.first_column-u},this.options.ranges&&(this.yylloc.range=[g[0],g[0]+this.yyleng-u]),this.yyleng=this.yytext.length,this},more:function(){return this._more=!0,this},reject:function(){if(this.options.backtrack_lexer)this._backtrack=!0;else return this.parseError("Lexical error on line "+(this.yylineno+1)+`. You can only invoke reject() in the lexer when the lexer is of the backtracking persuasion (options.backtrack_lexer = true).
`+this.showPosition(),{text:"",token:null,line:this.yylineno});return this},less:function(s){this.unput(this.match.slice(s))},pastInput:function(){var s=this.matched.substr(0,this.matched.length-this.match.length);return(s.length>20?"...":"")+s.substr(-20).replace(/\n/g,"")},upcomingInput:function(){var s=this.match;return s.length<20&&(s+=this._input.substr(0,20-s.length)),(s.substr(0,20)+(s.length>20?"...":"")).replace(/\n/g,"")},showPosition:function(){var s=this.pastInput(),u=new Array(s.length+1).join("-");return s+this.upcomingInput()+`
`+u+"^"},test_match:function(s,u){var d,c,g;if(this.options.backtrack_lexer&&(g={yylineno:this.yylineno,yylloc:{first_line:this.yylloc.first_line,last_line:this.last_line,first_column:this.yylloc.first_column,last_column:this.yylloc.last_column},yytext:this.yytext,match:this.match,matches:this.matches,matched:this.matched,yyleng:this.yyleng,offset:this.offset,_more:this._more,_input:this._input,yy:this.yy,conditionStack:this.conditionStack.slice(0),done:this.done},this.options.ranges&&(g.yylloc.range=this.yylloc.range.slice(0))),c=s[0].match(/(?:\r\n?|\n).*/g),c&&(this.yylineno+=c.length),this.yylloc={first_line:this.yylloc.last_line,last_line:this.yylineno+1,first_column:this.yylloc.last_column,last_column:c?c[c.length-1].length-c[c.length-1].match(/\r?\n?/)[0].length:this.yylloc.last_column+s[0].length},this.yytext+=s[0],this.match+=s[0],this.matches=s,this.yyleng=this.yytext.length,this.options.ranges&&(this.yylloc.range=[this.offset,this.offset+=this.yyleng]),this._more=!1,this._backtrack=!1,this._input=this._input.slice(s[0].length),this.matched+=s[0],d=this.performAction.call(this,this.yy,this,u,this.conditionStack[this.conditionStack.length-1]),this.done&&this._input&&(this.done=!1),d)return d;if(this._backtrack){for(var e in g)this[e]=g[e];return!1}return!1},next:function(){if(this.done)return this.EOF;this._input||(this.done=!0);var s,u,d,c;this._more||(this.yytext="",this.match="");for(var g=this._currentRules(),e=0;e<g.length;e++)if(d=this._input.match(this.rules[g[e]]),d&&(!u||d[0].length>u[0].length)){if(u=d,c=e,this.options.backtrack_lexer){if(s=this.test_match(d,g[e]),s!==!1)return s;if(this._backtrack){u=!1;continue}else return!1}else if(!this.options.flex)break}return u?(s=this.test_match(u,g[c]),s!==!1?s:!1):this._input===""?this.EOF:this.parseError("Lexical error on line "+(this.yylineno+1)+`. Unrecognized text.
`+this.showPosition(),{text:"",token:null,line:this.yylineno})},lex:function(){var u=this.next();return u||this.lex()},begin:function(u){this.conditionStack.push(u)},popState:function(){var u=this.conditionStack.length-1;return u>0?this.conditionStack.pop():this.conditionStack[0]},_currentRules:function(){return this.conditionStack.length&&this.conditionStack[this.conditionStack.length-1]?this.conditions[this.conditionStack[this.conditionStack.length-1]].rules:this.conditions.INITIAL.rules},topState:function(u){return u=this.conditionStack.length-1-Math.abs(u||0),u>=0?this.conditionStack[u]:"INITIAL"},pushState:function(u){this.begin(u)},stateStackSize:function(){return this.conditionStack.length},options:{"case-insensitive":!0},performAction:function(u,d,c,g){switch(c){case 0:return this.begin("open_directive"),"open_directive";case 1:return this.begin("acc_title"),28;case 2:return this.popState(),"acc_title_value";case 3:return this.begin("acc_descr"),30;case 4:return this.popState(),"acc_descr_value";case 5:this.begin("acc_descr_multiline");break;case 6:this.popState();break;case 7:return"acc_descr_multiline_value";case 8:break;case 9:break;case 10:break;case 11:return 10;case 12:break;case 13:break;case 14:break;case 15:this.begin("href");break;case 16:this.popState();break;case 17:return 40;case 18:this.begin("callbackname");break;case 19:this.popState();break;case 20:this.popState(),this.begin("callbackargs");break;case 21:return 38;case 22:this.popState();break;case 23:return 39;case 24:this.begin("click");break;case 25:this.popState();break;case 26:return 37;case 27:return 4;case 28:return 19;case 29:return 20;case 30:return 21;case 31:return 22;case 32:return 23;case 33:return 25;case 34:return 24;case 35:return 26;case 36:return 12;case 37:return 13;case 38:return 14;case 39:return 15;case 40:return 16;case 41:return 17;case 42:return 18;case 43:return"date";case 44:return 27;case 45:return"accDescription";case 46:return 33;case 47:return 35;case 48:return 36;case 49:return":";case 50:return 6;case 51:return"INVALID"}},rules:[/^(?:%%\{)/i,/^(?:accTitle\s*:\s*)/i,/^(?:(?!\n||)*[^\n]*)/i,/^(?:accDescr\s*:\s*)/i,/^(?:(?!\n||)*[^\n]*)/i,/^(?:accDescr\s*\{\s*)/i,/^(?:[\}])/i,/^(?:[^\}]*)/i,/^(?:%%(?!\{)*[^\n]*)/i,/^(?:[^\}]%%*[^\n]*)/i,/^(?:%%*[^\n]*[\n]*)/i,/^(?:[\n]+)/i,/^(?:\s+)/i,/^(?:#[^\n]*)/i,/^(?:%[^\n]*)/i,/^(?:href[\s]+["])/i,/^(?:["])/i,/^(?:[^"]*)/i,/^(?:call[\s]+)/i,/^(?:\([\s]*\))/i,/^(?:\()/i,/^(?:[^(]*)/i,/^(?:\))/i,/^(?:[^)]*)/i,/^(?:click[\s]+)/i,/^(?:[\s\n])/i,/^(?:[^\s\n]*)/i,/^(?:gantt\b)/i,/^(?:dateFormat\s[^#\n;]+)/i,/^(?:inclusiveEndDates\b)/i,/^(?:topAxis\b)/i,/^(?:axisFormat\s[^#\n;]+)/i,/^(?:tickInterval\s[^#\n;]+)/i,/^(?:includes\s[^#\n;]+)/i,/^(?:excludes\s[^#\n;]+)/i,/^(?:todayMarker\s[^\n;]+)/i,/^(?:weekday\s+monday\b)/i,/^(?:weekday\s+tuesday\b)/i,/^(?:weekday\s+wednesday\b)/i,/^(?:weekday\s+thursday\b)/i,/^(?:weekday\s+friday\b)/i,/^(?:weekday\s+saturday\b)/i,/^(?:weekday\s+sunday\b)/i,/^(?:\d\d\d\d-\d\d-\d\d\b)/i,/^(?:title\s[^#\n;]+)/i,/^(?:accDescription\s[^#\n;]+)/i,/^(?:section\s[^#:\n;]+)/i,/^(?:[^#:\n;]+)/i,/^(?::[^#\n;]+)/i,/^(?::)/i,/^(?:$)/i,/^(?:.)/i],conditions:{acc_descr_multiline:{rules:[6,7],inclusive:!1},acc_descr:{rules:[4],inclusive:!1},acc_title:{rules:[2],inclusive:!1},callbackargs:{rules:[22,23],inclusive:!1},callbackname:{rules:[19,20,21],inclusive:!1},href:{rules:[16,17],inclusive:!1},click:{rules:[25,26],inclusive:!1},INITIAL:{rules:[0,1,3,5,8,9,10,11,12,13,14,15,18,24,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51],inclusive:!0}}};return T}();y.lexer=_;function b(){this.yy={}}return b.prototype=y,y.Parser=b,new b}();R.parser=R;const kt=R;A.extend(O),A.extend(L),A.extend(z);let N="",pt="",k,x="",E=[],I=[],K={},Q=[],ct=[],U="",q="";const tt=["active","done","crit","milestone"];let rt=[],Z=!1,j=!1,B="sunday",et=0;const ot=function(){Q=[],ct=[],U="",rt=[],Ut=0,ce=void 0,Zt=void 0,W=[],N="",pt="",q="",k=void 0,x="",E=[],I=[],Z=!1,j=!1,et=0,K={},(0,v.t)(),B="sunday"},ut=function(t){pt=t},xt=function(){return pt},yt=function(t){k=t},dt=function(){return k},_t=function(t){x=t},X=function(){return x},Lt=function(t){N=t},wt=function(){Z=!0},ee=function(){return Z},ne=function(){j=!0},se=function(){return j},ie=function(t){q=t},re=function(){return q},Rt=function(){return N},Nt=function(t){E=t.toLowerCase().split(/[\s,]+/)},It=function(){return E},Yt=function(t){I=t.toLowerCase().split(/[\s,]+/)},Ft=function(){return I},Dt=function(){return K},Et=function(t){U=t,Q.push(t)},Ot=function(){return Q},Wt=function(){let t=ke();const n=10;let i=0;for(;!t&&i<n;)t=ke(),i++;return ct=W,ct},Ct=function(t,n,i,a){return a.includes(t.format(n.trim()))?!1:t.isoWeekday()>=6&&i.includes("weekends")||i.includes(t.format("dddd").toLowerCase())?!0:i.includes(t.format(n.trim()))},Pt=function(t){B=t},ue=function(){return B},de=function(t,n,i,a){if(!i.length||t.manualEndTime)return;let r;t.startTime instanceof Date?r=A(t.startTime):r=A(t.startTime,n,!0),r=r.add(1,"d");let m;t.endTime instanceof Date?m=A(t.endTime):m=A(t.endTime,n,!0);const[h,J]=be(r,m,n,i,a);t.endTime=h.toDate(),t.renderEndTime=J},be=function(t,n,i,a,r){let m=!1,h=null;for(;t<=n;)m||(h=n.toDate()),m=Ct(t,i,a,r),m&&(n=n.add(1,"d")),t=t.add(1,"d");return[n,h]},ae=function(t,n,i){i=i.trim();const r=/^after\s+([\d\w- ]+)/.exec(i.trim());if(r!==null){let h=null;if(r[1].split(" ").forEach(function(J){let G=Mt(J);G!==void 0&&(h?G.endTime>h.endTime&&(h=G):h=G)}),h)return h.endTime;{const J=new Date;return J.setHours(0,0,0,0),J}}let m=A(i,n.trim(),!0);if(m.isValid())return m.toDate();{v.l.debug("Invalid date:"+i),v.l.debug("With date format:"+n.trim());const h=new Date(i);if(h===void 0||isNaN(h.getTime())||h.getFullYear()<-1e4||h.getFullYear()>1e4)throw new Error("Invalid date:"+i);return h}},fe=function(t){const n=/^(\d+(?:\.\d+)?)([Mdhmswy]|ms)$/.exec(t.trim());return n!==null?[Number.parseFloat(n[1]),n[2]]:[NaN,"ms"]},he=function(t,n,i,a=!1){i=i.trim();let r=A(i,n.trim(),!0);if(r.isValid())return a&&(r=r.add(1,"d")),r.toDate();let m=A(t);const[h,J]=fe(i);if(!Number.isNaN(h)){const G=m.add(h,J);G.isValid()&&(m=G)}return m.toDate()};let Ut=0;const St=function(t){return t===void 0?(Ut=Ut+1,"task"+Ut):t},xe=function(t,n){let i;n.substr(0,1)===":"?i=n.substr(1,n.length):i=n;const a=i.split(","),r={};pe(a,r,tt);for(let h=0;h<a.length;h++)a[h]=a[h].trim();let m="";switch(a.length){case 1:r.id=St(),r.startTime=t.endTime,m=a[0];break;case 2:r.id=St(),r.startTime=ae(void 0,N,a[0]),m=a[1];break;case 3:r.id=St(a[0]),r.startTime=ae(void 0,N,a[1]),m=a[2];break}return m&&(r.endTime=he(r.startTime,N,m,Z),r.manualEndTime=A(m,"YYYY-MM-DD",!0).isValid(),de(r,N,I,E)),r},_e=function(t,n){let i;n.substr(0,1)===":"?i=n.substr(1,n.length):i=n;const a=i.split(","),r={};pe(a,r,tt);for(let m=0;m<a.length;m++)a[m]=a[m].trim();switch(a.length){case 1:r.id=St(),r.startTime={type:"prevTaskEnd",id:t},r.endTime={data:a[0]};break;case 2:r.id=St(),r.startTime={type:"getStartDate",startData:a[0]},r.endTime={data:a[1]};break;case 3:r.id=St(a[0]),r.startTime={type:"getStartDate",startData:a[1]},r.endTime={data:a[2]};break}return r};let ce,Zt,W=[];const me={},we=function(t,n){const i={section:U,type:U,processed:!1,manualEndTime:!1,renderEndTime:null,raw:{data:n},task:t,classes:[]},a=_e(Zt,n);i.raw.startTime=a.startTime,i.raw.endTime=a.endTime,i.id=a.id,i.prevTaskId=Zt,i.active=a.active,i.done=a.done,i.crit=a.crit,i.milestone=a.milestone,i.order=et,et++;const r=W.push(i);Zt=i.id,me[i.id]=r-1},Mt=function(t){const n=me[t];return W[n]},De=function(t,n){const i={section:U,type:U,description:t,task:t,classes:[]},a=xe(ce,n);i.startTime=a.startTime,i.endTime=a.endTime,i.id=a.id,i.active=a.active,i.done=a.done,i.crit=a.crit,i.milestone=a.milestone,ce=i,ct.push(i)},ke=function(){const t=function(i){const a=W[i];let r="";switch(W[i].raw.startTime.type){case"prevTaskEnd":{const m=Mt(a.prevTaskId);a.startTime=m.endTime;break}case"getStartDate":r=ae(void 0,N,W[i].raw.startTime.startData),r&&(W[i].startTime=r);break}return W[i].startTime&&(W[i].endTime=he(W[i].startTime,N,W[i].raw.endTime.data,Z),W[i].endTime&&(W[i].processed=!0,W[i].manualEndTime=A(W[i].raw.endTime.data,"YYYY-MM-DD",!0).isValid(),de(W[i],N,I,E))),W[i].processed};let n=!0;for(const[i,a]of W.entries())t(i),n=n&&a.processed;return n},Ee=function(t,n){let i=n;(0,v.c)().securityLevel!=="loose"&&(i=(0,lt.Nm)(n)),t.split(",").forEach(function(a){Mt(a)!==void 0&&(ge(a,()=>{window.open(i,"_self")}),K[a]=i)}),ye(t,"clickable")},ye=function(t,n){t.split(",").forEach(function(i){let a=Mt(i);a!==void 0&&a.classes.push(n)})},Ce=function(t,n,i){if((0,v.c)().securityLevel!=="loose"||n===void 0)return;let a=[];if(typeof i=="string"){a=i.split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/);for(let m=0;m<a.length;m++){let h=a[m].trim();h.charAt(0)==='"'&&h.charAt(h.length-1)==='"'&&(h=h.substr(1,h.length-2)),a[m]=h}}a.length===0&&a.push(t),Mt(t)!==void 0&&ge(t,()=>{v.u.runFunc(n,...a)})},ge=function(t,n){rt.push(function(){const i=document.querySelector(`[id="${t}"]`);i!==null&&i.addEventListener("click",function(){n()})},function(){const i=document.querySelector(`[id="${t}-text"]`);i!==null&&i.addEventListener("click",function(){n()})})},Se=function(t,n,i){t.split(",").forEach(function(a){Ce(a,n,i)}),ye(t,"clickable")},Me=function(t){rt.forEach(function(n){n(t)})},Ae={getConfig:()=>(0,v.c)().gantt,clear:ot,setDateFormat:Lt,getDateFormat:Rt,enableInclusiveEndDates:wt,endDatesAreInclusive:ee,enableTopAxis:ne,topAxisEnabled:se,setAxisFormat:ut,getAxisFormat:xt,setTickInterval:yt,getTickInterval:dt,setTodayMarker:_t,getTodayMarker:X,setAccTitle:v.s,getAccTitle:v.g,setDiagramTitle:v.q,getDiagramTitle:v.r,setDisplayMode:ie,getDisplayMode:re,setAccDescription:v.b,getAccDescription:v.a,addSection:Et,getSections:Ot,getTasks:Wt,addTask:we,findTaskById:Mt,addTaskOrg:De,setIncludes:Nt,getIncludes:It,setExcludes:Yt,getExcludes:Ft,setClickEvent:Se,setLink:Ee,getLinks:Dt,bindFunctions:Me,parseDuration:fe,isInvalidDate:Ct,setWeekday:Pt,getWeekday:ue};function pe(t,n,i){let a=!0;for(;a;)a=!1,i.forEach(function(r){const m="^\\s*"+r+"\\s*$",h=new RegExp(m);t[0].match(h)&&(n[r]=!0,t.shift(1),a=!0)})}const Le=function(){v.l.debug("Something is calling, setConf, remove the call")},Te={monday:f.Ox9,tuesday:f.YDX,wednesday:f.EFj,thursday:f.Igq,friday:f.y2j,saturday:f.LqH,sunday:f.Zyz},Ie=(t,n)=>{let i=[...t].map(()=>-Infinity),a=[...t].sort((m,h)=>m.startTime-h.startTime||m.order-h.order),r=0;for(const m of a)for(let h=0;h<i.length;h++)if(m.startTime>=i[h]){i[h]=m.endTime,m.order=h+n,h>r&&(r=h);break}return r};let ft;const Ye={parser:kt,db:Ae,renderer:{setConf:Le,draw:function(t,n,i,a){const r=(0,v.c)().gantt,m=(0,v.c)().securityLevel;let h;m==="sandbox"&&(h=(0,f.Ys)("#i"+n));const J=m==="sandbox"?(0,f.Ys)(h.nodes()[0].contentDocument.body):(0,f.Ys)("body"),G=m==="sandbox"?h.nodes()[0].contentDocument:document,zt=G.getElementById(n);ft=zt.parentElement.offsetWidth,ft===void 0&&(ft=1200),r.useWidth!==void 0&&(ft=r.useWidth);const at=a.db.getTasks();let nt=[];for(const y of at)nt.push(y.type);nt=Jt(nt);const Tt={};let gt=2*r.topPadding;if(a.db.getDisplayMode()==="compact"||r.displayMode==="compact"){const y={};for(const b of at)y[b.section]===void 0?y[b.section]=[b]:y[b.section].push(b);let _=0;for(const b of Object.keys(y)){const T=Ie(y[b],_)+1;_+=T,gt+=T*(r.barHeight+r.barGap),Tt[b]=T}}else{gt+=at.length*(r.barHeight+r.barGap);for(const y of nt)Tt[y]=at.filter(_=>_.type===y).length}zt.setAttribute("viewBox","0 0 "+ft+" "+gt);const st=J.select(`[id="${n}"]`),C=(0,f.Xf)().domain([(0,f.VV$)(at,function(y){return y.startTime}),(0,f.Fp7)(at,function(y){return y.endTime})]).rangeRound([0,ft-r.leftPadding-r.rightPadding]);function jt(y,_){const b=y.startTime,T=_.startTime;let s=0;return b>T?s=1:b<T&&(s=-1),s}at.sort(jt),Xt(at,ft,gt),(0,v.i)(st,gt,ft,r.useMaxWidth),st.append("text").text(a.db.getDiagramTitle()).attr("x",ft/2).attr("y",r.titleTopMargin).attr("class","titleText");function Xt(y,_,b){const T=r.barHeight,s=T+r.barGap,u=r.topPadding,d=r.leftPadding,c=(0,f.BYU)().domain([0,nt.length]).range(["#00B9FA","#F95002"]).interpolate(f.JHv);Ht(s,u,d,_,b,y,a.db.getExcludes(),a.db.getIncludes()),Kt(d,u,_,b),Gt(y,s,u,d,T,c,_),Qt(s,u),qt(d,u,_,b)}function Gt(y,_,b,T,s,u,d){const g=[...new Set(y.map(o=>o.order))].map(o=>y.find(p=>p.order===o));st.append("g").selectAll("rect").data(g).enter().append("rect").attr("x",0).attr("y",function(o,p){return p=o.order,p*_+b-2}).attr("width",function(){return d-r.rightPadding/2}).attr("height",_).attr("class",function(o){for(const[p,Y]of nt.entries())if(o.type===Y)return"section section"+p%r.numberSectionStyles;return"section section0"});const e=st.append("g").selectAll("rect").data(y).enter(),P=a.db.getLinks();if(e.append("rect").attr("id",function(o){return o.id}).attr("rx",3).attr("ry",3).attr("x",function(o){return o.milestone?C(o.startTime)+T+.5*(C(o.endTime)-C(o.startTime))-.5*s:C(o.startTime)+T}).attr("y",function(o,p){return p=o.order,p*_+b}).attr("width",function(o){return o.milestone?s:C(o.renderEndTime||o.endTime)-C(o.startTime)}).attr("height",s).attr("transform-origin",function(o,p){return p=o.order,(C(o.startTime)+T+.5*(C(o.endTime)-C(o.startTime))).toString()+"px "+(p*_+b+.5*s).toString()+"px"}).attr("class",function(o){const p="task";let Y="";o.classes.length>0&&(Y=o.classes.join(" "));let D=0;for(const[w,M]of nt.entries())o.type===M&&(D=w%r.numberSectionStyles);let S="";return o.active?o.crit?S+=" activeCrit":S=" active":o.done?o.crit?S=" doneCrit":S=" done":o.crit&&(S+=" crit"),S.length===0&&(S=" task"),o.milestone&&(S=" milestone "+S),S+=D,S+=" "+Y,p+S}),e.append("text").attr("id",function(o){return o.id+"-text"}).text(function(o){return o.task}).attr("font-size",r.fontSize).attr("x",function(o){let p=C(o.startTime),Y=C(o.renderEndTime||o.endTime);o.milestone&&(p+=.5*(C(o.endTime)-C(o.startTime))-.5*s),o.milestone&&(Y=p+s);const D=this.getBBox().width;return D>Y-p?Y+D+1.5*r.leftPadding>d?p+T-5:Y+T+5:(Y-p)/2+p+T}).attr("y",function(o,p){return p=o.order,p*_+r.barHeight/2+(r.fontSize/2-2)+b}).attr("text-height",s).attr("class",function(o){const p=C(o.startTime);let Y=C(o.endTime);o.milestone&&(Y=p+s);const D=this.getBBox().width;let S="";o.classes.length>0&&(S=o.classes.join(" "));let w=0;for(const[Vt,Bt]of nt.entries())o.type===Bt&&(w=Vt%r.numberSectionStyles);let M="";return o.active&&(o.crit?M="activeCritText"+w:M="activeText"+w),o.done?o.crit?M=M+" doneCritText"+w:M=M+" doneText"+w:o.crit&&(M=M+" critText"+w),o.milestone&&(M+=" milestoneText"),D>Y-p?Y+D+1.5*r.leftPadding>d?S+" taskTextOutsideLeft taskTextOutside"+w+" "+M:S+" taskTextOutsideRight taskTextOutside"+w+" "+M+" width-"+D:S+" taskText taskText"+w+" "+M+" width-"+D}),(0,v.c)().securityLevel==="sandbox"){let o;o=(0,f.Ys)("#i"+n);const p=o.nodes()[0].contentDocument;e.filter(function(Y){return P[Y.id]!==void 0}).each(function(Y){var D=p.querySelector("#"+Y.id),S=p.querySelector("#"+Y.id+"-text");const w=D.parentNode;var M=p.createElement("a");M.setAttribute("xlink:href",P[Y.id]),M.setAttribute("target","_top"),w.appendChild(M),M.appendChild(D),M.appendChild(S)})}}function Ht(y,_,b,T,s,u,d,c){if(d.length===0&&c.length===0)return;let g,e;for(const{startTime:D,endTime:S}of u)(g===void 0||D<g)&&(g=D),(e===void 0||S>e)&&(e=S);if(!g||!e)return;if(A(e).diff(A(g),"year")>5){v.l.warn("The difference between the min and max time is more than 5 years. This will cause performance issues. Skipping drawing exclude days.");return}const P=a.db.getDateFormat(),l=[];let o=null,p=A(g);for(;p.valueOf()<=e;)a.db.isInvalidDate(p,P,d,c)?o?o.end=p:o={start:p,end:p}:o&&(l.push(o),o=null),p=p.add(1,"d");st.append("g").selectAll("rect").data(l).enter().append("rect").attr("id",function(D){return"exclude-"+D.start.format("YYYY-MM-DD")}).attr("x",function(D){return C(D.start)+b}).attr("y",r.gridLineStartPadding).attr("width",function(D){const S=D.end.add(1,"day");return C(S)-C(D.start)}).attr("height",s-_-r.gridLineStartPadding).attr("transform-origin",function(D,S){return(C(D.start)+b+.5*(C(D.end)-C(D.start))).toString()+"px "+(S*y+.5*s).toString()+"px"}).attr("class","exclude-range")}function Kt(y,_,b,T){let s=(0,f.LLu)(C).tickSize(-T+_+r.gridLineStartPadding).tickFormat((0,f.i$Z)(a.db.getAxisFormat()||r.axisFormat||"%Y-%m-%d"));const d=/^([1-9]\d*)(millisecond|second|minute|hour|day|week|month)$/.exec(a.db.getTickInterval()||r.tickInterval);if(d!==null){const c=d[1],g=d[2],e=a.db.getWeekday()||r.weekday;switch(g){case"millisecond":s.ticks(f.U8T.every(c));break;case"second":s.ticks(f.S1K.every(c));break;case"minute":s.ticks(f.Z_i.every(c));break;case"hour":s.ticks(f.WQD.every(c));break;case"day":s.ticks(f.rr1.every(c));break;case"week":s.ticks(Te[e].every(c));break;case"month":s.ticks(f.F0B.every(c));break}}if(st.append("g").attr("class","grid").attr("transform","translate("+y+", "+(T-50)+")").call(s).selectAll("text").style("text-anchor","middle").attr("fill","#000").attr("stroke","none").attr("font-size",10).attr("dy","1em"),a.db.topAxisEnabled()||r.topAxis){let c=(0,f.F5q)(C).tickSize(-T+_+r.gridLineStartPadding).tickFormat((0,f.i$Z)(a.db.getAxisFormat()||r.axisFormat||"%Y-%m-%d"));if(d!==null){const g=d[1],e=d[2],P=a.db.getWeekday()||r.weekday;switch(e){case"millisecond":c.ticks(f.U8T.every(g));break;case"second":c.ticks(f.S1K.every(g));break;case"minute":c.ticks(f.Z_i.every(g));break;case"hour":c.ticks(f.WQD.every(g));break;case"day":c.ticks(f.rr1.every(g));break;case"week":c.ticks(Te[P].every(g));break;case"month":c.ticks(f.F0B.every(g));break}}st.append("g").attr("class","grid").attr("transform","translate("+y+", "+_+")").call(c).selectAll("text").style("text-anchor","middle").attr("fill","#000").attr("stroke","none").attr("font-size",10)}}function Qt(y,_){let b=0;const T=Object.keys(Tt).map(s=>[s,Tt[s]]);st.append("g").selectAll("text").data(T).enter().append(function(s){const u=s[0].split(v.e.lineBreakRegex),d=-(u.length-1)/2,c=G.createElementNS("http://www.w3.org/2000/svg","text");c.setAttribute("dy",d+"em");for(const[g,e]of u.entries()){const P=G.createElementNS("http://www.w3.org/2000/svg","tspan");P.setAttribute("alignment-baseline","central"),P.setAttribute("x","10"),g>0&&P.setAttribute("dy","1em"),P.textContent=e,c.appendChild(P)}return c}).attr("x",10).attr("y",function(s,u){if(u>0)for(let d=0;d<u;d++)return b+=T[u-1][1],s[1]*y/2+b*y+_;else return s[1]*y/2+_}).attr("font-size",r.sectionFontSize).attr("class",function(s){for(const[u,d]of nt.entries())if(s[0]===d)return"sectionTitle sectionTitle"+u%r.numberSectionStyles;return"sectionTitle"})}function qt(y,_,b,T){const s=a.db.getTodayMarker();if(s==="off")return;const u=st.append("g").attr("class","today"),d=new Date,c=u.append("line");c.attr("x1",C(d)+y).attr("x2",C(d)+y).attr("y1",r.titleTopMargin).attr("y2",T-r.titleTopMargin).attr("class","today"),s!==""&&c.attr("style",s.replace(/,/g,";"))}function Jt(y){const _={},b=[];for(let T=0,s=y.length;T<s;++T)Object.prototype.hasOwnProperty.call(_,y[T])||(_[y[T]]=!0,b.push(y[T]));return b}}},styles:t=>`
  .mermaid-main-font {
    font-family: "trebuchet ms", verdana, arial, sans-serif;
    font-family: var(--mermaid-font-family);
  }
  .exclude-range {
    fill: ${t.excludeBkgColor};
  }

  .section {
    stroke: none;
    opacity: 0.2;
  }

  .section0 {
    fill: ${t.sectionBkgColor};
  }

  .section2 {
    fill: ${t.sectionBkgColor2};
  }

  .section1,
  .section3 {
    fill: ${t.altSectionBkgColor};
    opacity: 0.2;
  }

  .sectionTitle0 {
    fill: ${t.titleColor};
  }

  .sectionTitle1 {
    fill: ${t.titleColor};
  }

  .sectionTitle2 {
    fill: ${t.titleColor};
  }

  .sectionTitle3 {
    fill: ${t.titleColor};
  }

  .sectionTitle {
    text-anchor: start;
    // font-size: ${t.ganttFontSize};
    // text-height: 14px;
    font-family: 'trebuchet ms', verdana, arial, sans-serif;
    font-family: var(--mermaid-font-family);

  }


  /* Grid and axis */

  .grid .tick {
    stroke: ${t.gridColor};
    opacity: 0.8;
    shape-rendering: crispEdges;
    text {
      font-family: ${t.fontFamily};
      fill: ${t.textColor};
    }
  }

  .grid path {
    stroke-width: 0;
  }


  /* Today line */

  .today {
    fill: none;
    stroke: ${t.todayLineColor};
    stroke-width: 2px;
  }


  /* Task styling */

  /* Default task */

  .task {
    stroke-width: 2;
  }

  .taskText {
    text-anchor: middle;
    font-family: 'trebuchet ms', verdana, arial, sans-serif;
    font-family: var(--mermaid-font-family);
  }

  // .taskText:not([font-size]) {
  //   font-size: ${t.ganttFontSize};
  // }

  .taskTextOutsideRight {
    fill: ${t.taskTextDarkColor};
    text-anchor: start;
    // font-size: ${t.ganttFontSize};
    font-family: 'trebuchet ms', verdana, arial, sans-serif;
    font-family: var(--mermaid-font-family);

  }

  .taskTextOutsideLeft {
    fill: ${t.taskTextDarkColor};
    text-anchor: end;
    // font-size: ${t.ganttFontSize};
  }

  /* Special case clickable */
  .task.clickable {
    cursor: pointer;
  }
  .taskText.clickable {
    cursor: pointer;
    fill: ${t.taskTextClickableColor} !important;
    font-weight: bold;
  }

  .taskTextOutsideLeft.clickable {
    cursor: pointer;
    fill: ${t.taskTextClickableColor} !important;
    font-weight: bold;
  }

  .taskTextOutsideRight.clickable {
    cursor: pointer;
    fill: ${t.taskTextClickableColor} !important;
    font-weight: bold;
  }

  /* Specific task settings for the sections*/

  .taskText0,
  .taskText1,
  .taskText2,
  .taskText3 {
    fill: ${t.taskTextColor};
  }

  .task0,
  .task1,
  .task2,
  .task3 {
    fill: ${t.taskBkgColor};
    stroke: ${t.taskBorderColor};
  }

  .taskTextOutside0,
  .taskTextOutside2
  {
    fill: ${t.taskTextOutsideColor};
  }

  .taskTextOutside1,
  .taskTextOutside3 {
    fill: ${t.taskTextOutsideColor};
  }


  /* Active task */

  .active0,
  .active1,
  .active2,
  .active3 {
    fill: ${t.activeTaskBkgColor};
    stroke: ${t.activeTaskBorderColor};
  }

  .activeText0,
  .activeText1,
  .activeText2,
  .activeText3 {
    fill: ${t.taskTextDarkColor} !important;
  }


  /* Completed task */

  .done0,
  .done1,
  .done2,
  .done3 {
    stroke: ${t.doneTaskBorderColor};
    fill: ${t.doneTaskBkgColor};
    stroke-width: 2;
  }

  .doneText0,
  .doneText1,
  .doneText2,
  .doneText3 {
    fill: ${t.taskTextDarkColor} !important;
  }


  /* Tasks on the critical line */

  .crit0,
  .crit1,
  .crit2,
  .crit3 {
    stroke: ${t.critBorderColor};
    fill: ${t.critBkgColor};
    stroke-width: 2;
  }

  .activeCrit0,
  .activeCrit1,
  .activeCrit2,
  .activeCrit3 {
    stroke: ${t.critBorderColor};
    fill: ${t.activeTaskBkgColor};
    stroke-width: 2;
  }

  .doneCrit0,
  .doneCrit1,
  .doneCrit2,
  .doneCrit3 {
    stroke: ${t.critBorderColor};
    fill: ${t.doneTaskBkgColor};
    stroke-width: 2;
    cursor: pointer;
    shape-rendering: crispEdges;
  }

  .milestone {
    transform: rotate(45deg) scale(0.8,0.8);
  }

  .milestoneText {
    font-style: italic;
  }
  .doneCritText0,
  .doneCritText1,
  .doneCritText2,
  .doneCritText3 {
    fill: ${t.taskTextDarkColor} !important;
  }

  .activeCritText0,
  .activeCritText1,
  .activeCritText2,
  .activeCritText3 {
    fill: ${t.taskTextDarkColor} !important;
  }

  .titleText {
    text-anchor: middle;
    font-size: 18px;
    fill: ${t.textColor}    ;
    font-family: 'trebuchet ms', verdana, arial, sans-serif;
    font-family: var(--mermaid-font-family);
  }
`}}}]);
