"""Run in Blender background mode from the project root."""
import bpy, os
from math import sin,cos,tau
from mathutils import Vector
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.context.preferences.filepaths.save_version=0

def path(t,k):
    if k==0:
        return Vector((sin(t)+2*sin(2*t),cos(t)-2*cos(2*t),-1.16*sin(3*t)))
    if k==1:
        return Vector((2.18*cos(t),2.18*sin(t),1.24*sin(3*t)))
    r=2.12+.85*cos(3*t)
    return Vector((r*cos(2*t),r*sin(2*t),1.24*sin(3*t)))

def sculpt(k,name):
    n,m=384,80
    centers=[path(i*tau/64,k) for i in range(64)]
    verts,faces,coords=[],[],[]
    for i in range(n):
        t=tau*i/n
        p=path(t,k)
        tangent=(path(t+.001,k)-path(t-.001,k)).normalized()
        u=tangent.cross(Vector((0,0,1))).normalized()
        v=tangent.cross(u)
        roll=t*(1 if k==0 else 2)+.4*sin(3*t)
        for j in range(m):
            a=tau*j/m
            r=[.81,.82,.69][k]*(1+.115*cos(3*a)+.028*cos(6*a))
            d=u*cos(a+roll)+v*sin(a+roll)
            x=p+d*r
            occ=0
            for c in centers:
                delta=c-x
                occ+=max(0,delta.dot(d))/(.15+delta.length_squared)**1.5
            verts.append(x)
            coords.append((j/m,1/(1+occ*.32)))
            h=i*m
            l=(i+1)%n*m
            b=(j+1)%m
            faces.append((h+j,h+b,l+b,l+j))
    mesh=bpy.data.meshes.new(name)
    mesh.from_pydata(verts,[],faces)
    layer=mesh.uv_layers.new()
    for poly in mesh.polygons:
        poly.use_smooth=True
        for idx in poly.loop_indices:
            s,ao=coords[mesh.loops[idx].vertex_index]
            layer.data[idx].uv=(1 if s==0 and poly.index%m==m-1 else s,1-ao)
    ob=bpy.data.objects.new(name,mesh)
    bpy.context.collection.objects.link(ob)
    bpy.ops.object.select_all(action='DESELECT')
    ob.select_set(True)
    bpy.context.view_layer.objects.active=ob
    bpy.ops.export_scene.gltf(filepath=os.path.abspath('public/'+name+'.glb'),use_selection=True,export_yup=False)
    ob.location.x=k*8
for i,name in enumerate(['orbit','flux','helix']):
    sculpt(i,name)
bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath('art/forms.blend'),compress=True)
