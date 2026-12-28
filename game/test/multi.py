import sys,time,subprocess,http.server,threading,functools,os
from playwright.sync_api import sync_playwright
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory='play'));threading.Thread(target=srv.serve_forever,daemon=True).start()
ps=subprocess.Popen(['node','game/node_modules/peer/dist/bin/peerjs.js','--port','9017','--host','127.0.0.1'],stdout=subprocess.DEVNULL);import atexit;atexit.register(ps.terminate);time.sleep(1.5)
U=f'http://127.0.0.1:{srv.server_port}/?peer=127.0.0.1:9017'+('&nodirect=1&relay=ws://127.0.0.1:9018' if os.environ.get('RELAY') else '');A=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-features=WebRtcHideLocalIpsWithMdns']
def ok(c,m):
    print(('ok   ' if c else 'FAIL ')+m,flush=True)
    if not c:raise SystemExit(1)
with sync_playwright() as p:
    b=p.chromium.launch(args=A);err=[]
    def page(w,h,m=False):
        c=b.new_context(viewport={'width':w,'height':h},has_touch=m,is_mobile=m);g=c.new_page();g.on('pageerror',lambda e:(err.append(str(e)[:300]),print('PAGE ERROR',str(e)[:400],flush=True)));return g
    def fill(g,n,l,code=None):
        if code:g.fill('#cd',code)
        g.fill('#nm',n);g.click(f'[data-l="{l}"]');g.click('#go')
    def fast(g):g.evaluate("()=>{PENN.scale=.2}")
    h=page(1100,720);h.goto(U);h.wait_for_timeout(900);h.click('#h1');fill(h,'Steven',0);h.wait_for_selector('.code',timeout=60000);code=h.inner_text('.code');fast(h);ok(len(code)==4,'host opens room '+code)
    g=page(390,780,True);g.goto(U);g.wait_for_timeout(600);g.click('#h2');fill(g,'Nobody',1,'ZZZZ');g.wait_for_function("document.querySelector('#er').textContent.length>5",timeout=40000);ok('No room' in g.inner_text('#er'),'wrong code: '+g.inner_text('#er'))
    g.fill('#cd',code);g.fill('#nm','Emmi');g.click('#go');g.wait_for_selector('.lobby',timeout=60000);fast(g);ok(True,'guest joined by typing the code')
    k=page(390,780,True);k.goto(U+'#'+code);k.wait_for_selector('#cd',timeout=20000);ok(k.input_value('#cd')==code,'invite link fills in the code');k.fill('#nm','steven');k.click('[data-l="0"]');k.click('#go');k.wait_for_selector('.lobby',timeout=60000);fast(k);h.wait_for_timeout(500)
    P=h.evaluate("PENN.V.players.map(p=>p.name+':'+p.look)");print(P);ok(len(P)==3 and len(set(x.split(':')[1] for x in P))==3 and len(set(x.split(':')[0].lower() for x in P))==3,'duplicate name and look sorted out')
    h.click('#ab');h.click('#ab');h.wait_for_timeout(700);h.screenshot(path='/tmp/s/lob_d.png');g.screenshot(path='/tmp/s/lob_m.png')
    # lobby movement reaches the others
    x0=g.evaluate("PENN.crowd[0].x");h.click('#fo');h.keyboard.down('KeyW');h.wait_for_timeout(1500);h.keyboard.up('KeyW');g.wait_for_timeout(900);x1=g.evaluate("PENN.crowd[0].x");hx=h.evaluate("PENN.me.x");ok(abs(x1-x0)>2 and abs(x1-hx)<1.5,f'guest sees host walk ({x0:.1f} to {x1:.1f}, host at {hx:.1f})');h.screenshot(path='/tmp/s/lob_walk.png');h.click('#fo')
    h.click('#st');pp=[h,g,k]
    for n in range(int(sys.argv[1]) if len(sys.argv)>1 else 4):
        for q in pp:q.wait_for_selector('#brk',timeout=60000);q.click('#brk',force=True)
        V=[q.evaluate("({i:PENN.V.imp,p:PENN.V.place})") for q in pp]
        for q in pp:q.click('#rd')
        for q in pp:q.wait_for_function("PENN.V.ph=='walk'",timeout=40000)
        if n==0:
            js=g.evaluate("JSON.stringify(PENN.V)");ok('"imps"' not in js and '"wrong"' not in js,'guest is never sent the secret')
            # stop: put emmi on a landmark via the host and hold on her own device
            h.evaluate("()=>{const p=PENN.room.game.players[1],q=PENN.PL[PENN.room.game.players[1].list[0]];p.x=q.x;p.z=q.z}");kk=g.evaluate("()=>{const q=PENN.PL[PENN.V.list[0]];PENN.me.x=q.x;PENN.me.z=q.z;return PENN.V.list[0]}");g.wait_for_selector('#do:not([hidden])',timeout=9000);bb=g.locator('#do').bounding_box();g.evaluate("()=>{const b=document.getElementById('do');b.dispatchEvent(new PointerEvent('pointerdown',{pointerId:1,bubbles:true}))}");g.wait_for_function("k=>PENN.V.done.includes(k)",arg=kk,timeout=15000);ok(True,'guest holds the button and the stop counts')
            # guest drops out mid-walk and returns to the same seat
            gu=g.url;g.goto('about:blank')
            ok(h.evaluate("()=>new Promise(r=>{let n=0;const i=setInterval(()=>{if(!PENN.V.players[1].on||n++>60){clearInterval(i);r(!PENN.V.players[1].on)}},200)})"),'host notices the drop, a computer takes over')
            g.goto(gu);g.wait_for_function("window.PENN&&PENN.V&&PENN.V.ph",timeout=60000);fast(g);ok(g.evaluate("PENN.V.me")==1 and g.evaluate("PENN.V.players[1].name")=='Emmi','reload returns to the same seat')
        h.evaluate("()=>{PENN.room.game.t=.6}")
        for q in pp:q.wait_for_selector('#qf',timeout=60000)
        g.fill('#qa','<img src=x onerror=alert(1)>');g.click('#qs');h.click('[data-o="1"]');k.click('[data-o="2"]')
        for q in pp:q.wait_for_selector('.court',timeout=60000)
        if n==0:ok(h.locator('.an img[src=x]').count()==0,'typed markup stays text');k.click('[data-tab=talk]');k.fill('#ci','it was Emmi');k.press('#ci','Enter');h.wait_for_function("PENN.V.chat.some(c=>c.s=='it was Emmi')",timeout=9000);ok(True,'chat arrives');k.click('[data-tab=room]')
        for i,q in enumerate(pp):
            if V[i]['i']:q.click('[data-g=pl]');q.click('#pls button:nth-child(2)')
            else:q.click('.an:not([aria-disabled]) >> nth=0')
            q.click('#vb')
        for q in pp:q.wait_for_function("PENN.V.ph=='reveal'",timeout=120000)
        R=[q.evaluate("JSON.stringify([PENN.V.res.place,PENN.V.res.imps,PENN.V.res.delta])") for q in pp];ok(R[0]==R[1]==R[2],f'night {n+1}: same result on three screens '+R[0])
        for q in pp:q.wait_for_selector('#nx',timeout=90000);q.click('#nx')
    if len(sys.argv)>1:h.evaluate('()=>{const G=PENN.room.game;G.night=3;G.next()}')
    for q in pp:q.wait_for_selector('.book',timeout=60000)
    ok(True,'three yearbooks');h.click('#ag');g.wait_for_selector('.lobby',timeout=20000);ok(True,'back to the lobby for another game')
    # host reloads and reopens the same room; guests find it again
    h.wait_for_timeout(2500);h.reload();h.wait_for_selector('.code',timeout=60000);g.wait_for_function("PENN.S&&PENN.V.players.length>=3",timeout=5000);h.wait_for_function("PENN.V.players.filter(p=>p.on&&!p.bot).length==3",timeout=60000);ok(h.inner_text('.code')==code,'same code, guests reconnected by themselves')
    k.click('#menub');k.click('#m4');h.wait_for_function("PENN.V.players.length==4",timeout=15000);ok(True,'leaving frees the seat')
    h.click('#menub');h.click('#m4');g.wait_for_selector('#home:not([hidden]) .err',timeout=20000);ok('ended' in g.inner_text('.err'),'guests are told: '+g.inner_text('.err'));print('errors',err)
