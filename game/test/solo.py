import sys,time,os,http.server,threading,functools
from playwright.sync_api import sync_playwright
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory='play'));threading.Thread(target=srv.serve_forever,daemon=True).start()
A=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
name,w,h,mob=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]=='m'
only=set((sys.argv[5] if len(sys.argv)>5 else '').split(','));sh=lambda n:g.screenshot(path=f'/tmp/s/{name}_{n}.png')
with sync_playwright() as p:
    b=p.chromium.launch(args=A);c=b.new_context(viewport={'width':w,'height':h},device_scale_factor=1,has_touch=mob,is_mobile=mob);g=c.new_page();err=[]
    g.on('pageerror',lambda e:(err.append('PE '+str(e)[:500]),print('PAGE ERROR',str(e)[:500],flush=True)));g.on('console',lambda m:err.append(m.text[:400]) if m.type=='error' else None)
    g.goto(f'http://127.0.0.1:{srv.server_port}/');g.wait_for_timeout(1500);sh('home');g.click('#h4');g.wait_for_timeout(500);sh('rules');g.click('.sheet [data-x]')
    g.click('#h3');g.fill('#nm','Steven');g.click('[data-l="0"]');g.wait_for_timeout(300);sh('setup');g.click('#go');g.wait_for_selector('#brk',timeout=60000);g.evaluate("()=>{PENN.scale=.5}");g.wait_for_timeout(1200);sh('env')
    for n in range(4):
        g.wait_for_selector('#brk',timeout=90000);
        g.click('#brk',force=True);g.wait_for_timeout(700);sh(f'letter{n}');imp=g.evaluate('PENN.V.imp');g.click('#rd');g.wait_for_function("PENN.V.ph=='walk'");g.wait_for_timeout(2000 if n==0 else 3600);sh(f'walk{n}a')
        # walk me with the real core: jump along, hold at each stop
        g.evaluate("()=>{const G=PENN.room.game;window.__l=[...(PENN.V.place!=null?[PENN.V.place]:[]),...PENN.V.list]}")
        for q in range(3 if n<2 else 1):
            g.evaluate("""async q=>{const k=window.__l[q];if(k==null)return;const m=PENN.me,G=PENN.room.game,P=G.players[0];const PL=PENN.PL[k];const go=(x,z)=>{m.x=x;m.z=z;P.x=x;P.z=z};go(PL.x+1,PL.z+(PL.z>5?-2.4:2.4));m.y=Math.atan2(-1,PL.z>5?2:-2);PENN.setYaw(m.y);}""",q);g.wait_for_timeout(1400)
            if q<2:sh(f'at{n}{q}')
            g.keyboard.down('Space');g.wait_for_timeout(900);
            if q==0 and n==0:sh('hold')
            g.wait_for_timeout(1700);g.keyboard.up('Space');g.wait_for_timeout(300)
            if q==0:sh(f'stop{n}')
        if n==0:
            g.click('#mapb');g.wait_for_timeout(900);sh('map');g.click('.sheet [data-x]');g.keyboard.down('KeyW');g.wait_for_timeout(900);g.keyboard.up('KeyW');g.keyboard.press('KeyT');g.wait_for_timeout(250);sh('toast')
        g.evaluate("()=>{PENN.room.game.t=1}");g.wait_for_selector('#qf',timeout=30000);g.wait_for_timeout(500);sh(f'q{n}');
        if n%2:g.fill('#qa','I walked in and everyone was already there');g.click('#qs')
        else:g.click('[data-o="0"]')
        g.wait_for_selector('.court',timeout=40000);g.wait_for_timeout(16000 if n==0 else 1200);sh(f'vote{n}')
        if imp:g.click('[data-g=pl]');g.wait_for_timeout(200);sh(f'votepl{n}');g.click('#pls button:nth-child(3)')
        else:g.click('.an:not([aria-disabled]):nth-child(3)')
        if n==0 and mob:g.click('[data-tab=talk]');g.wait_for_timeout(200);sh('talk')
        if n==0:
            g.fill('#ci','It was not me <i>obviously</i>');g.press('#ci','Enter');g.wait_for_timeout(300)
        g.click('#vb');g.wait_for_function("PENN.V.ph=='reveal'",timeout=100000);g.wait_for_timeout(1900);sh(f'r{n}a');g.wait_for_timeout(2600);sh(f'r{n}b');g.wait_for_function("document.querySelector('#rm')",timeout=60000);g.wait_for_timeout(3000);sh(f'r{n}c');g.wait_for_selector('#nx',timeout=60000);g.wait_for_timeout(500);sh(f'r{n}d');g.click('#nx');print('night',n,'imp' if imp else 'student',err[:3],flush=True)
    g.wait_for_selector('.book',timeout=30000);g.wait_for_timeout(2500);sh('book')
    with g.expect_download(timeout=20000) as d:g.click('#yb')
    d.value.save_as(f'/tmp/s/{name}_yearbook.png');print('overflow',g.evaluate('document.documentElement.scrollWidth>innerWidth'),'errors',err[:6])
