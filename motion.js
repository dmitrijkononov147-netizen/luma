"use strict";
(() => {
  // Offline, self-contained browser preview. It never accesses the desktop,
  // Discord, installed software or anything beyond the existing website asset.
  const asset = new URL("assets/01-overview.png", document.currentScript.src).href;
  const mounted = new WeakMap();
  let serial = 0;
  const words = {
    ru: {
      tag:"ИНТЕРАКТИВНАЯ ДЕМОНСТРАЦИЯ", title:"Окно, которое чувствует движение.",
      desc:"Потяни окно за любую точку: края отстают, догоняют и мягко возвращаются на место — как в Luma.",
      tip:"Перетащи окно мышью или касанием. Клавишами со стрелками можно перемещать окно; пробел запускает колебание, Esc сбрасывает.",
      simple:"Включено уменьшение движения. Окно перемещается напрямую, без колебаний.",
      label:"Интерактивное окно Luma", reset:"Вернуть в центр", bounce:"Попробовать колебание",
      ready:"Готово к перемещению", restored:"Окно возвращено в центр", fail:"Не удалось загрузить демонстрацию.",
      note:"Это веб-демонстрация эффекта, а не управление окнами Windows."
    },
    en: {
      tag:"INTERACTIVE PREVIEW", title:"A window that feels movement.",
      desc:"Grab the window anywhere: its edges lag, catch up and settle naturally, just like in Luma.",
      tip:"Drag with a mouse or touch. Use arrow keys to move the window, Space to wobble and Esc to reset.",
      simple:"Reduced motion is enabled. The window moves directly, without spring effects.",
      label:"Interactive Luma window", reset:"Reset position", bounce:"Try wobble",
      ready:"Ready to move", restored:"Window returned to the center", fail:"The preview could not load.",
      note:"This is a web preview of the effect, not control of Windows desktop windows."
    }
  };
  const clamp = (x,a,b) => Math.max(a,Math.min(b,x));
  function basis(t) { const q=1-t; return [q*q*q,3*t*q*q,3*t*t*q,t*t*t]; }
  function weights(u,v) {
    const x=basis(u),y=basis(v),a=new Float64Array(16);
    for(let j=0;j<4;j++) for(let i=0;i<4;i++) a[j*4+i]=x[i]*y[j];
    return a;
  }
  function mesh(cols,rows) {
    const count=(cols+1)*(rows+1),uv=new Float32Array(count*2),position=new Float32Array(count*2),bs=[];
    const indices=new Uint16Array(cols*rows*6);
    let ni=0;
    for(let j=0;j<=rows;j++) for(let i=0;i<=cols;i++) {
      const z=j*(cols+1)+i,u=i/cols,v=j/rows;
      uv[z*2]=u;uv[z*2+1]=v;bs[z]=weights(u,v);
      if(i<cols&&j<rows) {
        const a=z,b=z+1,c=z+cols+1,d=c+1;
        indices.set([a,b,c,b,d,c],ni);ni+=6;
      }
    }
    return {uv,position,indices,bs,count};
  }

  // Independent control masses, nearest-neighbor springs with exact
  // weighted anchor projection. Texture is evaluated on a bicubic sheet.
  function createPhysics() {
    const q=new Float64Array(32),vel=new Float64Array(32),force=new Float64Array(32);
    let grip=null;
    function project(a) {
      if(!grip)return;
      let x=0,y=0,s=0;
      for(let i=0;i<16;i++){const w=grip[i];x+=a[i*2]*w;y+=a[i*2+1]*w;s+=w*w;}
      if(s<1e-9)return;
      for(let i=0;i<16;i++){const w=grip[i]/s;a[i*2]-=x*w;a[i*2+1]-=y*w;}
    }
    function bound(max) {
      let peak=0;
      for(let i=0;i<32;i+=2)peak=Math.max(peak,Math.hypot(q[i],q[i+1]));
      // Uniform scaling leaves the grip constraint exact, even at high speed.
      if(peak>max&&peak>0) {
        const k=max/peak;for(let i=0;i<32;i++){q[i]*=k;vel[i]*=k;}
      }
    }
    return {
      q,vel,
      pin(u,v){grip=weights(u,v);project(q);project(vel);},
      release(){grip=null;},
      zero(){q.fill(0);vel.fill(0);grip=null;},
      shift(dx,dy,max){for(let i=0;i<32;i+=2){q[i]-=dx;q[i+1]-=dy;}project(q);project(vel);bound(max);},
      kick(max){
        // A single gentle elastic impulse for keyboard-only users.
        for(let j=0;j<4;j++)for(let i=0;i<4;i++){
          const n=(j*4+i)*2,x=i/3-.5,y=j/3-.5;
          vel[n]+=(y*.78-x*.32)*max*13;
          vel[n+1]+=(-x*.8-y*.16)*max*12;
        }
      },
      step(dt,max,held){
        const k=1030,d=14,r=held?65:105;
        for(let i=0;i<16;i++) {
          const x=i%4,y=i>>2,n=i*2;
          for(let a=0;a<2;a++){
            const z=n+a,p=q[z];let sum=0;
            if(x>0)sum+=q[z-2]-p;if(x<3)sum+=q[z+2]-p;
            if(y>0)sum+=q[z-8]-p;if(y<3)sum+=q[z+8]-p;
            force[z]=k*sum-d*vel[z]-r*p;
          }
        }
        for(let i=0;i<32;i++){vel[i]+=force[i]*dt;q[i]+=vel[i]*dt;}
        project(q);project(vel);bound(max);
      },
      energy(){let p=0,v=0;for(let i=0;i<32;i+=2){p=Math.max(p,Math.hypot(q[i],q[i+1]));v=Math.max(v,Math.hypot(vel[i],vel[i+1]));}return {p,v};}
    };
  }
  function fillPositions(m,p,x,y,w,h) {
    for(let n=0;n<m.count;n++){
      const b=m.bs[n];let dx=0,dy=0;
      for(let i=0;i<16;i++){dx+=b[i]*p.q[i*2];dy+=b[i]*p.q[i*2+1];}
      m.position[n*2]=x+w*m.uv[n*2]+dx;
      m.position[n*2+1]=y+h*m.uv[n*2+1]+dy;
    }
  }
  function gpu(canvas,img) {
    const gl=canvas.getContext("webgl",{alpha:true,antialias:true,premultipliedAlpha:true,powerPreference:"low-power"});
    if(!gl)throw Error("WebGL unavailable");
    const m=mesh(24,16);
    function shader(type,src){
      const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);
      if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){gl.deleteShader(s);throw Error("Shader unavailable");}return s;
    }
    const vs=shader(gl.VERTEX_SHADER,
      "attribute vec2 pos;attribute vec2 uv;uniform vec2 viewport;varying vec2 tex;void main(){vec2 p=pos/viewport;gl_Position=vec4(p.x*2.0-1.0,1.0-p.y*2.0,0.0,1.0);tex=uv;}");
    const fs=shader(gl.FRAGMENT_SHADER,
      "precision mediump float;uniform sampler2D shot;varying vec2 tex;void main(){gl_FragColor=texture2D(shot,tex);}");
    const prog=gl.createProgram();gl.attachShader(prog,vs);gl.attachShader(prog,fs);gl.linkProgram(prog);
    if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error("Program unavailable");
    gl.useProgram(prog);
    const xy=gl.createBuffer(),uv=gl.createBuffer(),ix=gl.createBuffer(),tex=gl.createTexture();
    gl.bindBuffer(gl.ARRAY_BUFFER,uv);gl.bufferData(gl.ARRAY_BUFFER,m.uv,gl.STATIC_DRAW);
    const uvLoc=gl.getAttribLocation(prog,"uv");gl.enableVertexAttribArray(uvLoc);gl.vertexAttribPointer(uvLoc,2,gl.FLOAT,false,0,0);
    gl.bindBuffer(gl.ARRAY_BUFFER,xy);gl.bufferData(gl.ARRAY_BUFFER,m.position.byteLength,gl.DYNAMIC_DRAW);
    const xyLoc=gl.getAttribLocation(prog,"pos");gl.enableVertexAttribArray(xyLoc);gl.vertexAttribPointer(xyLoc,2,gl.FLOAT,false,0,0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ix);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,m.indices,gl.STATIC_DRAW);
    gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.uniform1i(gl.getUniformLocation(prog,"shot"),0);
    const view=gl.getUniformLocation(prog,"viewport");
    gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.clearColor(0,0,0,0);
    return {
      kind:"webgl",
      draw(W,H,p,x,y,w,h) {
        fillPositions(m,p,x,y,w,h);
        gl.viewport(0,0,canvas.width,canvas.height);gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform2f(view,W,H);gl.bindBuffer(gl.ARRAY_BUFFER,xy);
        gl.bufferSubData(gl.ARRAY_BUFFER,0,m.position);gl.drawElements(gl.TRIANGLES,m.indices.length,gl.UNSIGNED_SHORT,0);
      },
      destroy(){gl.deleteTexture(tex);gl.deleteBuffer(xy);gl.deleteBuffer(uv);gl.deleteBuffer(ix);gl.deleteProgram(prog);gl.deleteShader(vs);gl.deleteShader(fs);}
    };
  }
  function software(canvas,img) {
    // Lower-density affine triangles avoid a large number of Canvas2D clips
    // when hardware WebGL is unavailable. Neutral frames are a single blit.
    const ctx=canvas.getContext("2d",{alpha:true});if(!ctx)throw Error("Canvas unavailable");
    const m=mesh(8,6),iw=img.naturalWidth,ih=img.naturalHeight;
    function triangle(a,b,c,sx,sy) {
      const pp=m.position,uv=m.uv;
      const x0=pp[a*2],y0=pp[a*2+1],x1=pp[b*2],y1=pp[b*2+1],x2=pp[c*2],y2=pp[c*2+1];
      const u0=uv[a*2]*iw,v0=uv[a*2+1]*ih,u1=uv[b*2]*iw,v1=uv[b*2+1]*ih,u2=uv[c*2]*iw,v2=uv[c*2+1]*ih;
      const du1=u1-u0,dv1=v1-v0,du2=u2-u0,dv2=v2-v0,det=du1*dv2-du2*dv1;
      if(Math.abs(det)<1e-8)return;
      const ax=((x1-x0)*dv2-(x2-x0)*dv1)/det,cy=((x2-x0)*du1-(x1-x0)*du2)/det;
      const bx=((y1-y0)*dv2-(y2-y0)*dv1)/det,dy=((y2-y0)*du1-(y1-y0)*du2)/det;
      const tx=x0-ax*u0-cy*v0,ty=y0-bx*u0-dy*v0;
      const mx=(x0+x1+x2)/3,my=(y0+y1+y2)/3;
      const extend=(x,y)=>{const d=Math.max(1,Math.hypot(x-mx,y-my));return [x+(x-mx)*.38/d,y+(y-my)*.38/d];};
      ctx.save();ctx.setTransform(sx,0,0,sy,0,0);ctx.beginPath();
      ctx.moveTo(...extend(x0,y0));ctx.lineTo(...extend(x1,y1));ctx.lineTo(...extend(x2,y2));ctx.closePath();ctx.clip();
      ctx.setTransform(ax*sx,bx*sy,cy*sx,dy*sy,tx*sx,ty*sy);ctx.drawImage(img,0,0);ctx.restore();
    }
    return {kind:"canvas2d",draw(W,H,p,x,y,w,h){
      const sx=canvas.width/W,sy=canvas.height/H;ctx.setTransform(sx,0,0,sy,0,0);ctx.clearRect(0,0,W,H);
      if(p.energy().p<.09){ctx.drawImage(img,x,y,w,h);return;}
      fillPositions(m,p,x,y,w,h);
      for(let i=0;i<m.indices.length;i+=3)triangle(m.indices[i],m.indices[i+1],m.indices[i+2],sx,sy);
    },destroy(){}};
  }
  function mount(container,lang) {
    if(!container || typeof container.append!=="function")return ()=>{};
    mounted.get(container)?.();
    const t=words[lang==="en"?"en":"ru"],id="luma-demo-tip-"+(++serial);
    const root=document.createElement("div");root.className="luma-demo";root.dataset.motion="idle";
    root.innerHTML='<div class="luma-demo__header"><div><span class="luma-demo__eyebrow">'+t.tag+'</span><h2>'+t.title+'</h2><p>'+t.desc+'</p></div><div class="luma-demo__actions"><button type="button" data-luma-demo-bounce disabled>'+t.bounce+'</button><button type="button" data-luma-demo-reset disabled>'+t.reset+'</button></div></div><div class="luma-demo__stage"><img class="luma-demo__fallback" alt=""><canvas data-luma-demo-canvas aria-hidden="true"></canvas><div class="luma-demo__hit" data-luma-demo-hit tabindex="0" role="button" aria-label="'+t.label+'" aria-describedby="'+id+'"></div></div><p class="luma-demo__hint" id="'+id+'">'+t.tip+'</p><p class="luma-demo__note">'+t.note+'</p><span class="luma-demo__sr" role="status" aria-live="polite"></span>';
    container.append(root);
    const stage=root.querySelector(".luma-demo__stage"),hit=root.querySelector("[data-luma-demo-hit]");
    const resetButton=root.querySelector("[data-luma-demo-reset]"),bounceButton=root.querySelector("[data-luma-demo-bounce]");
    const hint=root.querySelector(".luma-demo__hint"),status=root.querySelector("[role=status]"),img=root.querySelector("img");
    let canvas=root.querySelector("canvas"),renderer=null,dead=false,ready=false;
    let W=0,H=0,w=0,h=0,x=0,y=0,raf=0,last=0,frame=0,activeSince=0,ptr=null,previous=null,gripU=.5,gripV=.05;
    const media=window.matchMedia("(prefers-reduced-motion: reduce)");let reduced=media.matches;
    const p=createPhysics();let cleanups=[];
    function listen(el,name,fn,opts){el.addEventListener(name,fn,opts);cleanups.push(()=>el.removeEventListener(name,fn,opts));}
    function limit(){return Math.max(12,Math.min(w*.16,h*.22,76));}
    function bounded(nx,ny) {
      const pad=Math.min(18,Math.max(5,w*.035));return [clamp(nx,pad,Math.max(pad,W-w-pad)),clamp(ny,pad,Math.max(pad,H-h-pad))];
    }
    function state(v){const value=reduced?"reduced":v;if(root.dataset.motion!==value)root.dataset.motion=value;}
    function draw() {
      if(dead||!ready||!W||!H)return;
      renderer.draw(W,H,p,x,y,w,h);
      hit.style.transform="translate3d("+x+"px,"+y+"px,0)";
      hit.style.width=w+"px";hit.style.height=h+"px";
      root.dataset.frame=String(++frame);root.dataset.strain=p.energy().p.toFixed(2);
      root.dataset.x=x.toFixed(1);root.dataset.y=y.toFixed(1);
    }
    function stopFrame(){if(raf)cancelAnimationFrame(raf);raf=0;last=0;activeSince=0;}
    function wake(){if(dead||!ready)return;if(!raf){last=performance.now();if(!activeSince)activeSince=last;raf=requestAnimationFrame(tick);}state("active");}
    function tick(now) {
      raf=0;if(dead||!ready)return;
      let dt=clamp((now-last)/1000,0,.05);last=now;
      if(!reduced)while(dt>1e-7){const delta=Math.min(dt,1/120);p.step(delta,limit(),ptr!==null);dt-=delta;}
      let e=p.energy();
      if(reduced||(e.p<.055&&e.v<.45)||(ptr===null&&now-activeSince>1600)){
        p.zero();activeSince=0;last=0;draw();state("idle");return;
      }
      draw();raf=requestAnimationFrame(tick);state("active");
    }
    function center(announce=false) {
      stopFrame();p.zero();[x,y]=bounded((W-w)/2,(H-h)/2);draw();state("idle");
      if(announce)status.textContent=t.restored;
    }
    function release() {
      if(ptr===null)return;const old=ptr;ptr=null;previous=null;
      root.dataset.dragging="false";hit.classList.remove("is-dragging");p.release();activeSince=performance.now();
      try{if(hit.hasPointerCapture(old))hit.releasePointerCapture(old);}catch{}
      if(ready&&!reduced&&p.energy().p>.05)wake();else{p.zero();draw();state("idle");}
    }
    function resize() {
      const r=stage.getBoundingClientRect();if(r.width<2||r.height<2)return;
      const nextW=Math.round(r.width),nextH=Math.round(r.height);
      if(nextW===W&&nextH===H)return;
      release();stopFrame();p.zero();W=nextW;H=nextH;
      const aspect=img.naturalWidth&&img.naturalHeight?img.naturalWidth/img.naturalHeight:1120/790;
      w=Math.max(1,Math.min(W*.73,H*.73*aspect,740));h=w/aspect;
      [x,y]=bounded((W-w)/2,(H-h)/2);
      const ratio=Math.min(window.devicePixelRatio||1,1.65,Math.sqrt(1_750_000/(W*H)));
      canvas.width=Math.max(1,Math.round(W*ratio));canvas.height=Math.max(1,Math.round(H*ratio));
      draw();state("idle");
    }
    function moveBy(dx,dy) {
      if(!ready)return;
      const [nx,ny]=bounded(x+dx,y+dy);const ax=nx-x,ay=ny-y;
      if(Math.abs(ax)+Math.abs(ay)<1e-5)return;
      x=nx;y=ny;activeSince=performance.now();
      if(!reduced){p.shift(ax,ay,limit());wake();}
      else{p.zero();wake();}
    }
    function coordinates(e){const r=stage.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top];}
    listen(hit,"pointerdown",e=>{
      if(!ready||ptr!==null||e.button!==0)return;
      e.preventDefault();const at=coordinates(e);ptr=e.pointerId;previous=at;
      hit.focus({preventScroll:true});try{hit.setPointerCapture(ptr);}catch{}
      root.dataset.dragging="true";hit.classList.add("is-dragging");
      gripU=clamp((at[0]-x)/w,0,1);gripV=clamp((at[1]-y)/h,0,1);p.pin(gripU,gripV);activeSince=performance.now();state("active");
    });
    listen(hit,"pointermove",e=>{
      if(e.pointerId!==ptr||!previous)return;
      const at=coordinates(e),dx=at[0]-previous[0],dy=at[1]-previous[1];previous=at;
      if(!reduced)p.pin(gripU,gripV);
      moveBy(dx,dy);
    });
    ["pointerup","pointercancel","lostpointercapture"].forEach(event=>listen(hit,event,e=>{if(e.pointerId===ptr)release();}));
    function bounce() {
      if(!ready||reduced)return;
      release();p.release();p.kick(limit());activeSince=performance.now();wake();
    }
    listen(hit,"keydown",e=>{
      const step=e.shiftKey?32:17,dir={ArrowLeft:[-step,0],ArrowRight:[step,0],ArrowUp:[0,-step],ArrowDown:[0,step]}[e.key];
      if(dir){e.preventDefault();if(!ready)return;release();p.pin(.48,.08);moveBy(...dir);p.release();}
      else if(e.key===" "||e.key==="Enter"){e.preventDefault();bounce();}
      else if(e.key==="Escape"||e.key==="Home"){e.preventDefault();release();center(true);}
    });
    listen(resetButton,"click",()=>{release();center(true);});
    listen(bounceButton,"click",bounce);
    function preference() {
      reduced=media.matches;release();stopFrame();p.zero();hint.textContent=reduced?t.simple:t.tip;
      bounceButton.disabled=!ready||reduced;draw();state("idle");
    }
    if(media.addEventListener)listen(media,"change",preference);
    else if(media.addListener){media.addListener(preference);cleanups.push(()=>media.removeListener(preference));}
    listen(window,"blur",()=>{release();stopFrame();p.zero();draw();state("idle");});
    listen(document,"visibilitychange",()=>{if(document.hidden){release();stopFrame();p.zero();draw();state("idle");}});
    const observer=typeof ResizeObserver==="function"?new ResizeObserver(resize):null;
    if(observer)observer.observe(stage);else listen(window,"resize",resize);
    function replaceCanvas(){
      const replacement=canvas.cloneNode(false);canvas.replaceWith(replacement);canvas=replacement;
    }
    function use2d(){
      try{renderer?.destroy();}catch{}
      renderer=null;replaceCanvas();renderer=software(canvas,img);root.dataset.renderer=renderer.kind;
    }
    function loaded(){
      if(dead||ready)return;
      try {
        try{renderer=gpu(canvas,img);}catch{use2d();}
        root.dataset.renderer=renderer.kind;ready=true;
        listen(canvas,"webglcontextlost",e=>{
          e.preventDefault();if(dead||renderer?.kind!=="webgl")return;
          try{use2d();W=H=0;resize();}catch{ready=false;stopFrame();root.classList.remove("is-ready");hit.tabIndex=-1;resetButton.disabled=bounceButton.disabled=true;hint.textContent=t.fail;status.textContent=t.fail;}
        });
        W=H=0;resize();root.classList.add("is-ready");
        resetButton.disabled=false;bounceButton.disabled=reduced;hit.tabIndex=0;status.textContent=t.ready;
        preference();
      }catch{root.classList.remove("is-ready");hit.tabIndex=-1;status.textContent=t.fail;}
    }
    hit.tabIndex=-1;
    img.onload=loaded;img.onerror=()=>{if(!dead){hit.tabIndex=-1;hint.textContent=t.fail;status.textContent=t.fail;}};
    img.src=asset;if(img.complete&&img.naturalWidth)loaded();
    state("idle");hint.textContent=reduced?t.simple:t.tip;
    function dispose(){
      if(dead)return;release();dead=true;stopFrame();observer?.disconnect();img.onload=img.onerror=null;
      for(const fn of cleanups.splice(0))fn();
      try{renderer?.destroy();}catch{}
      try{if(renderer?.kind==="webgl")canvas.getContext("webgl")?.getExtension("WEBGL_lose_context")?.loseContext();}catch{}
      renderer=null;root.remove();if(mounted.get(container)===dispose)mounted.delete(container);
    }
    mounted.set(container,dispose);return dispose;
  }
  window.LUMA_DEMO=Object.freeze({mount});
})();
