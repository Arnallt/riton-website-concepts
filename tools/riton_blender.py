# Builds RITON 3D assets headlessly:  blender -b -P riton_blender.py -- <img_dir> <out_dir>
import bpy, sys, math, os
from mathutils import Vector

argv = sys.argv[sys.argv.index("--") + 1:]
IMG, OUT = argv[0], argv[1]
os.makedirs(OUT, exist_ok=True)

H = 374.0  # R glyph height in logo pixels
MAIN = [(0, 0), (286, 0), (358, 121), (286, 247.5), (357, 373.5), (214.5, 371), (143.5, 247.5), (216, 122), (72, 122)]
TRI = [(72, 123.5), (143.5, 247.5), (1, 247.5)]


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def make_r(name="R", depth=0.22, bevel=0.012):
    cu = bpy.data.curves.new(name, "CURVE")
    cu.dimensions = "2D"
    cu.fill_mode = "BOTH"
    cu.extrude = depth / 2
    cu.bevel_depth = bevel
    cu.bevel_resolution = 3
    for poly in (MAIN, TRI):
        sp = cu.splines.new("POLY")
        sp.points.add(len(poly) - 1)
        for p, (x, y) in zip(sp.points, poly):
            p.co = ((x - 179) / H, (H / 2 - y) / H, 0, 1)  # centred, 1 unit tall, y up
        sp.use_cyclic_u = True
    ob = bpy.data.objects.new(name, cu)
    bpy.context.collection.objects.link(ob)
    bpy.context.view_layer.objects.active = ob
    ob.select_set(True)
    bpy.ops.object.convert(target="MESH")
    bpy.ops.object.shade_auto_smooth(angle=math.radians(30))
    return bpy.context.view_layer.objects.active


def mat(name, color, metallic=0.0, rough=0.5, thin_film=0.0, emission=None):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*color, 1)
    b.inputs["Metallic"].default_value = metallic
    b.inputs["Roughness"].default_value = rough
    if thin_film and "Thin Film Thickness" in b.inputs:
        b.inputs["Thin Film Thickness"].default_value = thin_film
        b.inputs["Thin Film IOR"].default_value = 1.4
    if emission:
        b.inputs["Emission Color"].default_value = (*emission, 1)
        b.inputs["Emission Strength"].default_value = 3.0
    return m


def srgb(h):
    h = h.lstrip("#")
    c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple(((x + 0.055) / 1.055) ** 2.4 if x > 0.04045 else x / 12.92 for x in c)


def setup_render(w, h, transparent, samples=96):
    sc = bpy.context.scene
    sc.render.engine = "CYCLES"
    sc.cycles.samples = samples
    sc.cycles.use_denoising = True
    try:
        prefs = bpy.context.preferences.addons["cycles"].preferences
        prefs.get_devices()
        for kind in ("OPTIX", "CUDA", "HIP", "ONEAPI", "METAL"):
            try:
                prefs.compute_device_type = kind
                if any(d.type == kind for d in prefs.devices):
                    for d in prefs.devices:
                        d.use = True
                    sc.cycles.device = "GPU"
                    break
            except TypeError:
                continue
    except Exception as e:
        print("GPU setup skipped:", e)
    sc.render.resolution_x, sc.render.resolution_y = w, h
    sc.render.film_transparent = transparent
    sc.render.image_settings.file_format = "PNG"
    sc.render.image_settings.color_mode = "RGBA" if transparent else "RGB"
    sc.view_settings.view_transform = "AgX"
    sc.view_settings.look = "AgX - Medium High Contrast"


def world(top, bottom, strength=1.0):
    w = bpy.data.worlds.new("W")
    bpy.context.scene.world = w
    w.use_nodes = True
    nt = w.node_tree
    nt.nodes.clear()
    tc = nt.nodes.new("ShaderNodeTexCoord")
    sep = nt.nodes.new("ShaderNodeSeparateXYZ")
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    bg = nt.nodes.new("ShaderNodeBackground")
    out = nt.nodes.new("ShaderNodeOutputWorld")
    ramp.color_ramp.elements[0].color = (*bottom, 1)
    ramp.color_ramp.elements[1].color = (*top, 1)
    ramp.color_ramp.elements[0].position = 0.45
    nt.links.new(tc.outputs["Generated"], sep.inputs[0])
    nt.links.new(sep.outputs["Z"], ramp.inputs[0])
    nt.links.new(ramp.outputs["Color"], bg.inputs["Color"])
    bg.inputs["Strength"].default_value = strength
    nt.links.new(bg.outputs[0], out.inputs[0])


def area(loc, rot, size, energy, color=(1, 1, 1)):
    bpy.ops.object.light_add(type="AREA", location=loc, rotation=rot)
    l = bpy.context.object
    l.data.size = size
    l.data.energy = energy
    l.data.color = color
    return l


def strip(loc, rot, scale, strength=6):
    # emissive strips give chrome something to reflect
    bpy.ops.mesh.primitive_plane_add(location=loc, rotation=rot)
    p = bpy.context.object
    p.scale = scale
    m = bpy.data.materials.new("strip")
    m.use_nodes = True
    nt = m.node_tree
    nt.nodes.clear()
    em = nt.nodes.new("ShaderNodeEmission")
    em.inputs["Strength"].default_value = strength
    o = nt.nodes.new("ShaderNodeOutputMaterial")
    nt.links.new(em.outputs[0], o.inputs[0])
    p.data.materials.append(m)
    p.visible_camera = False
    return p


def camera(loc, target, lens=50):
    bpy.ops.object.camera_add(location=loc)
    cam = bpy.context.object
    cam.data.lens = lens
    d = Vector(target) - cam.location
    cam.rotation_euler = d.to_track_quat("-Z", "Y").to_euler()
    bpy.context.scene.camera = cam
    return cam


def render(path):
    bpy.context.scene.render.filepath = path
    bpy.ops.render.render(write_still=True)
    print("RENDERED", path)


# 1. GLB of the R for three.js
reset()
r = make_r()
bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, "r.glb"), export_format="GLB", use_selection=True, export_apply=True, export_materials="NONE")
print("EXPORTED r.glb")

# 2. Chrome R (transparent)
reset()
r = make_r()
r.rotation_euler = (math.radians(96), 0, math.radians(-28))  # stand up, turn three-quarter
r.data.materials.append(mat("chrome", (0.92, 0.94, 0.95), metallic=1, rough=0.07))
world(srgb("#D8EEF2"), srgb("#1C4652"), 1.6)
strip((0, 2.2, 1.6), (math.radians(60), 0, 0), (2.4, 0.08, 1), 9)
strip((-2.2, 0.4, 0.4), (0, math.radians(-70), 0), (0.06, 1.6, 1), 7)
strip((2.0, 1.4, -0.4), (0, math.radians(70), 0), (0.1, 1.2, 1), 5)
area((1.5, -2.5, 2), (math.radians(50), 0, math.radians(30)), 3, 300)
camera((0, -3.6, 0.35), (0, 0, 0), 60)
setup_render(1400, 1400, True, 128)
render(os.path.join(OUT, "r-chrome.png"))

# 3. Holographic R (thin-film iridescence)
for s in list(r.data.materials):
    r.data.materials.clear()
r.data.materials.append(mat("holo", (0.75, 0.78, 0.82), metallic=1, rough=0.18, thin_film=520))
render(os.path.join(OUT, "r-holo.png"))

# 4. Paper diorama: giant teal R, characters as paper cut-outs looking up at it
reset()
setup_render(1800, 1100, False, 128)
world(srgb("#F5F0E6"), srgb("#E9E1D0"), 1.0)
r = make_r(depth=0.3, bevel=0.01)
r.scale = (1.5, 1.5, 1.5)
r.rotation_euler = (math.radians(90), 0, math.radians(-8))
r.location = (0, 1.2, 0.78)
r.data.materials.append(mat("clay", srgb("#2C7A8C"), rough=0.75))

bpy.ops.mesh.primitive_plane_add(size=30, location=(0, 0, 0))
ground = bpy.context.object
gm = mat("paper", srgb("#EFE6D3"), rough=0.95)
nt = gm.node_tree
noise = nt.nodes.new("ShaderNodeTexNoise")
noise.inputs["Scale"].default_value = 60
bump = nt.nodes.new("ShaderNodeBump")
bump.inputs["Strength"].default_value = 0.08
nt.links.new(noise.outputs["Fac"], bump.inputs["Height"])
nt.links.new(bump.outputs["Normal"], nt.nodes["Principled BSDF"].inputs["Normal"])
ground.data.materials.append(gm)

for i, (name, ang, dist) in enumerate([("orbit-1", -40, 2.1), ("orbit-2", -20, 1.8), ("orbit-3", 0, 1.65), ("orbit-4", 20, 1.8), ("orbit-5", 40, 2.1)]):
    img = bpy.data.images.load(os.path.join(IMG, name + ".png"))
    w, h = img.size
    ch = 0.95
    bpy.ops.mesh.primitive_plane_add(size=1)
    card = bpy.context.object
    card.scale = (ch * w / h, ch, 1)
    bpy.ops.object.transform_apply(scale=True)
    a = math.radians(ang)
    card.location = (math.sin(a) * dist, 1.2 - math.cos(a) * dist - 0.6, ch / 2 + 0.005)
    card.rotation_euler = (math.radians(90), 0, a * 0.45)  # mostly face the camera
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    bsdf = nt.nodes["Principled BSDF"]
    tex = nt.nodes.new("ShaderNodeTexImage")
    tex.image = img
    nt.links.new(tex.outputs["Color"], bsdf.inputs["Base Color"])
    nt.links.new(tex.outputs["Alpha"], bsdf.inputs["Alpha"])
    bsdf.inputs["Roughness"].default_value = 0.85
    card.data.materials.append(m)
    sol = card.modifiers.new("thick", "SOLIDIFY")
    sol.thickness = 0.012

# crumpled paper notes scattered on the floor
import random
random.seed(4)
note = mat("note", srgb("#FBF8F1"), rough=0.9)
for i in range(16):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=3, radius=0.07 + random.random() * 0.05,
                                          location=(random.uniform(-2.6, 2.6), random.uniform(-1.6, 0.4), 0.06))
    b = bpy.context.object
    d = b.modifiers.new("crumple", "DISPLACE")
    tx = bpy.data.textures.new("n%d" % i, "VORONOI")
    tx.noise_scale = 0.08
    d.texture = tx
    d.strength = 0.05
    b.data.materials.append(note)

bpy.ops.object.light_add(type="SUN", rotation=(math.radians(50), math.radians(10), math.radians(-35)))
bpy.context.object.data.energy = 3.2
bpy.context.object.data.angle = math.radians(6)
area((0, -3, 3), (math.radians(45), 0, 0), 5, 250, (1, 0.95, 0.88))
camera((0.4, -5.2, 0.9), (0, 0.4, 0.95), 42)
render(os.path.join(OUT, "diorama.png"))
print("DONE")
