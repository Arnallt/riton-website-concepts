import bpy,math,sys
from mathutils import Vector
a=sys.argv[sys.argv.index("--")+1:]; mode=a[0]; W=int(a[1]); S=int(a[2]); H=int(W*float(a[3])); out=a[4]
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
def lin(h):
    r=[int(h[i:i+2],16)/255 for i in(1,3,5)]
    return tuple(c/12.92 if c<=.04045 else ((c+.055)/1.055)**2.4 for c in r)+(1,)
def mat(n,h,rough=.6,em=None,st=0,bump=0):
    m=bpy.data.materials.new(n); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=lin(h); b.inputs['Roughness'].default_value=rough
    if em: b.inputs['Emission Color'].default_value=lin(em); b.inputs['Emission Strength'].default_value=st
    if bump:
        nt=m.node_tree; t=nt.nodes.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value=60; t.inputs['Detail'].default_value=6
        bu=nt.nodes.new('ShaderNodeBump'); bu.inputs['Strength'].default_value=bump; bu.inputs['Distance'].default_value=.004
        nt.links.new(t.outputs['Fac'],bu.inputs['Height']); nt.links.new(bu.outputs['Normal'],b.inputs['Normal'])
    return m
def box(n,loc,dim,m,rot=(0,0,0),bev=.002):
    bpy.ops.mesh.primitive_cube_add(size=1,location=loc,rotation=rot); o=bpy.context.object; o.name=n; o.scale=dim
    bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    if bev: b=o.modifiers.new('b','BEVEL'); b.width=bev; b.segments=4
    o.data.materials.append(m); return o
night=mode=='night'
mob=len(a)>5
SX=-.45 if mob else 0  # stack/R offset
wall=mat('wall','#F5F2EA',.95,bump=.12); desk=mat('desk','#E2DACA',.55)
box('wall',(0,.05,.5),(6,.1,4),wall,bev=0); box('desk',(0,-.6,-.02),(6,1.2,.04),desk,bev=.006)
# phone, propped on a small block
body=mat('body','#0B1316',.3); scr=mat('scr','#0C2028',.15,em='#BFE6EC' if night else None,st=1.6 if night else 0)
L=Vector((-.17,-.2,.0)); tilt=math.radians(-20)
bpy.ops.object.empty_add(location=L); em=bpy.context.object
p=box('phone',(0,0,.083),(.078,.009,.16),body,bev=.004); s=box('screen',(0,-.0048,.083),(.071,.0006,.152),scr,bev=0)
kids=[p,s]
bub=mat('bub','#2C7A8C' if night else '#13303a',.4,em='#1E5E6D' if night else None,st=.8 if night else 0)
bub2=mat('bub2','#FFFFFF' if night else '#17353f',.4,em='#FFFFFF' if night else None,st=2.2 if night else 0)
for x,z,w,h,m in [(-.010,.138,.042,.012,bub2),(.008,.112,.048,.022,bub),(.008,.082,.048,.022,bub),(.014,.055,.036,.014,bub),(0,.020,.06,.012,bub2)]:
    kids.append(box('b',(x,-.0055,z),(w,.0006,h),m,bev=0))
for k in kids:k.parent=em
em.rotation_euler=(tilt,0,math.radians(-14))
box('stand',(-.165,-.155,.03),(.07,.03,.06),mat('st','#1E5E6D',.6),rot=(0,0,math.radians(-14)),bev=.006)
# mug
cup=mat('cup','#2C7A8C',.45)
bpy.ops.mesh.primitive_cylinder_add(vertices=96,radius=.043,depth=.092,location=(-.33,-.17,.046)); c=bpy.context.object
bm=c.modifiers.new('b','BEVEL'); bm.width=.004; bm.segments=4; c.data.materials.append(cup)
bpy.ops.object.shade_smooth()
bpy.ops.mesh.primitive_cylinder_add(vertices=96,radius=.038,depth=.002,location=(-.33,-.17,.0925)); bpy.context.object.data.materials.append(mat('cof','#241b14',.2))
bpy.ops.mesh.primitive_torus_add(major_radius=.026,minor_radius=.0065,location=(-.378,-.17,.048),rotation=(math.pi/2,0,0)); bpy.context.object.data.materials.append(cup)
# paper stack: the weekly finding
pap=mat('pap','#FBFAF6',.8)
import random; random.seed(4)
for i in range(9): box('sheet',(.62+SX+random.uniform(-.004,.004),-.24,.003+i*.0042),(.3,.21,.0036),pap,rot=(0,0,math.radians(7+random.uniform(-1.6,1.6))),bev=.0008)
box('tab',(.765+SX,-.29,.0395),(.05,.022,.0016),mat('gold','#D4A84B',.5),rot=(0,0,math.radians(7)),bev=.0004)
bpy.ops.import_scene.gltf(filepath=__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'..','shared','3d','r.glb'))
rs=[o for o in bpy.context.selected_objects if o.type=='MESH']; 
bpy.context.view_layer.update()
import mathutils
pts=[o.matrix_world@Vector(v) for o in rs for v in o.bound_box]; mn=Vector([min(p[i] for p in pts) for i in range(3)]); mx=Vector([max(p[i] for p in pts) for i in range(3)])
print('R bounds',mn,mx)
teal=mat('teal','#2C7A8C',.6,bump=.1)
d=mx-mn; thin=min(range(3),key=lambda i:d[i]); 
rot=mathutils.Matrix.Rotation(math.pi/2,4,'X') if thin==2 else mathutils.Matrix.Identity(4)
k=.13/max(d); T=mathutils.Matrix.Translation(Vector((.60+SX,-.21,.04)))@mathutils.Matrix.Rotation(math.radians(-16),4,'Z')@mathutils.Matrix.Scale(k,4)
cen=(mn+mx)/2
base=rot@mathutils.Matrix.Translation(-cen)
lo=min((base@p).z for p in pts)
for o in rs:
    o.parent=None; o.matrix_world=T@mathutils.Matrix.Translation(Vector((0,0,-lo)))@base@o.matrix_world
    o.data.materials.clear(); o.data.materials.append(teal)
# lights
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; bg=w.node_tree.nodes['Background']
def area(loc,look,e,size,col):
    l=bpy.data.lights.new('a','AREA'); l.energy=e; l.size=size; l.color=lin(col)[:3]; o=bpy.data.objects.new('a',l); sc.collection.objects.link(o); o.location=loc
    o.rotation_euler=(Vector(look)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); o.visible_camera=False; return o
if night:
    bg.inputs[0].default_value=lin('#0B3A4E'); bg.inputs[1].default_value=.24
    area((-.17,-.32,.12),(-.17,.0,.42 if not mob else .55),.36,.12,'#7CCBDD')
    area((-.17,-.42,.16),(-.17,-1.2,.1),.2,.1,'#7CCBDD')
else:
    bg.inputs[0].default_value=lin('#F4F6F4'); bg.inputs[1].default_value=.93
    l=bpy.data.lights.new('sun','SUN'); l.energy=1.15; l.angle=.007; l.color=(1,.95,.85); o=bpy.data.objects.new('sun',l); sc.collection.objects.link(o)
    dirv=Vector((-.62,.72,-.42)).normalized(); o.rotation_euler=dirv.to_track_quat('-Z','Y').to_euler()
    # window: bars between sun and wall, 1.6 back from the wall along the light
    g=mat('g','#888888'); base=Vector((.56 if not mob else .42,0,.5 if not mob else .42))-dirv*2.6
    def bar(cx,cz,sx,sz):
        b=box('bar',(base.x+cx,base.y,base.z+cz),(sx,.02,sz),g,bev=0); b.visible_camera=False
        b.visible_diffuse=False; b.visible_glossy=False
    # window opening 1.15 x .8, everything else blocked
    bar(-2.0,0,2.8,4); bar(2.05,0,2.8,4); bar(0,1.75,1.4,2.6); bar(0,-1.85,1.4,2.6)
    bar(-.2,0,.03,1); bar(.22,0,.03,1); bar(0,-.02,1.4,.03)
cam=bpy.data.cameras.new('c'); co=bpy.data.objects.new('c',cam); sc.collection.objects.link(co); sc.camera=co
cam.lens=70; cam.sensor_width=36
fw=2.0 if not mob else .92; dist=fw*70/36
co.location=(0,-dist*math.cos(math.radians(7)),.34+dist*math.sin(math.radians(7)))
co.rotation_euler=(math.radians(83),0,0)
cam.shift_y=.025 if not mob else .27
if mob: cam.sensor_fit='HORIZONTAL'
sc.render.engine='CYCLES'; sc.cycles.samples=S; sc.cycles.use_denoising=True; sc.cycles.device='CPU'
sc.render.resolution_x=W; sc.render.resolution_y=H; sc.view_settings.view_transform='Standard'
sc.render.image_settings.file_format='PNG'; sc.render.filepath=out
bpy.ops.render.render(write_still=True)
