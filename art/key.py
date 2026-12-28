import bpy,math,os
from math import pi,sin,cos
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.context.preferences.filepaths.save_version=0
def material(name,hexcode):
    m=bpy.data.materials.new(name)
    m.diffuse_color=tuple((int(hexcode[i:i+2],16)/255)**2.2 for i in (0,2,4))+(1,)
    m.use_nodes=True
    shader=m.node_tree.nodes.get("Principled BSDF")
    shader.inputs["Base Color"].default_value=m.diffuse_color
    shader.inputs["Roughness"].default_value=.62
    return m
orange=material("Vermilion","ff500a")
cream=material("Bone","e4dfd1")
ink=material("Charcoal","1b1917")
gray=material("Gasket","504c44")
def solid(name,verts,faces,mat,bevel):
    mesh=bpy.data.meshes.new(name)
    mesh.from_pydata(verts,[],faces)
    obj=bpy.data.objects.new(name,mesh)
    bpy.context.collection.objects.link(obj)
    obj.data.materials.append(mat)
    if bevel:
        b=obj.modifiers.new('Roundover','BEVEL')
        b.width=bevel
        b.segments=6
        obj.modifiers.new('Normals','WEIGHTED_NORMAL')
    return obj
def body(name,z,w,top,h,r,mat,b,x=0,y=0):
    verts=[]
    for height,a in [(z,w),(z+h,top)]:
        for k in range(4):
            t=k*pi/2
            for j in range(13):
                u=t+j*pi/24
                verts.append((x+(a-r)*round(cos(t+pi/4)*1.41)+r*cos(u),y+(a-r)*round(sin(t+pi/4)*1.41)+r*sin(u),height))
    n=len(verts)//2
    faces=[tuple(reversed(range(n))),tuple(range(n,2*n))]
    faces.extend((i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n))
    return solid(name,verts,faces,mat,b)
body('Foot',-.97,1.37,1.39,.11,.21,ink,.035)
body('Shell',-.9,1.55,1.55,.35,.23,cream,.066)
body('Join',-.56,1.52,1.52,.037,.21,gray,.007)
body('Rim',-.53,1.55,1.55,.28,.23,cream,.06)
body('Recess',-.255,1.405,1.405,.04,.17,ink,.015)
body('Switch',-.23,.78,.78,.55,.1,gray,.03)
body('Key',.01,1.31,1.075,1.02,.17,orange,.087)
# Bent return arrow printed on the face
points=[(-.74,0),(-.21,.53),(-.075,.393),(-.374,.094),(.505,.094),(.505,.64),(.7,.64),(.7,-.094),(-.374,-.094),(-.075,-.393),(-.21,-.53)]
solid('KeyArrow',[(x,y-.13,1.032) for x,y in points],[tuple(reversed(range(len(points))))],ink,0)
font=bpy.data.fonts.load('/System/Library/Fonts/Supplemental/Arial Bold.ttf')
bpy.ops.object.text_add(location=(-.83,.64,1.032))
text=bpy.context.object
text.name='KeyLabel'
text.data.body='return'
text.data.size=.33
text.data.font=font
text.data.materials.append(ink)
bpy.ops.object.convert(target='MESH')
for i in range(10):
    bpy.ops.mesh.primitive_cube_add(location=(.65+i*.067,-1.55,-.725),scale=(.016,.004,.082))
    obj=bpy.context.object
    obj.name='Vent'
    obj.data.materials.append(gray)
bpy.ops.export_scene.gltf(filepath=os.path.abspath('public/return.glb'),export_apply=True,export_yup=False)
bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath('art/return.blend'),compress=True)
