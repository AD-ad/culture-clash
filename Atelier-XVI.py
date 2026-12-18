import bpy,math
from math import sin,cos,pi
names="Atlas Bastion Koda Rune Nova Orbe Hex Selene Raze Rush Vega Echo Pico Nox Kits Mako Mix Lyra Jazz Onyx".split()
# main, accent, face, hair, coat
swatches="""4384af ffd470 76cede 31485a 235098
864528 ffa43b ae5c33 572e30 533139
38aba9 f5c376 fff4de 342937 406985
799641 e5ffa4 c19356 654035 335248
d33482 ffe176 985230 ff978c 472162
5360d8 7affff 84c4ff 263193 5656d9
593189 ffac50 ffc693 291a44 25113f
5c80cc fde096 e3efff cad8fc 7e4caa
c42d3c ffd652 eaa56e 252137 38192c
ed6335 fff37a f8ca4d d74d27 784030
20655e 9de87d 79402b 1c2231 134345
324475 5df7fe f6ede1 374488 1e1b40
cc4244 fff6b0 ffe1aa ff643a 54783a
483576 72f7ec 443458 211835 291947
ee7333 fff3c8 f58334 a63828 932b32
3184ac 71ffd8 548eb0 226892 145382
e93695 fff86a 7ad466 3f8755 6743cd
7435a1 55efe6 fdbe90 30bbba 553881
c08234 ffd371 8e4b32 3a1c24 423270
38304e f53e69 403658 322444 241a39""".splitlines()
data=[]
for i in range(24):
 parts=[]
 def b(x,y,z,w,h,d,m=0,a=0,k=0,j=1):parts.append([j,x,y,z,w,h,d,m,a,k])
 def c(*args,**kw):b(*args,**kw,k=1)
 def q(*args,**kw):b(*args,**kw,k=2)
 S=(-1,1)
 if i<20:
  # pigment slots 0 main 1 shade 2 ink 3 accent 4 ivory 5 gold 6 ice 7 pink 8 violet 9 skin 10 hair 11 jacket
  w=[16,16,15,14,12,16,12,13,13,14,12,14,13,14,14,16,16,12,13,14][i]
  heavy=i in [0,1,2,3,15]
  robe=i in [3,4,5,6,7,17]
  b(0,3.8,0,13 if heavy else 10,10,9,11,j=0)
  if robe:c(0,3,0,14,16,12,0,j=0)
  b(0,7,0,14 if heavy else 11,3,10,0,j=0)
  q(0,6.6,5,3,4,2,3,j=0)
  if i in (0,3,11):q(0,5,0,w*1.35,16,15,9);b(0,5,0,w,10,10,9,k=3)
  else:b(0,5,0,w,12 if i!=16 else 9,12,9)
  eyes=2
  if i in [4,6,8,10,17,18]:
   b(0,7,-2,15,14,12,10)
   for s in S:
    b(s*5,9,2,5,6,7,10,s*.65)
    b(s*5.7,4,0,3,10,5,10,s*.14)
    b(s*3,6,5.4,2.4,.65,1,10,s*(.36 if i in [8,10] else -.16))
    b(s*3.6,3,4.7,2,.75,1,7)
   b(0,2.4,5.6,2,.54,1,10)
  if i==0:
   b(0,5,5,14,4,2,2,k=3);eyes=6
   for s in S:q(s*7,10,0,5,13,5,3,-s*.55);q(s*7,1,1,4,8,6,0)
   q(0,10,5,4,6,2,3)
   b(-2,-1,3,8,10,3,0,j=4);q(-2,-1,5,5,7,2,3,j=4)
  if i==1:
   for s in S:
    b(6*s,9,0,6,6,4,10);b(6*s,9,1,4,4,3,7)
    b(3*s,7,5,4,1,1,10,s*.32)
   b(0,2,5,8,6,5,4);b(0,3,7,4,2.5,2,2)
   for s in S:b(s*2,1,7,2,.6,1,10,s*.34)
  if i==2:
   for s in S:b(s*5.5,10,0,5,5,4,2);b(s*3,5,4.8,5,6,2.6,2,s*.47)
   eyes=4;b(0,3,6,2,1.5,1,2);b(0,0,0,16,3,13,0);b(-6,-3,4,3,8,2,0,-.35)
  if i==3:
   for s in S:
    b(s*6,10,0,2,11,2,10,-s*.28);b(s*8,13,0,6,4,4,0)
    b(s*5,10,2,7,5,6,0)
   b(0,1,6,4,1,1,10);q(0,9,5,3,5,3,3)
  if i==4:
   for j in range(9):b(6*cos(j*.7),9+3*sin(j*.7),-2,7,7,7,10)
   for s in S:q(7*s,10,0,4,10,3,3,-s*.52)
   q(0,9,5.8,3,5,2,5)
  if i==5:
   b(0,5,5,10,10,5,4);b(0,5,7,6,6,3,8);b(0,5,8,3,5,2,2);b(-1,6,9,1.6,1.6,1,4)
   for j in range(9):q(10*cos(j*.698),5+10*sin(j*.698),-2,2,4,2,3,j*.698-1.57)
  if i==6:
   b(0,10,0,24,2,18,0);c(0,14,0,15,11,13,0,.2);b(0,11,0,14,2,13,3);c(-3,18,0,7,6,7,11,1)
   b(2,0,1,1,19,1,5,j=5);q(2,10,1,4,7,4,8,j=5)
  if i==7:
   for s in S:b(s*4,13,0,4,13,4,9,-s*.23);b(s*4,13,1,2.4,10,3,7,-s*.23)
   b(0,3,6,2,1,1,7);q(0,9,5,3,5,2,5)
  if i==8:
   b(0,0,0,16,7,14,0);b(0,8,0,15,2,13,0);b(0,13,-2,7,7,8,10)
   b(2,2,0,1.8,18,1,4,-.23,j=5);b(1,-2,0,7,1,3,5,-.23,j=5)
  if i==9:
   for s in S:c(s*5,10,0,6,8,6,10,-s*.57);b(s*4,7,4,5,1,2,2,s*.33)
   b(0,3,5,8,4,7,10);b(0,2,6,6,3,5,5)
   for j in range(3):q(0,10,-j*3,3,9-j,5,0)
  if i==10:
   for s in S:c(s*6,5,0,4,8,4,9,-s*1.14);b(s*6,2,2,2,4,2,5)
   b(0,10,0,17,6,14,0);q(0,9,7,3,5,2,3);b(-6,13,0,3,10,3,3,.65)
   for j in range(6):b(6,-j*2,-3,4,4,4,10 if j%2==0 else 0)
  if i==11:
   b(0,5,5,13,6,4,2);eyes=6
   for s in S:q(7*s,6,0,4,10,5,3,-s*.38)
   b(0,2,5,7,4,4,10)
  if i==12:
   b(0,9,0,21,11,18,0)
   for x,y,z in [(0,13,4),(6,11,5),(-6,11,5),(0,10,8)]:b(x,y,z,4,3,3,4)
   b(0,2,6,2,1,1,7)
  if i in [13,14,19]:
   for s in S:
    c(s*5,10,0,7,10,7,9,-s*.29);c(s*5,10,2,4,7,5,7,-s*.29)
    b(s*2,2.5,5,5,4,3,4 if i==14 else 10)
    if i==14:b(s*5,4,4,4,1,2,4,s*.39)
   b(0,3,6.6,2,1.5,1.4,2 if i==14 else 7)
   if i!=14:eyes=3
   if i==19:b(0,9,0,21,1.6,18,2);b(0,12,0,14,7,13,2,k=3);b(0,10,0,14.4,2,13.3,3,k=3)
   for j in range(5):b(5+j*1.1,-3+j*2,-1-j,4,5,4,4 if i==14 and j==4 else 9,-.35,j=10)
  if i==15:
   c(0,12,-2,7,10,6,0,.32);b(0,3,3,14,6,10,4);b(0,3,7,9,3,2,2)
   for j in range(5):c(j*1.6-3.2,3.4,8,1.45,2,1,4,3.14)
   for s in S:c(s*8,4,0,5,8,5,0,-s*1.74)
  if i==16:
   for s in S:b(4*s,9,2,6,6,6,9);b(4*s,9,4,4,4,3,4);b(s*8,5,0,4,7,7,0)
   b(0,4,5,10,1,2,10)
   for a in range(-4,5):b(8*sin(a*.33),5+8*cos(a*.33),0,3,2,3,11)
  if i==17:
   for s in S:
    b(7*s,8,-2,7,7,7,10);b(7*s,1,-4,5,15,6,10,-s*.23);q(s*7,7,2,3,6,2,5)
   b(-3,9,5,8,3,4,10,.4)
  if i==18:
   b(0,10,0,17,7,14,10);b(0,11,3,17,2,13,0,.17)
   for s in S:b(s*3,5,5,6,5,3,2);b(s*3,6,6.4,3,1,1,5,.25)
   b(0,5,6,4,1,1,5);b(0,-1,4,10,4,4,3,1.57,j=5);c(0,-1,7,7,6,6,5,-1.57,j=5)
  if i not in [5,18]:
   for s in S:
    x=4 if i in [15,16] else 2.8
    y=9 if i==16 else 5
    z=7 if i==11 else 6.1 if i in [0,2] else 5.55
    b(x*s,y,z,2.15,3 if i!=11 else 1.4,1.5,eyes)
    b(x*s-.35,y+.65,z+.64,.8,.82,.6,4)
  for s in S:
   b(0,-2,0,5 if heavy else 4,5,5,9 if i in [1,9,13,14,15,16] else 0,j=4 if s<0 else 5)
 else:
  # orbital astrolabe, basalt shrine, street kiosk and giant reef
  if i==20:
   for j in range(16):
    a=j*pi/8;b(7*sin(a),8+7*cos(a),0,2.65,.85,1.4,3 if j%4 else 4,-a,k=3)
   q(0,8,0,7,13,7,0);q(0,8,0,10,5,9,6)
  if i==21:
   for s in S:q(4*s,6,0,5,16,6,1,-s*.33);q(s*4,7,2,1,13,1,3,-s*.33)
   for j in range(3):q(0,5+j*4,0,7-j*2,10,6,3 if j!=2 else 4)
  if i==22:
   for j in range(5):b(0,j*1.6,0,9-j*.35,2,8-j*.35,0 if j%2 else 1,k=3)
   b(0,9,0,7,5,7,3,k=3);c(0,14,0,13,6,13,0);b(0,17,0,2,2,2,5)
   for s in S:b(s*3,9,3,1,6,1,1,k=3)
  if i==23:
   for j in range(-3,4):b(j*2,6-abs(j),0,3.1,13-abs(j)*1.5,3,3 if j%2 else 0,-j*.3)
   b(0,1,2,6,6,6,4)
 data.append(parts)

from mathutils import Vector
mats={}
for i,parts in enumerate(data):
 w=(swatches[i] if i<20 else "7961eb ffc644 fce384 323c88 282650").split()
 pal=[w[0],"242039","0d1222",w[1],"fffaea","ffa922","64efff","ff7587","b181fc",*w[2:]]
 vs=[];fs=[];ms=[]
 for j,x,y,z,W,H,D,m,a,k in parts:
  offset={0:(0,6.6,0),1:(0,15.6,0),4:(-6,9,0),5:(6,9,0),10:(0,13,-4)}[j]
  N=10
  rings=[(.001,-1),(1,0),(.001,1)] if k==2 else [(1,-1),(.001,1)] if k==1 else [(1,-1),(1,1)] if k==3 else [(max(.001,cos(l*pi/6)),sin(l*pi/6)) for l in range(-3,4)]
  for l,(r,t) in enumerate(rings):
   for u in range(N):
    X,Y,Z=W*r*cos(2*pi*u/N)/2,H*t/2,D*r*sin(2*pi*u/N)/2
    v=len(vs);vs.append((offset[0]+x+X*cos(a)-Y*sin(a),-offset[2]-z-Z,offset[1]+y+X*sin(a)+Y*cos(a)))
    if l:
     f=v+1 if u<N-1 else v+1-N
     fs.append([v-N,v,f,f-N]);ms.append(m)
   if l==0 or l==len(rings)-1:
    fs.append(list(range(len(vs)-N,len(vs)))[::1 if l==0 else -1]);ms.append(m)
 nm=(names+["Orbite","Caldeira","Paris","Corail"])[i]
 mesh=bpy.data.meshes.new(nm);mesh.from_pydata(vs,[],fs)
 for h in pal:
  if h not in mats:
   mat=bpy.data.materials.new(h);mat.diffuse_color=[(int(h[j:j+2],16)/255)**2.2 for j in (0,2,4)]+[1];mats[h]=mat
  mesh.materials.append(mats[h])
 mesh.polygons.foreach_set('material_index',ms)
 o=bpy.data.objects.new(nm,mesh);bpy.context.scene.collection.objects.link(o);o.location=(i%4*32,i//4*40,0)
 o['parts']=str(parts)
result={'pieces':data,'palettes':swatches,'faces':sum(len(o.data.polygons) for o in bpy.context.scene.objects)}

