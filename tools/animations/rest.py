"""Where each finished badge moves while it rests. Never changes the still itself.
Writes prototypes/animations/rest.json (what moves, how far, how slowly) and <slug>/rest.webp (four soft grey maps of where).
Usage: python3 rest.py [slug ...]
A park is a list of up to four moves: (kind, area, amount, seconds, x, y). The kinds are explained at the top of player/rest.js.
Areas: (x0,y0,x1,y1) box · [(x,y),...] outline · 'name' a piece already cut for the ceremony · all_(a,b) · both(a,b) · but(a,b) · cut([...]) exact edge of the thing inside
a loose outline · near(a,[(x,y),...],tolerance) only the printed colours found at those points · ink(a,(hue0,hue1,sat0,sat1,val0,val1),...) only those colours · stars(a) small bright specks.
Animals, people and vehicles cut for the ceremony never bend with the wind or water around them. HOLD lists more things that must stay solid; FREE lists pieces that may move."""
import sys, os, json
from concurrent.futures import ProcessPoolExecutor
import numpy as np, cv2
from cut import outline, shape, pick, WIN, OUT, H, W
all_ = lambda *a: ('all', *a); both = lambda *a: ('both', *a); but = lambda *a: ('but', *a); cut = lambda p: ('cut', p); near = lambda a, p, tol=24, close=11: ('near', a, p, tol, close); stars = lambda a, big=28: ('stars', a, big); ink = lambda a, *sel: ('ink', a, sel)
X0, Y0, MW, MH, Q = 112, 104, 896, 964, 4
CREATURE = ('turn', 'swing', 'breathe', 'bob')
box = lambda a, b, c, d: [(a, b), (c, b), (c, d), (a, d)]
# How lively the whole wall is: (times the amount, times the speed) for each kind. The plans in P stay in gentle numbers, and this turns them all up or down together.
LIVELY = {'drift': (2.2, 1.35), 'sway': (2, 1.15), 'rustle': (2, 1.15), 'water': (1.7, 1.15), 'waft': (1.7, 1.1), 'curtain': (2, 1.3), 'bob': (1.9, 1.1), 'turn': (1.55, 1.1), 'swing': (1.7, 1.1), 'breathe': (1.8, 1), 'flow': (1.35, 1.1), 'glow': (1.7, 1), 'twinkle': (1, 1.15)}
HOLD = {
 'capitol-reef': [(118, 250, 170, 910)], 'guadalupe-mountains': [[(588, 350), (680, 288), (800, 268), (1000, 330), (1000, 600), (545, 600)]],
 'yellowstone': [cut(box(590, 735, 985, 965)), [(140, 1062), (170, 960), (240, 935), (310, 960), (345, 1062)]],
 'yosemite': [cut(box(840, 790, 985, 880)), (398, 775, 462, 872)],
 'glacier': [(118, 905, 1000, 1062), [(215, 940), (240, 870), (330, 865), (350, 940)]],
 'olympic': [], 'kings-canyon': [(315, 850, 485, 925), (735, 900, 925, 985), (118, 960, 330, 1062)],
 'everglades': [(165, 812, 575, 892), cut(box(465, 860, 990, 958))], 'virgin-islands': [(200, 800, 335, 1062)], 'congaree': [[(118, 1062), (118, 780), (210, 770), (300, 850), (340, 950), (430, 985), (430, 1062)]],
 'petrified-forest': [(135, 480, 640, 962)], 'redwood': [[(118, 118), (338, 118), (348, 600), (400, 950), (118, 950)], [(545, 185), (640, 185), (650, 290), (545, 290)]],
 'voyageurs': [[(470, 830), (1000, 780), (1000, 960), (900, 1000), (700, 1062), (400, 1062), (560, 960)]],
 'katmai': [(150, 905, 400, 1062)], 'gateway-arch': [(320, 940, 1000, 985), (590, 860, 1000, 970), [(500, 800), (520, 690), (620, 660), (730, 690), (740, 800)]],
 'ocmulgee-mounds': [[(325, 340), (550, 385), (430, 405), (440, 600), (425, 690), (375, 750), (335, 765), (365, 975), (300, 975), (315, 770), (190, 815), (150, 800), (250, 600), (385, 540), (325, 410)], (300, 955, 370, 985), (440, 440, 1000, 690)],
 'gates-of-the-arctic': [cut(box(205, 720, 315, 930)), (140, 900, 500, 1062)], 'pinnacles': [], 'badlands': [], 'new-river-gorge': [],
}
FREE = {'denali': ['cl'], 'haleakala': ['cl'], 'congaree': ['flies'], 'mount-rainier': ['meadow'], 'shenandoah': ['leaf'], 'everglades': ['flock', 'bill'], 'channel-islands': ['bloom'], 'biscayne': ['fish'], 'capitol-reef': ['cherry'], 'joshua-tree': ['bl', 'br', 'sl', 'sr'], 'great-basin': ['star', 'tree'], 'pinnacles': ['wl', 'wr'], 'bryce-canyon': ['c1', 'c2', 'c3'], 'wrangell-st-elias': ['peak'], 'grand-teton': ['peaks']}
P = {
'yellowstone': [('flow', [(420, 140), (600, 140), (670, 300), (620, 440), (585, 600), (560, 632), (480, 632), (420, 540), (370, 320)], (0, -10), 3.8), ('turn', cut([(596, 752), (660, 742), (690, 760), (705, 890), (640, 915), (596, 880)]), 2.6, 8, 700, 800), ('sway', (118, 890, 1000, 1062), 7, 5, 1062, 150), ('drift', all_((125, 290, 380, 440), (640, 250, 865, 520)), 11, 12)],
'sequoia': [('swing', both('squirrel', [(838, 860), (870, 820), (985, 820), (985, 960), (905, 1000), (850, 960)]), 4, 4.2, 860, 985), ('turn', both('squirrel', (725, 850, 822, 955)), 4, 6.5, 825, 945), ('rustle', ink((118, 900, 830, 1062), (32, 85, 50, 255, 30, 200)), 4.5, 5), ('glow', ink((118, 118, 1000, 860), (12, 32, 20, 255, 190, 255)), .06, 5)],
'yosemite': [('flow', [(405, 185), (475, 185), (500, 390), (545, 545), (640, 555), (650, 690), (530, 690), (515, 560), (470, 480), (425, 390)], (2, 24), 2.2), ('drift', but((300, 720, 1000, 850), (290, 700, 392, 790)), 13, 10), ('turn', 'head', 4, 7, 698, 875), ('rustle', (118, 630, 380, 900), 4.5, 6)],
'mount-rainier': [('turn', both('marmot', [(300, 610), (420, 610), (420, 712), (375, 742), (300, 735)]), 5, 7.5, 345, 738), ('sway', (430, 560, 1000, 1062), 8, 5.5, 1062, 450), ('drift', (300, 200, 820, 302), 12, 11)],
'crater-lake': [('water', near([(118, 525), (300, 480), (560, 462), (800, 478), (1000, 515), (1000, 1000), (118, 1000)], [(250, 650), (500, 700)], 26, 17), 4, 6), ('turn', both('bird', (590, 630, 695, 712)), 6, 7, 685, 705), ('drift', (118, 150, 840, 368), 14, 12), ('rustle', (840, 290, 1000, 420), 4, 5)],
'wind-cave': [('sway', all_((118, 470, 700, 645), (870, 335, 1000, 645)), 10, 4.6, 650, 190), ('turn', both('bird', (630, 345, 738, 435)), 5, 6.5, 728, 440), ('drift', (118, 150, 1000, 352), 14, 12)],
'mesa-verde': [('drift', but((440, 190, 1000, 434), (430, 345, 540, 440)), 15, 13), ('rustle', all_((118, 245, 390, 375), (400, 370, 520, 440)), 4, 6), ('sway', ink((118, 820, 760, 1062), (28, 80, 40, 255, 30, 190)), 7, 5, 1062, 190)],
'glacier': [('water', (118, 575, 1000, 900), 3.4, 5.5), ('turn', both('goat', (325, 745, 400, 815)), 6, 7, 345, 818), ('sway', all_((118, 690, 212, 905), (385, 820, 460, 905)), 8, 5, 925, 230), ('drift', near((330, 160, 960, 400), [(500, 210), (610, 215), (640, 300)], 24), 14, 12)],
'rocky-mountain': [('turn', both('pika', [(500, 720), (680, 710), (700, 850), (500, 900)]), 2.8, 6.5, 702, 850), ('breathe', both('pika', (670, 730, 930, 975)), 2.2, 3.4, 800, 970), ('drift', (118, 130, 1000, 480), 9, 12), ('flow', (500, 500, 690, 590), (-4, 16), 1.7)],
'hawaii-volcanoes': [('flow', near([(450, 480), (590, 470), (720, 380), (830, 340), (840, 160), (690, 170), (640, 300), (540, 310), (440, 400)], [(560, 400), (690, 260), (480, 440), (610, 380)], 30), (5, -8), 4.2), ('sway', (160, 690, 380, 915), 7, 5.2, 920, 190), ('turn', 'head', 6, 7, 716, 690), ('twinkle', all_(stars([(118, 130), (680, 130), (560, 290), (460, 380), (118, 430)]), ink((270, 390, 830, 485), (4, 22, 170, 255, 170, 255))), .55, 3.4)],
'lassen-volcanic': [('flow', near((260, 400, 1000, 650), [(560, 510), (440, 500), (700, 500)], 18), (3, -9), 4.4), ('water', all_((190, 835, 590, 925), (630, 925, 900, 1005)), 4, 5), ('turn', cut(box(782, 592, 842, 652)), 6, 6.5, 835, 656), ('drift', (180, 180, 1000, 312), 14, 12)],
'denali': [('drift', (118, 130, 1000, 320), 13, 13), ('turn', 'head', 3, 7, 345, 855), ('water', near((430, 770, 1000, 920), [(640, 800), (800, 870)], 26), 3.4, 5.5), ('sway', (760, 865, 1000, 1062), 7, 5, 1062, 200)],
'acadia': [('water', near([(118, 550), (430, 550), (420, 700), (260, 1062), (118, 1062)], [(180, 620), (150, 760), (140, 1000), (200, 800)], 26), 5, 4.6), ('turn', both('lob', (460, 870, 612, 1062)), 2.4, 6, 618, 935), ('drift', all_((118, 180, 690, 370), (118, 370, 560, 440)), 14, 12), ('rustle', (690, 820, 1000, 1062), 3.4, 5.4)],
'grand-canyon': [('turn', both('raven', (640, 715, 750, 800)), 6, 6.5, 672, 808), ('drift', (118, 170, 1000, 345), 14, 12), ('rustle', near((118, 630, 480, 965), [(220, 670), (360, 720), (180, 710)], 26, 5), 4, 5.5)],
'zion': [('water', [(230, 925), (560, 912), (800, 980), (760, 1062), (190, 1062)], 4, 4.6), ('rustle', (780, 380, 1000, 820), 4.5, 5), ('drift', near((290, 160, 540, 640), [(380, 220), (430, 290), (400, 450)], 26), 12, 12), ('rustle', ink((430, 150, 780, 900), (22, 60, 90, 255, 70, 255)), 4, 6)],
'hot-springs': [('turn', both('wren', (480, 795, 568, 862)), 7, 5, 578, 872), ('water', all_((230, 885, 490, 945), (660, 885, 850, 945)), 4, 3.6), ('glow', near(all_((370, 480, 760, 592), (360, 690, 790, 770)), [(425, 540), (555, 540), (420, 720)], 26), .075, 4.6), ('rustle', all_((128, 740, 330, 930), (780, 760, 1000, 940)), 4, 6)],
'bryce-canyon': [('swing', [(118, 180), (330, 120), (710, 180), (700, 350), (610, 420), (470, 420), (400, 380), (360, 490), (118, 500)], 1.5, 6.4, 90, 330), ('turn', both('bird', (735, 325, 785, 362)), 8, 6, 778, 372)],
'grand-teton': [('turn', 'head', 2.2, 7.5, 800, 745), ('water', (118, 705, 1000, 1000), 3.6, 5.5), ('sway', (128, 800, 300, 1062), 8, 4.8, 1062, 260), ('drift', near((118, 170, 1000, 465), [(300, 250), (240, 320), (850, 330), (440, 190)], 24), 13, 12)],
'carlsbad-caverns': [('rustle', [(240, 140), (800, 130), (880, 200), (880, 330), (800, 560), (620, 590), (590, 650), (530, 650), (500, 590), (240, 480)], 5, 2.8), ('bob', 'bat', 8, 2.8), ('glow', (150, 700, 970, 1040), .07, 5), ('drift', all_((118, 390, 235, 490), (820, 370, 1000, 470)), 12, 12)],
'great-smoky-mountains': [('turn', both('cub', (345, 820, 450, 905)), 5, 6.5, 362, 850), ('breathe', cut(box(585, 700, 900, 895)), 2.6, 5, 740, 895), ('drift', all_((130, 250, 435, 440), near((118, 480, 850, 740), [(640, 704), (380, 638)], 10)), 13, 13), ('rustle', (440, 130, 1000, 400), 4, 5.5)],
'shenandoah': [('rustle', ink((400, 130, 1000, 500), (0, 9, 120, 255, 60, 235), (172, 179, 120, 255, 60, 235)), 6, 5), ('turn', 'head', 3.6, 7, 776, 790), ('drift', but((118, 250, 700, 478), [(118, 400), (260, 400), (300, 490), (118, 490)], (580, 230, 700, 360)), 12, 12), ('sway', (480, 930, 1000, 1062), 6, 5, 1062, 140)],
'olympic': [('water', (310, 655, 860, 800), 5, 4.6), ('rustle', but(near((118, 130, 1000, 700), [(560, 210), (700, 240), (870, 330), (150, 560)], 26, 7), (330, 480, 860, 720)), 4, 5.5), ('rustle', all_((128, 740, 470, 960), (790, 680, 1000, 890)), 4.5, 6), ('swing', both('slug', (728, 860, 800, 925)), 5, 5, 735, 918)],
'kings-canyon': [('turn', 'a', 6, 4.4, 385, 868), ('turn', 'b', -6, 5.6, 825, 932), ('water', all_((460, 735, 1000, 850), (320, 840, 1000, 1050)), 3.8, 4.6), ('rustle', (245, 130, 540, 400), 5, 5.5)],
'isle-royale': [('drift', near((118, 130, 1000, 580), [(300, 250), (560, 200), (600, 420), (250, 480)], 22), 16, 13), ('water', [(118, 850), (900, 850), (860, 935), (700, 975), (560, 1062), (118, 1062)], 4, 5), ('turn', 'moose', 6, 7, 688, 800), ('glow', (222, 622, 254, 662), .4, 4.4)],
'mammoth-cave': [('glow', [(180, 640), (330, 580), (480, 680), (540, 800), (500, 900), (260, 900), (150, 780)], .1, 2.8), ('swing', cut(box(655, 850, 895, 980)), 2.6, 3.8, 740, 925), ('water', (430, 850, 1000, 990), 3.6, 4.6)],
'big-bend': [('sway', (690, 400, 1000, 960), 8, 5, 950, 600), ('turn', both('bird', (530, 680, 720, 795)), 4, 6, 572, 795), ('swing', both('bird', (130, 755, 335, 895)), 2.4, 4.6, 360, 845), ('twinkle', stars((560, 150, 870, 340)), .5, 3.6)],
'ocmulgee-mounds': [('turn', [(328, 345), (550, 380), (550, 402), (425, 408), (388, 425), (395, 470), (350, 475), (325, 410)], 3, 7.5, 385, 480), ('water', (118, 695, 1000, 1062), 3.4, 5.5), ('sway', [(118, 1062), (118, 815), (190, 815), (255, 870), (300, 935), (285, 1062)], 7, 5, 1062, 250), ('rustle', [(118, 210), (430, 210), (440, 480), (300, 530), (118, 520)], 4, 5.5)],
'everglades': [('rustle', 'flock', 6, 3.2), ('turn', 'head', 5, 7, 392, 712), ('water', (118, 740, 1000, 1045), 3.6, 5), ('sway', all_((118, 790, 240, 1062), (240, 940, 380, 1062), (700, 960, 860, 1062)), 8, 4.8, 1062, 270)],
'virgin-islands': [('water', near([(118, 600), (960, 600), (960, 720), (700, 900), (480, 1000), (118, 1000)], [(600, 700), (450, 640), (560, 900), (800, 750), (400, 700), (240, 640)], 30, 15), 4, 5), ('bob', [(450, 760), (560, 750), (640, 780), (700, 830), (640, 865), (480, 865)], 4.5, 4.4), ('turn', 'head', 4, 7, 292, 728), ('drift', [(130, 340), (330, 175), (760, 165), (780, 240), (640, 330), (560, 400), (130, 400)], 12, 12)],
'haleakala': [('drift', but(ink((118, 440, 1000, 780), (0, 40, 0, 105, 195, 255)), [(490, 1015), (490, 800), (560, 720), (740, 670), (900, 700), (980, 840), (960, 1015)]), 15, 14), ('sway', (500, 690, 960, 1010), 6, 5.6, 1010, 310)],
'petrified-forest': [('drift', (118, 170, 1000, 455), 16, 13), ('sway', (118, 890, 1000, 1062), 7, 5, 1062, 130)],
'canyonlands': [('water', [(118, 548), (250, 575), (350, 660), (430, 735), (470, 765), (540, 670), (690, 580), (760, 585), (620, 700), (520, 790), (545, 1062), (425, 1062), (425, 800), (280, 725), (240, 670), (118, 610)], 4, 4.6), ('turn', both('ram', [(680, 400), (795, 400), (800, 480), (780, 530), (680, 530)]), 4, 7, 775, 515), ('drift', (180, 215, 950, 305), 13, 12), ('rustle', all_((118, 850, 265, 1000), (780, 770, 1000, 860), (830, 950, 1000, 1050)), 4, 5.5)],
'north-cascades': [('drift', near((118, 160, 1000, 420), [(300, 220), (420, 210), (750, 250), (720, 325)], 15, 5), 14, 13), ('turn', both('big', (723, 800, 795, 914)), 4, 6.5, 800, 850), ('water', near((118, 930, 640, 1062), [(330, 975), (250, 980)], 24), 3.6, 5), ('rustle', near((118, 380, 1000, 1000), [(160, 500), (890, 640), (150, 720)], 30, 5), 3, 5)],
'redwood': [('turn', 'head', 2.4, 7.5, 705, 800), ('rustle', (140, 890, 640, 1050), 4.5, 5.5), ('drift', near((340, 190, 1000, 860), [(400, 260), (640, 420), (430, 500), (700, 620)], 20), 13, 13), ('glow', ink((340, 180, 980, 900), (13, 27, 110, 255, 170, 255)), .05, 6)],
'arches': [('turn', both('lizard', (795, 780, 915, 862)), 8, 5.5, 812, 872), ('breathe', both('lizard', (600, 840, 850, 985)), 4, 2.8, 720, 980), ('waft', (440, 680, 880, 712), 3.4, 3), ('glow', ink((118, 690, 1000, 1000), (14, 32, 110, 255, 200, 255)), .06, 7)],
'capitol-reef': [('waft', (196, 715, 295, 890), 7, 3.6), ('rustle', (690, 550, 1000, 1010), 5, 5), ('drift', all_((165, 180, 660, 310), (165, 290, 440, 388)), 14, 12), ('rustle', near((180, 390, 450, 630), [(280, 460), (330, 500), (240, 520)], 28), 4, 5.8)],
'guadalupe-mountains': [('drift', [(140, 290), (330, 230), (560, 180), (740, 150), (800, 180), (790, 262), (690, 285), (600, 400), (560, 530), (300, 545), (140, 545)], 13, 11), ('rustle', all_((118, 670, 500, 1062), (500, 870, 680, 960)), 4.5, 5), ('rustle', (790, 540, 1000, 890), 4.5, 5.6)],
'voyageurs': [('curtain', [(118, 290), (330, 120), (790, 120), (1000, 290), (1000, 400), (880, 430), (800, 530), (720, 540), (600, 505), (480, 515), (390, 495), (340, 440), (230, 410), (118, 480)], 13, 9), ('turn', both('loon', [(365, 660), (545, 660), (545, 730), (460, 800), (365, 800)]), 4.4, 7, 410, 800), ('water', (118, 590, 1000, 1000), 3.6, 5.5), ('sway', all_((118, 890, 260, 1062), (890, 900, 1000, 1062)), 8, 4.8, 1062, 160)],
'badlands': [('turn', 'fer', 6.5, 6, 715, 928), ('turn', 'h3', -6, 7.4, 552, 928), ('turn', 'h1', 6, 8.6, 235, 928), ('sway', (118, 960, 1000, 1062), 8, 4.6, 1062, 100)],
'theodore-roosevelt': [('turn', 'head', 5.5, 7, 378, 815), ('drift', (118, 160, 1000, 470), 15, 13), ('sway', all_((118, 760, 225, 1062), (440, 950, 1000, 1062)), 8, 4.8, 1062, 300), ('water', near((480, 780, 1000, 940), [(620, 850), (850, 880), (560, 820)], 26), 3.6, 5)],
'channel-islands': [('water', [(118, 488), (510, 488), (510, 530), (440, 610), (430, 650), (500, 710), (510, 760), (450, 835), (118, 835)], 4.4, 5), ('turn', both('fox', [(615, 705), (735, 700), (735, 815), (615, 815)]), 4.5, 6.5, 735, 790), ('sway', (118, 830, 1000, 1062), 8, 5, 1062, 230), ('drift', near((118, 150, 1000, 440), [(400, 220), (680, 200), (300, 280), (250, 390)], 22), 14, 13)],
'biscayne': [('rustle', (450, 490, 1000, 720), 5.5, 4), ('bob', 'mana', 6, 6.5), ('water', (380, 200, 700, 480), 4.6, 5), ('rustle', ink((250, 720, 1000, 1055), (0, 8, 90, 255, 150, 255), (168, 179, 90, 255, 150, 255), (17, 30, 130, 255, 180, 255), (125, 165, 50, 255, 90, 255)), 4, 5.6)],
'gates-of-the-arctic': [('curtain', [(340, 112), (880, 112), (880, 410), (800, 435), (720, 515), (610, 660), (578, 700), (540, 650), (450, 490), (380, 385), (340, 320)], 12, 9), ('sway', all_((830, 890, 1000, 1062), (118, 860, 200, 1062), (570, 970, 700, 1062)), 8, 4.8, 1062, 170), ('water', near((330, 760, 900, 1062), [(520, 850), (600, 960), (450, 800)], 24), 3.4, 5)],
'glacier-bay': [('turn', both('seal', [(385, 800), (500, 800), (500, 860), (440, 890), (385, 880)]), 5, 6.5, 400, 885), ('drift', (200, 200, 1000, 345), 13, 13), ('water', near((118, 725, 1000, 1062), [(300, 780), (600, 830), (650, 960)], 26, 9), 4.2, 5), ('swing', both('tail', (710, 640, 950, 735)), 2.4, 6, 830, 775)],
'katmai': [('flow', near((118, 700, 1000, 880), [(300, 735), (420, 800), (700, 850), (180, 720)], 36, 5), (0, 12.6), 1.9), ('turn', cut([(560, 540), (650, 530), (700, 590), (690, 680), (560, 670)]), 4, 6.5, 705, 625), ('water', near((300, 880, 1000, 1062), [(600, 905), (450, 960), (700, 1040)], 26, 9), 4.4, 3), ('drift', (150, 190, 890, 385), 13, 12)],
'kenai-fjords': [('turn', both('puffin', (605, 685, 735, 775)), 6, 6, 685, 785), ('water', but(near((118, 690, 1000, 1062), [(300, 800), (500, 760), (180, 900)], 26, 13), [(310, 1062), (370, 915), (560, 880), (1000, 820), (1000, 1062)]), 5, 4.4), ('sway', but(near(all_((760, 760, 1000, 1062), (500, 850, 620, 925)), [(960, 960), (870, 1000), (930, 810), (560, 880)], 34, 7), (780, 825, 880, 890)), 10, 4.6, 1062, 300), ('drift', (118, 170, 1000, 360), 14, 12)],
'kobuk-valley': [('drift', (118, 230, 1000, 510), 15, 13), ('turn', both('c7', (875, 600, 955, 662)), 7, 6.5, 884, 655), ('turn', both('c1', (285, 725, 345, 775)), -7, 8, 292, 768), ('sway', [(600, 1062), (640, 980), (740, 910), (800, 860), (860, 890), (900, 820), (940, 740), (1000, 730), (1000, 1062)], 8, 5, 1062, 300)],
'lake-clark': [('bob', 'plane', 4, 5), ('bob', all_('loon', 'refl'), 3.4, 4.2), ('water', (118, 650, 1000, 1000), 3.4, 5), ('sway', all_((130, 715, 290, 1040), (820, 725, 1000, 1040)), 8, 4.8, 1050, 330)],
'wrangell-st-elias': [('turn', cut([(215, 660), (290, 660), (290, 720), (245, 745), (215, 730)]), 8, 6.5, 232, 742), ('glow', ink((420, 500, 740, 1040), (14, 36, 40, 200, 185, 255)), .2, 4.4), ('water', (270, 1005, 560, 1052), 6, 2.6), ('rustle', (200, 890, 320, 1000), 4, 5)],
'great-basin': [('twinkle', stars(but((118, 130, 1000, 700), 'tree', (380, 560, 620, 760))), .8, 5), ('rustle', near([(590, 305), (700, 250), (960, 250), (960, 410), (560, 410)], [(640, 350), (780, 320), (720, 350)], 26), 4.5, 5), ('sway', all_((820, 740, 1000, 900), (820, 900, 1000, 1062), (118, 930, 230, 1062)), 5, 5, 1062, 300)],
'american-samoa': [('swing', 'fox', 2.8, 5.5, 305, 268), ('water', (118, 715, 1000, 795), 4.4, 4.6), ('rustle', (118, 810, 1000, 1050), 4.4, 5), ('rustle', all_((370, 130, 610, 360), (118, 300, 250, 560)), 4.4, 5.6)],
'dry-tortugas': [('bob', all_((530, 310, 655, 395), [(630, 220), (740, 220), (870, 300), (870, 430), (800, 420), (690, 330)]), 8, 4.6), ('bob', 'turtle', 6, 5.6), ('water', near(all_((118, 425, 1000, 500), (118, 640, 640, 1062)), [(300, 450), (200, 780), (450, 700), (400, 1000)], 32, 13), 4, 5), ('drift', (118, 160, 510, 410), 13, 12)],
'saguaro': [('turn', 'face', 4, 4.6, 572, 748), ('drift', all_((745, 230, 1000, 640), (118, 330, 245, 640)), 13, 12), ('sway', all_((118, 900, 225, 1062), (320, 920, 378, 1062), (556, 930, 665, 1062), (900, 940, 1000, 1062)), 7, 5, 1062, 170), ('rustle', ink(all_((240, 210, 390, 300), (555, 230, 685, 330), (240, 440, 370, 535), (595, 470, 730, 560)), (0, 179, 0, 110, 215, 255), (8, 26, 110, 255, 200, 255)), 4, 4)],
'death-valley': [('drift', (118, 200, 1000, 368), 17, 14), ('waft', (118, 390, 1000, 560), 5, 2.8)],
'joshua-tree': [('rustle', near(all_((290, 180, 395, 290), (620, 170, 745, 290), (700, 280, 810, 395), (820, 365, 935, 455), (490, 520, 590, 600)), [(340, 245), (680, 230), (750, 340), (880, 410), (540, 560)], 30), 8, 2.6), ('rustle', ink((130, 150, 860, 660), (8, 34, 0, 95, 210, 255)), 4, 5.4), ('sway', ink((118, 780, 1000, 1062), (30, 95, 45, 255, 40, 220)), 7, 5, 1000, 210)],
'black-canyon-of-the-gunnison': [('turn', both('falcon', (685, 645, 780, 712)), 7, 6, 728, 722), ('water', near((340, 700, 480, 1062), [(415, 830), (400, 1020)], 34), 5, 3.6), ('drift', near((330, 140, 640, 640), [(470, 230), (520, 200), (440, 450)], 28), 15, 10), ('rustle', all_((600, 770, 680, 840), (690, 850, 790, 930), (890, 730, 1000, 800)), 6, 5)],
'cuyahoga-valley': [('bob', all_('heron', (600, 310, 815, 480)), 8, 5), ('flow', (245, 490, 308, 640), (0, 18), 1.8), ('water', ink((118, 640, 640, 1062), (0, 179, 0, 75, 185, 255)), 4, 4), ('sway', (560, 900, 1000, 1062), 7, 5, 1062, 170)],
'congaree': [('turn', 'face', 9, 6.5, 810, 322), ('twinkle', both(stars((130, 170, 1000, 660), 13), ink((118, 118, 1000, 660), (16, 34, 135, 255, 172, 255))), .9, 4), ('water', (118, 720, 1000, 1000), 3.6, 5), ('rustle', ink((118, 130, 1000, 470), (22, 50, 60, 255, 60, 165)), 5, 6)],
'great-sand-dunes': [('turn', both('rat', (600, 840, 705, 940)), 3.4, 6, 705, 905), ('water', [(118, 850), (560, 790), (1000, 735), (1000, 805), (600, 845), (440, 940), (118, 945)], 5, 4.4), ('sway', (145, 660, 385, 1062), 9, 5, 1062, 400), ('drift', all_((240, 185, 550, 320), (118, 320, 420, 405), (760, 280, 1000, 405)), 13, 12)],
'pinnacles': [('turn', both('condor', (540, 250, 620, 318)), 7, 6, 572, 325), ('turn', both('jay', (785, 815, 845, 862)), 9, 4.6, 838, 868), ('rustle', all_(both('wl', (118, 250, 330, 440)), both('wr', (780, 250, 1000, 440)), ink(all_((118, 790, 350, 1062), (600, 790, 1000, 1062)), (22, 85, 12, 130, 45, 200))), 4.6, 4.6), ('drift', (250, 130, 960, 258), 12, 13)],
'gateway-arch': [('bob', cut(box(550, 335, 715, 470)), 9, 4.8), ('water', (118, 900, 1000, 1055), 4.4, 4.8), ('drift', near((118, 200, 1000, 720), [(500, 350), (640, 480), (700, 560), (560, 670), (190, 350)], 24), 13, 13)],
'indiana-dunes': [('water', near([(118, 525), (850, 525), (560, 680), (330, 800), (118, 830)], [(200, 600), (400, 580), (300, 680)], 30, 13), 5, 4.8), ('turn', both('a', (355, 675, 460, 750)), 5, 6.5, 428, 765), ('sway', all_((770, 470, 1000, 720), (700, 720, 1000, 1062), (118, 950, 560, 1062)), 6, 4.6, 1100, 560), ('drift', (118, 170, 1000, 440), 15, 13)],
'white-sands': [('sway', (600, 290, 860, 665), 8, 5.4, 668, 370), ('drift', all_((118, 290, 280, 480), (825, 290, 1000, 480)), 16, 11), ('breathe', [(180, 960), (330, 860), (480, 850), (480, 900), (330, 1030), (180, 1040)], 2.4, 5, 330, 1030), ('glow', [(803, 461), (794, 529), (768, 592), (726, 610), (672, 610), (609, 610), (541, 610), (473, 610), (410, 610), (356, 610), (314, 592), (288, 529), (279, 461), (288, 393), (314, 330), (356, 276), (410, 234), (473, 208), (541, 199), (609, 208), (672, 234), (726, 276), (768, 330), (794, 393)], .045, 5)],
'new-river-gorge': [('bob', cut([(655, 150), (720, 150), (850, 300), (850, 345), (760, 330), (670, 300)]), 9, 4.8), ('bob', 'raft', 6, 2.8), ('water', near((260, 870, 950, 1062), [(420, 920), (700, 910), (450, 1000), (840, 960)], 34), 5, 2.6), ('rustle', all_((118, 710, 320, 1050), (870, 890, 1000, 1050)), 4, 5.4)],
'chiricahua': [('swing', cut([(870, 670), (990, 670), (990, 800), (960, 855), (890, 850)]), 4.4, 4.4, 915, 858), ('turn', both('trogon', (280, 278, 365, 335)), 7, 6.5, 318, 345), ('rustle', all_((330, 130, 560, 480), (118, 160, 290, 330), (118, 480, 220, 640), (118, 890, 270, 1010)), 4, 5.4), ('drift', near((520, 118, 1000, 420), [(650, 180), (800, 230), (700, 300), (900, 330)], 26), 11, 13)],
}
def area(im, a, slug):
    if isinstance(a, str):
        m = np.zeros((H, W), np.uint8); x, y = next(l['at'] for l in json.load(open(f'{OUT}/{slug}/scene.json'))['layers'] if l.get('img', l['id']) == a); p = cv2.imread(f'{OUT}/{slug}/{a}.webp', -1)[..., 3]; m[y:y + p.shape[0], x:x + p.shape[1]] = (p > 100) * 255; return m
    if isinstance(a, list): return shape(a)
    if isinstance(a[0], (int, float)): return shape(('box', *a))
    k, r = a[0], a[1:]
    if k == 'cut': return outline(im, {'p': r[0]})
    if k in ('all', 'both', 'but'):
        m = area(im, r[0], slug)
        for b in r[1:]: n = area(im, b, slug); m = m | n if k == 'all' else m & n if k == 'both' else m & ~n
        return m
    m = area(im, r[0], slug)
    if k == 'ink':
        q = cv2.medianBlur(im, 5); n = np.zeros((H, W), np.uint8)
        for sel in r[1]: n |= pick(q, sel)
        return cv2.morphologyEx(cv2.morphologyEx(n & m, cv2.MORPH_CLOSE, disc(4)), cv2.MORPH_OPEN, disc(1))
    g = cv2.cvtColor(im, cv2.COLOR_BGR2Lab).astype(np.float32)
    if k == 'stars':
        L = g[..., 0]; hot = ((L - cv2.GaussianBlur(L, (0, 0), 14) > 22) & (m > 0)).astype(np.uint8); n, lab, st, _ = cv2.connectedComponentsWithStats(hot); return cv2.dilate(np.isin(lab, [i for i in range(1, n) if 3 <= st[i, 4] <= 260 and max(st[i, 2:4]) < r[1]]).astype(np.uint8) * 255, np.ones((5, 5)))
    _, pts_, tol, close = r; s = cv2.medianBlur(im, 5); s = cv2.cvtColor(s, cv2.COLOR_BGR2Lab).astype(np.float32); d = np.min([np.linalg.norm(s - np.median(s[y - 4:y + 5, x - 4:x + 5].reshape(-1, 3), 0), axis=2) for x, y in pts_], 0)
    n = cv2.morphologyEx(((d < tol) & (m > 0)).astype(np.uint8) * 255, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (close, close))); n = cv2.morphologyEx(n, cv2.MORPH_OPEN, np.ones((3, 3))); return n & m
disc = lambda r: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * r + 1, 2 * r + 1)); blur = lambda m, s: cv2.GaussianBlur(m.astype(np.float32) / 255, (0, 0), s)
def slope(s, k, grow=False):
    # The strongest area that never rises faster than k per pixel, so nothing can fold over itself: held inside the first area, or with grow reaching out around it
    best = np.zeros_like(s) if grow else np.ones_like(s)
    for c in np.linspace(0, 1, 21):
        far = cv2.distanceTransform(((s < c) if grow else (s > c + .01)).astype(np.uint8), cv2.DIST_L2, 5) if ((s >= c) if grow else (s <= c + .01)).any() else np.full_like(s, 1e6)
        best = np.maximum(best, c - k * far) if grow else np.minimum(best, c + k * far)
    return best
def lively(kind, amount, seconds, *rest):
    a, v = LIVELY[kind]; up = lambda n: round(min(n * a, .6 if kind == 'glow' else 1 if kind == 'twinkle' else 99), 2); return [kind, [up(n) for n in amount] if isinstance(amount, tuple) else up(amount), round(seconds / v, 2), *rest]
def build(slug):
    im = cv2.resize(cv2.imread(f'{OUT}/{slug}/still.webp'), (W, H), interpolation=cv2.INTER_AREA); moves = [(m[0], m[1], *lively(m[0], *m[2:])[1:]) for m in P[slug]]; assert 1 <= len(moves) <= 4
    try: names = {l.get('img', l['id']) for l in json.load(open(f'{OUT}/{slug}/scene.json'))['layers']}
    except FileNotFoundError: names = set()
    names = {n for n in names if n and os.path.exists(f'{OUT}/{slug}/{n}.webp')} - set(FREE.get(slug, [])); still = np.zeros((H, W), np.uint8)
    for a in [*names, *HOLD.get(slug, [])]: still |= area(im, a, slug)
    core = [area(im, m[1], slug) & WIN for m in moves]; room = cv2.distanceTransform(WIN, cv2.DIST_L2, 5)
    for m, c in zip(moves, core):
        if m[0] in CREATURE: still |= c
    still = cv2.dilate(still, disc(4)); out = []
    for (kind, a, amount, _, *at), c in zip(moves, core):
        assert c.any(), (slug, kind); ys, xs = np.nonzero(c); reach = np.hypot(xs - at[0], ys - at[1]).max() if kind in ('turn', 'swing', 'breathe') else 0
        far = 0 if kind in ('glow', 'twinkle') else reach * abs(amount) * .0175 if kind in ('turn', 'swing') else reach * amount * .01 if kind == 'breathe' else max(map(abs, amount)) / 2 if kind == 'flow' else 1.25 * amount
        if kind in CREATURE: s = slope(blur(cv2.dilate(c, disc(9)), 6), .65 / far, True)
        elif kind == 'twinkle': s = blur(c & ~still, 1.5)
        elif kind == 'glow': s = blur(c & ~still, 2 if isinstance(a, tuple) and a[0] in ('near', 'ink') else float(np.clip(np.sqrt((c > 0).sum()) / 11, 8, 34)))
        else:
            free = c & ~still; plain = isinstance(a, list) or isinstance(a[0], (int, float)) or a[0] == 'all' and not any(isinstance(b, tuple) and b[0] in ('near', 'ink') for b in a)
            # Leaves and flocks carry a little of the air around them; clouds and water stop short of whatever they touch
            s = blur(cv2.dilate(free, disc(7 + int(far / 2))), 5) if kind in ('rustle', 'sway') and not plain else blur(cv2.erode(free, disc(7 if plain or kind == 'drift' else 2)), 8 if plain else 6 if kind == 'drift' else 4)
            s *= 1 - np.clip(blur(cv2.dilate(still, disc(3)), 3) * 1.3, 0, 1)
        # Never reach so far that the frame or its shadow is pulled into the picture, or that the drawing folds or smears at an edge
        s = s * np.clip((room - 9) / (far * 1.8 + 6), 0, 1)
        if far and kind not in CREATURE: s = slope(s, .65 / far)
        assert (far * s <= np.maximum(room - 6, 0) + .01).all(), (slug, kind)
        if os.environ.get('V'): print(slug, kind, 'asks', round(far, 1), 'gets', round(float(np.percentile((far * s)[c > 0], 90)), 1))
        out.append(cv2.resize(s[Y0:Y0 + MH, X0:X0 + MW], (MW // Q, MH // Q), interpolation=cv2.INTER_AREA))
    while len(out) < 4: out.append(np.zeros_like(out[0]))
    cv2.imwrite(f'{OUT}/{slug}/rest.webp', np.clip(np.vstack([np.hstack(out[:2]), np.hstack(out[2:])]) * 255, 0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 80])
    return slug, [[k, *r] for k, _, *r in moves]
if __name__ == '__main__':
    order = [p['slug'] for p in json.load(open(f'{OUT}/parks.json'))]; assert set(order) == set(P), set(order) ^ set(P); f = f'{OUT}/rest.json'
    old = json.load(open(f)) if os.path.exists(f) and sys.argv[1:] else {}
    with ProcessPoolExecutor() as ex: old |= dict(ex.map(build, sys.argv[1:] or order))
    open(f, 'w').write('{\n' + ',\n'.join(f' "{s}": {json.dumps(old[s], separators=(",", ":"))}' for s in order) + '\n}\n'); print(len(old), 'parks at rest')
