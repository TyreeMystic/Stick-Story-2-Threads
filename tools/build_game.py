# Makes game/index.html: the small engine + the peer library + every game file, in one page.
import pathlib
root = pathlib.Path(__file__).resolve().parent.parent
T = root / "tools"
rd = lambda f: (T / f).read_text(encoding="utf-8")
src = rd("engine.html")
peer = rd("vendor/peerjs-1.5.4.min.js").split("//# sourceMappingURL=")[0]
assert "</script" not in peer.lower()
src = src.replace("</head>", "<script>" + peer + "</script></head>", 1)
ver = rd("version.txt").strip()
assert src.count("const GAME_VERSION='0';") == 1
src = src.replace("const GAME_VERSION='0';", "const GAME_VERSION='" + ver + "';")
FILES = ["part5_sounds.js", "part5_music.js", "part5_snd.js", "part5_fx.js", "part5_world.js", "part5_art.js",
         "part5_rig.js", "part5_fits.js", "part5_fits2.js", "part5_fits3.js", "part5_fits4.js", "part5_cast.js", "part5_folk.js", "part5_game.js",]
# pieces that live inside part5_game.js
IN = {'NET5': ['part5_net.js', 'part5_crew.js', 'part5_vs.js', 'part5_friends.js', 'part5_emote.js', 'part5_duo.js', 'part5_combat.js', 'part5_deep.js', 'part5_style.js', 'part5_living.js', 'part5_modes.js', 'part5_sofar.js', 'part5_kira.js'],
      'STORY5': ['part5_story.js'],
      'ROOMS5': ['part5_rooms.js'],
      'LIFE5': ['part5_life.js'],
      'TREE5': ['part5_tree.js'],
      'LAIR5': ['part5_lair.js'],
      'GIFT5': ['part5_gifts.js'],
      'CH5': ['part5_fire.js', 'part5_ch.js', 'part5_ch3.js', 'part5_ch4.js', 'part5_moves.js', 'part5_moves2.js', 'part5_ch5.js', 'part5_ch6.js', 'part5_bg6.js', 'part5_ch7.js', 'part5_hp.js', 'part5_guide.js', 'part5_coat.js', 'part5_skills.js', 'part5_foes.js', 'part5_pan.js', 'part5_weap.js', 'part5_under.js', 'part5_nell.js', 'part5_ntree.js', 'part5_nwfx.js', 'part5_nfight.js', 'part5_fin.js', 'part5_viol.js', 'part5_more.js', 'part5_hard.js', 'part5_fight.js', 'part5_extra.js', 'part5_endless.js', 'part5_hunt.js', 'part5_hunt2.js', 'own_front.js'],
      'ARTS5': ['part5_arts.js']}
def load(f):
    s = rd(f)
    for k, fs in IN.items():
        s = s.replace("/*" + k + "*/", "".join(rd(x) for x in fs))
    return s
patch = "\n".join(load(f) for f in FILES)
assert src.count("/*GAME*/") == 1 and "</script" not in patch.lower()
src = src.replace("/*GAME*/", patch)
(root / "game").mkdir(exist_ok=True)
(root / "game" / "index.html").write_text(src, encoding="utf-8")
print("game/index.html built")
