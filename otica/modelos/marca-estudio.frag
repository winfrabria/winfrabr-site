precision highp float;
uniform sampler2D mapa;
uniform vec2 resolucao;
uniform vec3 escalaMapa;
uniform float angulo;
uniform float luz;
uniform float cartoes;

vec2 distancias(vec2 p) {
  vec2 uv = p / escalaMapa.xy * vec2(1.,-1.) + .5;
  vec2 sdf = (texture2D(mapa, clamp(uv,0.,1.)).rg*255.-128.) * (escalaMapa.z/3.);
  return sdf + length(max(abs(p)-escalaMapa.xy*.5,0.));
}
float extrusao(float d, float z, float profundidade, float raio) {
  vec2 q = vec2(d,abs(z)-profundidade) + raio;
  return min(max(q.x,q.y),0.) + length(max(q,0.)) - raio;
}
vec2 perto(vec2 a,vec2 b){return a.x<b.x?a:b;}
vec2 marca(vec3 p){
  vec2 d=distancias(p.xy);
  return perto(vec2(extrusao(d.x,p.z,.160,.029),1.), vec2(extrusao(d.y,p.z-.019,.179,.033),2.));
}
mat2 giro(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float placa(vec3 p,vec3 b,float raio){
  vec3 q=abs(p)-b+raio;
  return min(max(max(q.x,q.y),q.z),0.)+length(max(q,0.))-raio;
}
vec2 papelaria(vec3 p){
  vec3 a=p-vec3(.77,.05,.19);
  a.xy=giro(-.135)*a.xy;
  vec3 b=p-vec3(-.81,-.12,-.10);
  b.xy=giro(.18)*b.xy;
  vec2 centroSeta=vec2(-1.5374,-.0220);
  float positivo=distancias(a.xy/1.74+centroSeta).y*1.74;
  float negativo=distancias(b.xy/1.74+centroSeta).y*1.74;
  float base=placa(a,vec3(1.19,1.20,.111),.065);
  float seta=extrusao(positivo,a.z-.185,.093,.032);
  float matriz=max(placa(b,vec3(1.19,1.20,.15),.075),-extrusao(negativo,b.z-.16,.105,.026));
  return perto(perto(vec2(base,3.),vec2(seta,2.)),vec2(matriz,4.));
}
vec2 cena(vec3 p){return cartoes<.5?marca(p):papelaria(p);}
vec3 normal(vec3 p){
  vec2 e=vec2(.0090,0.);
  return normalize(vec3(cena(p+e.xyy).x-cena(p-e.xyy).x,
                        cena(p+e.yxy).x-cena(p-e.yxy).x,
                        cena(p+e.yyx).x-cena(p-e.yyx).x));
}
vec2 caixa(vec3 ro,vec3 rd,vec3 b) {
  vec3 t1=(-b-ro)/rd,t2=(b-ro)/rd;
  vec3 n=min(t1,t2),f=max(t1,t2);
  return vec2(max(n.x,max(n.y,n.z)),min(f.x,min(f.y,f.z)));
}
float sombra(vec3 p,vec3 l,float suavidade){
  float res=1.,t=.035;
  for(int i=0;i<25;i++){
    float d=cena(p+t*l).x;
    res=min(res,suavidade*d/t);
    t+=clamp(d,.025,.31);
    if(res<.018||t>3.5)break;
  }
  return clamp(res,0.,1.);
}
float painel(vec3 r,vec3 eixo,vec2 tam,float dif){
  eixo=normalize(eixo);
  vec3 direita=normalize(cross(vec3(0.,1.,0.),eixo)),cima=cross(eixo,direita);
  float frente=dot(r,eixo);
  vec2 q=abs(vec2(dot(r,direita),dot(r,cima)))/max(frente,.001)-tam;
  float d=length(max(q,0.))+min(max(q.x,q.y),0.);
  return (1.-smoothstep(-dif,dif,d))*step(.005,frente);
}
vec3 superficie(vec3 p, vec3 n,vec3 v,float material){
  vec3 r=reflect(-v,n);
  vec3 key=normalize(vec3(-.63+ luz*.12,1.12,.98)),fill=normalize(vec3(.9,.33,.86));
  float dif=.40+.49*max(dot(n,key),0.)+.13*max(dot(n,fill),0.);
  float f=pow(1.-max(dot(n,v),0.),3.);
  float largo=painel(r,vec3(-.58+luz*.36,1.05,.70),vec2(1.50,.42),.32);
  float tira=painel(r,vec3(.92,.28,.56),vec2(.20,.96),.17);
  float frente=painel(r,vec3(-.43+luz*.27,.25,1.05),vec2(.115,.96),.35);
  float oclusao=clamp((cena(p+n*.095).x/.095)*.20+.80,.67,1.);
  vec3 cor;
  if(material<2.5){
    bool azul=material>1.5;
    vec3 pigmento=azul?vec3(.090,.247,.905):vec3(.138,.153,.180);
    vec3 reflexo=azul?vec3(.35,.49,.99):vec3(.62,.66,.71);
    cor=pigmento*(dif+.12)*(1.-.19*f);
    float luzDeMesa=smoothstep(-.86,.92,n.y+.23*n.x);
    cor+=reflexo*(.012+.40*largo+.34*tira+.105*frente+.24*f+.062*luzDeMesa);
    cor+=reflexo*.038*exp(-pow((p.x*.25-p.y*.46-luz*.14+.20)*2.2,2.));
    cor+=vec3(.023,.024,.027)*smoothstep(-.9,.95,r.y);
    cor*=oclusao;
  }else if(material<3.5){
    float granulo=fract(sin(dot(floor(p.xy*410.),vec2(12.9898,78.233)))*43758.5453);
    cor=vec3(.97,.95,.89)*(dif+.095) + vec3(.09)*largo + vec3(.027)*f;
    cor*=mix(.64,1.,sombra(p+n*.018,key,4.))*(.991+.018*granulo);
  }else{
    cor=vec3(.109,.246,.87)*dif+vec3(.12,.20,.43)*(.45*largo+.3*tira+f);
    cor*=mix(.42,1.,sombra(p+n*.018,key,4.));
  }
  return clamp(cor,0.,1.);
}
void main(){
  vec2 uv=2.*gl_FragCoord.xy/resolucao-1.;
  float aspecto=resolucao.x/resolucao.y;
  float yaw=cartoes>.5?-.34:angulo, elev=cartoes>.5?.36:.19;
  float roll=cartoes>.5?.065:.035;
  vec3 ro=10.8*vec3(sin(yaw)*cos(elev),sin(elev),cos(yaw)*cos(elev));
  vec3 dir=normalize(-ro),right=normalize(cross(dir,vec3(0.,1.,0.))),up=cross(right,dir);
  float plano=cartoes>.5?max(1.97,3.12/aspecto):max(.95,3.45/aspecto);
  vec2 vista=giro(roll)*(uv*vec2(aspecto,1.))*plano;
  vec3 rd=normalize(dir*10.8+right*vista.x+up*(vista.y-.10));
  vec2 faixa=caixa(ro,rd,cartoes>.5?vec3(2.45,1.75,.51):vec3(3.04,.56,.225));
  vec4 resultado=vec4(0.);
  if(faixa.x<faixa.y && faixa.y>0.){
    float t=max(faixa.x,0.); vec2 h;
    for(int i=0;i<90;i++){
      vec3 p=ro+rd*t; h=cena(p);
      if(h.x<.0014){
        resultado=vec4(superficie(p,normal(p),-rd,h.y),1.);break;
      }
      t+=max(.0015,h.x*.91);
      if(t>faixa.y+.002)break;
    }
  }
  if(resultado.a<.5){
    if(cartoes>.5){
      float t=(-.29-ro.z)/rd.z;
      vec3 p=ro+t*rd;
      vec3 l=normalize(vec3(-.70,.9,.95));
      float s=sombra(p,l,3.2),v=1.-smoothstep(.15,4.8,length(p.xy-vec2(-1.3,1.2)));
      vec3 bg=mix(vec3(.115,.204,.60),vec3(.253,.397,.89),v);
      resultado=vec4(bg*mix(.47,1.,s),1.);
    }else if(rd.y<-.001){
      float t=(-.555-ro.y)/rd.y;
      vec3 p=ro+t*rd;
      if(abs(p.x)<4.6&&abs(p.z)<2.4){
        float a=1.-sombra(p,normalize(vec3(-.45,1.4,.63)),3.4);
        float b=exp(-.98*p.z*p.z)*exp(-.17*p.x*p.x);
        float d=distancias(vec2(p.x,-.43)).x;
        float contato=exp(-p.z*p.z*14.)*(1.-smoothstep(-.05,.22,d));
        float alfa=.18*a+.09*b+.14*contato;
        alfa*=1.-smoothstep(1.35,2.4,abs(p.z));
        alfa*=1.-smoothstep(3.05,4.6,abs(p.x));
        resultado=vec4(.28,.265,.235,alfa);
      }
    }
  }
  gl_FragColor=resultado;
}
