# Before Doomsday (series 2, replaced "So You're a Cat" on 2026-12-23)
Text + motion Shorts (HyperFrames), funny tone but every tip is real and sourced. One folder per tip: ddNN/. Copy dd01 as the template.
Voice (run inside ddNN/):
python3 -c "import json,sys,numpy as np,soundfile as sf;sys.path.insert(0,'../../engine');import make;k=make.kokoro();L=json.load(open('lines.json'));b=[np.zeros(6000)];t=0.25;tl=[]
for x,g in L:
 a,_=k.create(x,voice='am_adam',speed=1.12,lang='en-us');a=make.clean(a);d=len(a)/24000;tl.append({'text':x,'start':round(t,3),'end':round(t+d,3)});b+=[a,np.zeros(int(g*24000))];t+=d+g
sf.write('assets/voice.wav',np.concatenate(b),24000);json.dump(tl,open('timeline.json','w'),indent=1)"
