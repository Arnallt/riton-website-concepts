# Clay scenes for riton-home:  blender -b --factory-startup -P riton_clay.py -- <out_dir> [scene ...]
# Scenes: hero share understand act trust pebble_teal pebble_gold pebble_cream pebble_ink
import bpy, sys, math, os, random
from mathutils import Vector

argv = sys.argv[sys.argv.index("--") + 1:]
OUT = argv[0]
ONLY = set(argv[1:])
os.makedirs(OUT, exist_ok=True)
SAMPLES = int(os.environ.get("SAMPLES", 64))

H = 374.0
MAIN = [(0, 0), (286, 0), (358, 121), (286, 247.5), (357, 373.5), (214.5, 371), (143.5, 247.5), (216, 122), (72, 122)]
TRI = [(72, 123.5), (143.5, 247.5), (1, 247.5)]


def srgb(h):
    h = h.lstrip("#")
    c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple(((x + 0.055) / 1.055) ** 2.4 if x > 0.04045 else x / 12.92 for x in c)


TEAL, TEAL_D, DEEP, INK = srgb("#2C7A8C"), srgb("#1E5E6D"), srgb("#07212C"), srgb("#1B2427")
GOLD, CREAM, STONE = srgb("#D4A84B"), srgb("#EDE8DC"), srgb("#C9C2B2")


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def clay(name, color, rough=0.62, bump=0.35):
    """Matte plasticine: soft broad highlight, fine grain, faint smear marks. No gloss."""
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    b = nt.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*color, 1)
    b.inputs["Roughness"].default_value = rough
    b.inputs["Subsurface Weight"].default_value = 0.12
    b.inputs["Subsurface Radius"].default_value = (0.05, 0.03, 0.02)
    b.inputs["Subsurface Scale"].default_value = 0.02
    tc = nt.nodes.new("ShaderNodeTexCoord")
    grain = nt.nodes.new("ShaderNodeTexNoise"); grain.inputs["Scale"].default_value = 180; grain.inputs["Detail"].default_value = 4
    smear = nt.nodes.new("ShaderNodeTexWave"); smear.inputs["Scale"].default_value = 9; smear.inputs["Distortion"].default_value = 6
    smear.wave_type = "RINGS"
    mix = nt.nodes.new("ShaderNodeMath"); mix.operation = "MULTIPLY_ADD"; mix.inputs[1].default_value = 0.25
    bm = nt.nodes.new("ShaderNodeBump"); bm.inputs["Strength"].default_value = bump; bm.inputs["Distance"].default_value = 0.004
    nt.links.new(tc.outputs["Object"], grain.inputs["Vector"]); nt.links.new(tc.outputs["Object"], smear.inputs["Vector"])
    nt.links.new(smear.outputs["Fac"], mix.inputs[0]); nt.links.new(grain.outputs["Fac"], mix.inputs[2])
    nt.links.new(mix.outputs[0], bm.inputs["Height"]); nt.links.new(bm.outputs["Normal"], b.inputs["Normal"])
    return m


def lumpy(ob, amount=0.03, scale=0.6, seed=0):
    """Hand-made: nothing perfectly round or flat."""
    tex = bpy.data.textures.new(f"lump{seed}", "CLOUDS"); tex.noise_scale = scale; tex.noise_depth = 2
    d = ob.modifiers.new("lump", "DISPLACE"); d.texture = tex; d.strength = amount; d.texture_coords = "OBJECT"
    ob.modifiers.new("sm", "SMOOTH").factor = 0.4
    for p in ob.data.polygons: p.use_smooth = True
    return ob


def pebble(loc, color_mat, size=0.12, seed=0, squash=0.62, rot=0.0):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=48, ring_count=24, radius=size, location=loc)
    ob = bpy.context.object
    ob.scale = (1 + 0.25 * random.Random(seed).random(), 1, squash)
    ob.rotation_euler = (0, 0, rot)
    ob.data.materials.append(color_mat)
    return lumpy(ob, size * 0.22, size * 3, seed)


def make_r(depth=0.32):
    cu = bpy.data.curves.new("R", "CURVE"); cu.dimensions = "2D"; cu.fill_mode = "BOTH"
    cu.extrude = depth / 2; cu.bevel_depth = 0.035; cu.bevel_resolution = 4
    for poly in (MAIN, TRI):
        sp = cu.splines.new("POLY"); sp.points.add(len(poly) - 1)
        for p, (x, y) in zip(sp.points, poly):
            p.co = ((x - 179) / H, (H / 2 - y) / H, 0, 1)
        sp.use_cyclic_u = True
    ob = bpy.data.objects.new("R", cu); bpy.context.collection.objects.link(ob)
    bpy.context.view_layer.objects.active = ob; ob.select_set(True)
    bpy.ops.object.convert(target="MESH")
    ob = bpy.context.view_layer.objects.active
    rm = ob.modifiers.new("rm", "REMESH"); rm.mode = "VOXEL"; rm.voxel_size = 0.008
    lumpy(ob, 0.012, 0.25, 7)
    return ob


def block(loc, dims, m, seed=0):
    bpy.ops.mesh.primitive_cube_add(location=loc)
    ob = bpy.context.object; ob.scale = [d / 2 for d in dims]
    bpy.ops.object.transform_apply(scale=True)
    bv = ob.modifiers.new("bv", "BEVEL"); bv.width = min(dims) * 0.18; bv.segments = 5
    sub = ob.modifiers.new("sub", "SUBSURF"); sub.levels = 2; sub.render_levels = 2
    ob.data.materials.append(m)
    return lumpy(ob, min(dims) * 0.05, 0.5, seed)


def cyclo(color, size=12):
    """Studio sweep: floor curving into a back wall, so there is no horizon line."""
    bpy.ops.mesh.primitive_plane_add(size=size, location=(0, 0, 0))
    ob = bpy.context.object
    bpy.ops.object.mode_set(mode="EDIT"); bpy.ops.mesh.subdivide(number_cuts=80); bpy.ops.object.mode_set(mode="OBJECT")
    for v in ob.data.vertices:
        y = v.co.y
        if y > 0: v.co.z = (y ** 2) * 0.35
    for p in ob.data.polygons: p.use_smooth = True
    ob.data.materials.append(clay("ground", color, rough=0.85, bump=0.15))
    return ob


def lights(key=600, warm=(1, 0.93, 0.84)):
    bpy.ops.object.light_add(type="AREA", location=(-3.5, -3, 5)); k = bpy.context.object
    k.data.size = 4; k.data.energy = key; k.data.color = warm; k.rotation_euler = (math.radians(40), 0, math.radians(-45))
    bpy.ops.object.light_add(type="AREA", location=(7, -2, 4)); r = bpy.context.object
    r.data.size = 4; r.data.energy = key * 0.8; r.rotation_euler = (math.radians(60), 0, math.radians(110))
    w = bpy.data.worlds.new("W"); bpy.context.scene.world = w; w.use_nodes = True
    w.node_tree.nodes["Background"].inputs["Strength"].default_value = 0.25


def camera(loc, target, lens=50):
    bpy.ops.object.camera_add(location=loc); cam = bpy.context.object; cam.data.lens = lens
    cam.rotation_euler = (Vector(target) - cam.location).to_track_quat("-Z", "Y").to_euler()
    cam.data.dof.use_dof = True; cam.data.dof.focus_distance = (Vector(target) - cam.location).length; cam.data.dof.aperture_fstop = 5.6
    bpy.context.scene.camera = cam


def render(name, w, h, transparent=False):
    sc = bpy.context.scene
    sc.render.engine = "CYCLES"; sc.cycles.samples = SAMPLES; sc.cycles.use_denoising = True
    sc.render.resolution_x, sc.render.resolution_y = w, h
    sc.render.film_transparent = transparent
    sc.render.image_settings.file_format = "PNG"; sc.render.image_settings.color_mode = "RGBA" if transparent else "RGB"
    sc.view_settings.view_transform = "AgX"; sc.view_settings.look = "AgX - Base Contrast"
    sc.render.filepath = os.path.join(OUT, name + ".png")
    bpy.ops.render.render(write_still=True); print("RENDERED", name)


def want(n): return not ONLY or n in ONLY


M = {}
def mats():
    M.update(teal=clay("teal", TEAL), tealD=clay("tealD", TEAL_D), gold=clay("gold", GOLD), cream=clay("cream", CREAM),
             ink=clay("ink", INK), stone=clay("stone", STONE))


# ---- HERO: loose marks on the left, the R as the gate, sorted stacks on the right
if want("hero"):
    reset(); mats(); random.seed(3)
    cyclo(DEEP, 30)
    r = make_r(); r.data.materials.append(M["teal"]); r.scale = (1.7,) * 3
    r.rotation_euler = (math.radians(90), 0, math.radians(-8)); r.location = (0.2, 0.6, 0.85)
    pal = [M["cream"], M["gold"], M["teal"], M["stone"], M["tealD"]]
    for i in range(46):  # scattered on the left: noise
        x, y = random.uniform(-3.6, -0.9), random.uniform(-1.4, 1.2)
        pebble((x, y, 0.06), pal[i % 5], random.uniform(0.07, 0.14), i, rot=random.uniform(0, 6.3))
    for s, (m, h) in enumerate([("gold", 6), ("cream", 4), ("teal", 3)]):  # sorted on the right: pattern
        bx, by = 1.7 + s * 0.62, -0.5 + s * 0.35
        for k in range(h):
            pebble((bx + random.uniform(-.02, .02), by, 0.06 + k * 0.105), M[m], 0.14, 100 + s * 10 + k, squash=0.55, rot=k * 0.7)
    # owner's flag on the gold stack
    bpy.ops.mesh.primitive_cylinder_add(radius=0.012, depth=0.7, location=(1.7, -0.5, 0.06 + 6 * 0.105 + 0.3))
    bpy.context.object.data.materials.append(M["ink"])
    block((1.82, -0.5, 0.06 + 6 * 0.105 + 0.55), (0.22, 0.02, 0.15), M["gold"], 9)
    lights(700); camera((0.4, -7.2, 2.6), (0.1, 0.2, 0.92), 32)
    render("hero", 2400, 860)

# ---- panel objects, each on its own coloured sweep
def panel(name, ground, build, cam=((0, -4.2, 2.2), (0, 0, 0.45), 55)):
    if not want(name): return
    reset(); mats(); random.seed(len(name)); cyclo(ground); build(); lights(520); camera(*cam); render(name, 1200, 1000)

def b_share():  # a slip goes into a closed box; the name card stays outside, face down
    block((0, 0.2, 0.45), (1.1, 0.8, 0.9), M["teal"], 1)
    block((0, -0.21, 0.82), (0.5, 0.03, 0.05), M["ink"], 2)  # slot
    block((0.05, -0.24, 1.0), (0.42, 0.02, 0.34), M["cream"], 3)  # slip half in
    block((-0.95, -0.6, 0.03), (0.42, 0.3, 0.03), M["gold"], 4)  # name card, set aside
def b_understand():  # magnifier over three gold among many
    for i in range(26):
        pebble((random.uniform(-1.4, 1.4), random.uniform(-0.9, 0.9), 0.05), M["stone"] if i % 3 else M["cream"], 0.09, i, rot=i)
    for i, (x, y) in enumerate([(0.15, 0.05), (0.33, -0.08), (0.2, -0.22)]):
        pebble((x, y, 0.06), M["gold"], 0.1, 50 + i)
    bpy.ops.mesh.primitive_torus_add(major_radius=0.42, minor_radius=0.06, location=(0.24, -0.08, 0.75), rotation=(math.radians(70), 0, 0))
    bpy.context.object.data.materials.append(M["teal"]); lumpy(bpy.context.object, 0.01, 0.3, 61)
    bpy.ops.mesh.primitive_cylinder_add(radius=0.06, depth=0.9, location=(0.85, -0.35, 0.45), rotation=(0, math.radians(50), math.radians(20)))
    bpy.context.object.data.materials.append(M["teal"])
def b_act():  # tokens climb into steps, an ink flag at the top
    for s in range(4):
        for k in range(s + 1):
            pebble((-0.9 + s * 0.55, 0, 0.06 + k * 0.1), M["gold"] if s == 3 else M["cream"], 0.16, s * 10 + k, squash=0.5, rot=k)
    bpy.ops.mesh.primitive_cylinder_add(radius=0.012, depth=0.6, location=(0.75, 0, 0.75)); bpy.context.object.data.materials.append(M["ink"])
    block((0.86, 0, 0.98), (0.2, 0.02, 0.13), M["teal"], 5)
def b_trust():  # two blocks kept apart; nothing crosses the gap
    block((-0.62, 0, 0.35), (0.8, 0.8, 0.7), M["cream"], 1)
    block((0.62, 0, 0.35), (0.8, 0.8, 0.7), M["teal"], 2)
    pebble((-0.62, 0, 0.78), M["gold"], 0.12, 3)
    for i in range(3): pebble((0.45 + i * 0.17, -0.1, 0.76), M["stone"], 0.07, 10 + i)

panel("share", srgb("#DDE7E5"), b_share)
panel("understand", srgb("#E9E1CC"), b_understand)
panel("act", srgb("#DCE3D6"), b_act)
panel("trust", srgb("#E3E0D8"), b_trust)

# ---- single pebbles on transparency, for the hero chips
for c in ("teal", "gold", "cream"):
    n = "pebble_" + c
    if want(n):
        reset(); mats(); pebble((0, 0, 0), M[c], 1.0, 4, squash=0.35)
        bpy.ops.object.light_add(type="AREA", location=(-2, -2, 5)); bpy.context.object.data.energy = 900; bpy.context.object.data.size = 5
        bpy.ops.object.camera_add(location=(0, 0, 6)); cam = bpy.context.object; cam.data.type = "ORTHO"; cam.data.ortho_scale = 2.6
        bpy.context.scene.camera = cam
        w = bpy.data.worlds.new("W"); bpy.context.scene.world = w; w.use_nodes = True
        w.node_tree.nodes["Background"].inputs["Strength"].default_value = 0.6
        render(n, 640, 400, transparent=True)
