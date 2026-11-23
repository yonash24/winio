# Procedural upbeat synth-pop loop (royalty-free: generated from scratch). 120 BPM, 20s.
import numpy as np, wave
SR=44100; BPM=120; DUR=20.0
N=int(SR*DUR); t=np.arange(N)/SR
beat=60/BPM; rng=np.random.default_rng(7)
out=np.zeros(N)
def add(buf,start,sig,g=1.0):
    i=int(start*SR); j=min(N,i+len(sig))
    if i<N: buf[i:j]+=sig[:j-i]*g
def env(n,a=0.005,d=0.2):
    x=np.arange(n)/SR; return np.minimum(x/a,1)*np.exp(-x/d)
def lp(x,k):  # one-pole lowpass
    y=np.zeros_like(x); s=0
    for i,v in enumerate(x): s+=k*(v-s); y[i]=s
    return y
def midi(m): return 440*2**((m-69)/12)
def saw(f,n): x=np.arange(n)/SR; return 2*((x*f)%1)-1
kick_t=np.arange(int(.35*SR))/SR
kick=np.sin(2*np.pi*(45*kick_t+ 90*(1-np.exp(-kick_t*30))/30))*np.exp(-kick_t*9)
clap=rng.standard_normal(int(.2*SR))*env(int(.2*SR),.001,.05)
hat=np.diff(rng.standard_normal(int(.08*SR)+1))*env(int(.08*SR),.001,.02)
side=np.ones(N)
drums=np.zeros(N); bass=np.zeros(N); pad=np.zeros(N); arp=np.zeros(N)
chords=[(57,60,64),(53,57,60),(48,52,55),(55,59,62)]  # Am F C G
roots=[45,41,36,43]
nbeats=int(DUR/beat)
for b in range(nbeats):
    ti=b*beat; bar=b//4; ch=bar%4
    if bar>=1 or True:
        add(drums,ti,kick,1.0)
        i=int(ti*SR); side[i:i+int(.25*SR)]*=np.linspace(.25,1,min(int(.25*SR),N-i))
    if b%2==1: add(drums,ti,clap,.45)
    for h in (0.5,): add(drums,ti+h*beat,hat,.35)
    if b>=4: add(drums,ti,hat,.12)
for s in range(int(DUR/(beat/2))):  # 8th-note bass
    ti=s*beat/2; ch=(int(ti/beat)//4)%4
    f=midi(roots[ch]+(12 if s%4==3 else 0)); n=int(beat/2*SR)
    add(bass,ti,lp(saw(f,n),.06)*env(n,.005,.25),.55)
for bar in range(int(DUR/(beat*4))):
    ti=bar*beat*4; n=int(beat*4*SR)
    for m in chords[bar%4]:
        x=sum(saw(midi(m)*(1+d),n) for d in (-.004,0,.004))/3
        pad[int(ti*SR):int(ti*SR)+n]+=lp(x,.03)*np.minimum(np.arange(n)/SR/.3,1)*.18
pat=[0,2,1,2,0,2,1,2]
for s in range(int(DUR/(beat/2))):
    if s<8: continue
    ti=s*beat/2; ch=(int(ti/beat)//4)%4; m=chords[ch][pat[s%8]]+12
    n=int(.3*SR); x=(np.sign(np.sin(2*np.pi*midi(m)*np.arange(n)/SR))+saw(midi(m),n))/2
    add(arp,ti,lp(x,.25)*env(n,.002,.12),.22)
mix=drums*.9+(bass+pad)*side+arp*(0.6+0.4*side)
mix[:int(0.5*SR)]*=np.linspace(0,1,int(0.5*SR))
mix[-int(1.5*SR):]*=np.linspace(1,0,int(1.5*SR))
mix=np.tanh(mix*1.3)/np.tanh(1.3)*0.85
pcm=(mix*32767).astype(np.int16)
w=wave.open('public/music.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes()); w.close()
