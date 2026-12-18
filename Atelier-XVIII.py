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
names=['Horloge','Graffiti','Soucoupe','Port','Grimoire','Réacteur','Glacier','Palmier','Géode','Lanterne','Volcan','Méduse','Sphinx','Coupe','Nuage','Torii','Cactus','Satellite']
inks=['272050','ffb334','fff5cc','6aeaff','fc4658','602675','3094cf','17203c','ee8ec8','78fbc4']
materials=[]
for ink in inks:
 m=bpy.data.materials.new(ink);m.diffuse_color=[(int(ink[i:i+2],16)/255)**2.2 for i in [0,2,4]]+[1];materials.append(m)
for i,nm in enumerate(names):
 parts=[]

 b=shape
 S=[-1,1]
 if i==0:
  ring(0,5,4,0,.68,1,16);b(0,5,-.4,8,8,1,0)
  for n in range(12):b(4*sin(n*pi/6),5+4*cos(n*pi/6),0,1.1,2,1.3,1,-n*pi/6,3)
  rod(0,5,0,8,1,.5,2);rod(0,5,2,4,1,.55,2)
 if i==1:
  for y,w,h,m in [(3,4,6,5),(6,3.8,.7,2),(6.6,2.4,.8,7),(7.5,1.8,1.1,8),(3,4.1,3.5,8)]:b(0,y,0,w,h,w,m,0,3)
  b(0,3,2,2,3,1,2,.4,2)
  for j in range(6):b(j*.67,8+j*.8,1,1+j*.3,1+j*.3,1,8 if j%2 else 3)
 if i==2:
  b(0,4,0,10,3,10,0);b(0,5,0,6,5,6,3)
  for j in range(10):b(4.7*sin(j*.628),4,4.7*cos(j*.628),1,1,1,1)
  b(0,2.8,0,5,.9,5,8)
 if i==3:
  for x in S:rod(x,0,x,8,0,.6,1)
  for j in range(4):rod(-1,2*j,1,2*j+2,0,.5,1)
  rod(-3,8,6,8,0,.8,1);rod(5,8,5,4,0,.2,7);b(5,3,0,4,3,3,4,0,3);b(-2,7,0,3,2,3,6)
 if i==4:
  for x in S:
   b(x*2.2,4,0,5,6,1,5,x*.19,3);b(x*2.2,4,.5,4.6,5.5,.4,2,x*.19,3)
   for j in range(3):rod(x,3+j,x*3.4,3.5+j,1,.24,7)
  b(0,8,0,3,5,3,8,.35,2)
 if i==5:
  for y in range(5):b(0,1+y*1.6,0,6,1.6,6,7 if y%2==0 else 9,0,3)
  for j in range(5):b(2*sin(j*4),8+j*.55,0,1.6,1.6,1.6,9)
 if i in (6,8):
  for j in range(-2,3):b(j*1.6,3-abs(j),j%2,3,14-abs(j)*3,3,(3 if j%2 else 2) if i==6 else (5 if j%2 else 8),-j*.29,1 if i==6 else 2)
 if i==7:
  rod(0,0,1,7,0,1.1,1)
  for j in range(7):b(1+2*cos(j*.9),7,2*sin(j*.9),3.7,1.5,3.7,9 if j%2 else 6)
  b(0,6,1,1.8,1.8,1.8,1)
 if i==9:
  b(0,5,0,6,8,6,4)
  for y in [1.5,8.5]:b(0,y,0,4,.9,4,7,0,3)
  b(0,5,3,3,4,1,1,0,2)
  for j in S:b(1.7*j,2.6,0,.5,5,.5,1)
 if i==10:
  b(0,4,0,12,11,12,7,0,1);b(0,8,0,4,3,4,4,0,1)
  for j in range(5):b(sin(j*2)*2,9+j*.88,0,1.6,1.8,1.6,1,j,2)
 if i==11:
  b(0,7,0,8,5,8,8);b(0,6,0,8.5,2,8.5,3)
  for j in range(-2,3):rod(j,5,j+sin(j),0,j%2,.6,8 if j%2 else 3)
 if i==12:
  for j in range(5):b(0,j*1.4,0,10-j*1.6,1.5,10-j*1.6,1 if j%2 else 4,0,3)
  b(0,8,0,3,4,3,3,0,2)
 if i==13:
  for s in S:ring(s*2.4,6,1.8,0,.6,1,10)
  b(0,6,0,6,6,6,1);rod(0,1,0,5,0,1.5,1);b(0,1,0,5,2,5,7,0,3)
 if i==14:
  for j in range(-2,3):b(j*2,4-abs(j),0,5,5,5,2)
  b(0,1,1,3,5,2,1,.35,2)
 if i==15:
  for x in S:rod(x*3,0,x*3,8,0,.88,4);b(x*3,1,0,1.25,2,1.25,7,0,3)
  rod(-5,8,5,8,0,.94,7);rod(-4.2,6,4.2,6,0,.72,4);b(0,7,0,1,2,1,1,0,3)
 if i==16:
  rod(0,0,0,8,0,2,9)
  for j in S:rod(0,4+j,j*2.5,4+j,0,1.5,9);rod(j*2.5,4+j,j*2.5,7+j,0,1.5,9)
  b(0,8,0,2,2,2,4)
 if i==17:
  b(0,5,0,4,6,4,2,0,3);b(0,5,0,4.4,2,4.4,1,0,3)
  for j in S:
   rod(0,5,j*7,5,0,.4,2)
   for k in range(3):b(j*(3.25+k*1.65),5,0,1.6,4,.55,6,0,3)
  b(0,8,0,6,2,6,3);rod(0,8,0,11,0,.3,1)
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
 o.location=(i%6*20,i//6*20,0)
 data.append(parts)
result={'shapes':data,'colors':['#'+v for v in inks]}
