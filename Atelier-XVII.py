import bpy, math
from math import sin,cos,pi
# 3D Jutsu : formes en coordonnées X,Y(haut),Z
data=[]
def shape(x,y,z,w,h,d,m=0,a=0,kind=0):
 parts.append([round(q,4) for q in (1,x,y,z,w,h,d,m,a,kind)])
def rod(x,y,X,Y,z,r,m):
 shape((x+X)/2,(y+Y)/2,z,r,math.hypot(X-x,Y-y)+r*.45,r,m,-math.atan2(X-x,Y-y),3)
def ring(x,y,r,z,s,m,n=24):
 for j in range(n):
  a=j*2*pi/n;b=(j+1)*2*pi/n
  rod(x+cos(a)*r,y+sin(a)*r,x+cos(b)*r,y+sin(b)*r,z,s,m)
names=['Navette','Anneau orbital','Dragon','Aile','Grande roue','Chevalet','Baleine','Nageoire']
inks=['272050','ffb334','fff5cc','6aeaff','fc4658','602675','3094cf','17203c','ee8ec8','78fbc4']
materials=[]
for ink in inks:
 m=bpy.data.materials.new(ink);m.diffuse_color=[(int(ink[i:i+2],16)/255)**2.2 for i in [0,2,4]]+[1];materials.append(m)
for i,nm in enumerate(names):
 parts=[]
 if i==0:
  shape(0,0,0,13,3,4,2);shape(2,1,0,6,2.4,3.8,0);shape(2.4,1.3,0,4.6,1.9,3.8,3)
  for s in [-1,1]:
   shape(-2,0,s*3,7,1,5,6);shape(-3,.5,s*4,5,2,1.9,0);shape(-5.3,.5,s*4,2,1.5,1.5,3);shape(-6,.5,s*4,4,.8,.8,2)
   shape(-3,1,s*2,2,4,.6,1,.6,2)
   for j in range(5):shape(j*1.1-2,.1,s*1.92,.59,.65,.32,0)
 if i==1:
  for r,m in [(6,3),(6.6,0),(7,5)]:ring(0,0,r,0,.32,m)
  for j in range(8):
   a=pi*j/4
   for r,m in [(6.6,2),(7.7,1)]:shape(r*sin(a),r*cos(a),0,1.3,2,1.6,m,-a,2)
 if i==2:
  for j in range(15):
   x=4-j*.87;y=sin(j*.45);r=3.4-j*.19
   shape(x,y,0,r,r,r,7);shape(x,y-.22,0,r*.78,r,r*1.03,4);shape(x,y+r*.58,0,r*.44,r*.75,r*.46,1,.37,1)
  shape(5.2,.9,0,4,3.6,3.6,0);shape(6.7,.32,0,4,1.9,3,7)
  for s in [-1,1]:
   shape(5.9,1.2,s*1.48,1.3,.55,.44,1,-.38)
   shape(4,2.5,s,1,4,1,2,.81,1)
   for j in range(3):shape(6+j*.76,-.38,s*1.05,.48,.9,.42,2,pi,1)
 if i==3:
  for j in range(7):
   z=.82*j;shape(-j*.39,z*.47,z,6.1-j*.52,.48,1.8,4 if j%2 else 1,.17)
   shape(2.5-j*.64,z*.47+.2,z,.86,.54,1.5,7)
  shape(-2.7,3,5.6,1,3,1,1,1,1)
 if i==4:
  for r,m in [(5.9,2),(6.3,1),(5.4,8)]:ring(0,0,r,0,.14,m,36)
  for j in range(12):
   a=pi*j/6;x=6*cos(a);y=6*sin(a)
   rod(0,0,x,y,0,.1,2);shape(x,y,0,1.36,1.42,1.48,[4,6,8][j%3]);shape(x,y,.5,1,1,1,2)
  shape(0,0,0,2,2,2,1)
 if i==5:
  for s in [-1,1]:
   rod(s*3,-8,0,0,1,.54,0);rod(s*3,-8,0,0,1.4,.15,1)
  shape(0,0,1.5,1.5,1.5,1.5,4);rod(-4,-8,4,-8,0,.7,1)
 if i==6:
  shape(1,0,0,12,6,6,6);shape(1,-1.2,0,11.75,4,5.7,2)
  for j in range(6):shape(-3.6-j*.72,j*j*.104,0,4-j*.4,3.6-j*.4,3.5-j*.48,6)
  for s in [-1,1]:
   shape(3.9,.05,s*2.59,1.12,1.14,.6,7);shape(4.09,.25,s*2.89,.4,.4,.2,2)
   shape(-8,3,s*1.55,3,.8,4.4,6,.1)
   for j in range(4):shape(j-2,1.3,s*2.58,.41,.42,.49,9)
  for j in range(3):shape(-1+j*1.2,3,0,1,2+j*.64,1,8,.35-j*.34,2)
 if i==7:shape(-1,-.5,2,4,1.1,4.2,6,.45);shape(-2,-.8,3,2,.98,2.4,9,.45)
 vs=[];fs=[];ms=[]
 for _,x,y,z,w,h,d,m,a,k in parts:
  L=[6,1,2,1][k];N=10
  for l in range(L+1):
   t=2*l/L-1 if k else sin((l/L-.5)*pi);r=1 if k==3 else (1-(l if k==1 else abs(t)) if k else math.sqrt(max(0,1-t*t)))
   for u in range(N):
    U=u*2*pi/N;X=w*.5*r*cos(U);Y=h*.5*t;Z=d*.5*r*sin(U);v=len(vs);f=v+1 if u<N-1 else v+1-N
    vs.append((x+X*cos(a)-Y*sin(a),-z-Z,y+Y*cos(a)+X*sin(a)))
    if l:fs.append([v-N,v,f,f-N]);ms.append(m)
   if k in [1,3]:fs.append(list(range(len(vs)-N,len(vs)))[::1 if l==0 else -1]);ms.append(m)
 mesh=bpy.data.meshes.new(nm);mesh.from_pydata(vs,[],fs)
 for m in materials:mesh.materials.append(m)
 mesh.polygons.foreach_set('material_index',ms)
 o=bpy.data.objects.new(nm,mesh);bpy.context.scene.collection.objects.link(o);o.location=(i//2*25,0,10)
 if i==1:o.location.y=7
 if i==3 or i==7:
  extra=o.copy();bpy.context.scene.collection.objects.link(extra);extra.scale.y=-1
  for ob in (o,extra):
   for j in range(9):ob.rotation_euler.x=ob.scale.y*.53*sin(pi*j/4);ob.keyframe_insert(data_path='rotation_euler',frame=1+j*6)
 if i==4 or i==1:
  for j in range(5):o.rotation_euler.y=j*pi/2;o.keyframe_insert(data_path='rotation_euler',frame=1+j*60)
 data.append(parts)
result={'shapes':data,'colors':['#'+v for v in inks]}
