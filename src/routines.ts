export interface Pose {
  id: string;
  name: string;
  emoji: string;
  imageUrl?: string;
  duration: number; // seconds
  instruction: string;
}

export interface Routine {
  id: string;
  title: string;
  category: string;
  bodyZones: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  duration: number; // total minutes
  poses: Pose[];
  icon: string;
}

export const routines: Record<string, Routine> = {
  // ============ DAILY ============
  daily: {
    id: 'daily',
    title: 'MORNING HIP OPENER',
    category: 'Daily',
    bodyZones: ['hips', 'full'],
    difficulty: 'beginner',
    duration: 14,
    icon: '🧘',
    poses: [
      {
        id: 'daily-1',
        name: 'PIGEON POSE RIGHT',
        emoji: '🧘',
        duration: 180,
        instruction: 'Bring your right shin forward, keeping the knee wide. Extend your left leg behind you. Breathe deeply and let your hips sink toward the floor.'
      },
      {
        id: 'daily-2',
        name: 'PIGEON POSE LEFT',
        emoji: '🧘',
        duration: 180,
        instruction: 'Switch sides. Bring your left shin forward, right leg extended back. Breathe and relax into the stretch.'
      },
      {
        id: 'daily-3',
        name: 'FROG POSE',
        emoji: '🐸',
        duration: 180,
        instruction: 'Come onto all fours. Slowly widen your knees, keeping ankles in line with knees. Lower onto your forearms. Breathe into the inner thighs.'
      },
      {
        id: 'daily-4',
        name: 'HAPPY BABY',
        emoji: '👶',
        duration: 120,
        instruction: 'Lie on your back. Grab the outside edges of your feet. Draw knees toward armpits. Rock gently side to side.'
      },
      {
        id: 'daily-5',
        name: "CHILD'S POSE",
        emoji: '🙏',
        duration: 180,
        instruction: 'Kneel and sit back on your heels. Reach arms forward and rest forehead on the floor. Breathe deeply and relax completely.'
      }
    ]
  },

  // ============ PRE-WORKOUT ============
  'warmup-bodyweight': {
    id: 'warmup-bodyweight',
    title: 'GENERAL WARMUP (BODYWEIGHT)',
    category: 'Pre-workout',
    bodyZones: ['full'],
    difficulty: 'beginner',
    duration: 7,
    icon: '🔥',
    poses: [
      {
        id: 'wb-1',
        name: 'JUMPING JACKS',
        emoji: '⭐',
        duration: 120,
        instruction: 'RAISE: Stand tall, jump feet wide while raising arms overhead. Jump back to start. Keep a steady rhythm. Goal: light sweat, elevated heart rate.'
      },
      {
        id: 'wb-2',
        name: "WORLD'S GREATEST STRETCH",
        emoji: '🌍',
        duration: 120,
        instruction: 'ACTIVATE & MOBILIZE: Lunge forward, place both hands inside front foot. Rotate torso, reach one arm to sky. 5 reps per side, alternating.'
      },
      {
        id: 'wb-3',
        name: 'GLUTE BRIDGES',
        emoji: '🍑',
        duration: 60,
        instruction: 'ACTIVATE: Lie on back, knees bent, feet flat. Drive through heels, squeeze glutes at top. 15 controlled reps. Feel glutes fire.'
      },
      {
        id: 'wb-4',
        name: 'LEG SWINGS',
        emoji: '🦵',
        duration: 60,
        instruction: 'MOBILIZE: Hold wall for balance. Swing leg front-to-back 10x, then side-to-side 10x. Switch legs. Keep core tight, controlled swings.'
      },
      {
        id: 'wb-5',
        name: 'SQUAT JUMPS',
        emoji: '💥',
        duration: 60,
        instruction: 'POTENTIATE: Squat down, explode up. Land soft, reset, repeat. 3 sets of 3 reps with short rest. Explosive but not exhausting.'
      }
    ]
  },

  'warmup-gym': {
    id: 'warmup-gym',
    title: 'GENERAL WARMUP (GYM)',
    category: 'Pre-workout',
    bodyZones: ['full'],
    difficulty: 'beginner',
    duration: 8,
    icon: '🏋️',
    poses: [
      {
        id: 'wg-1',
        name: 'ASSAULT BIKE OR ROWER',
        emoji: '🚴',
        duration: 150,
        instruction: 'RAISE: Moderate pace on assault bike or rowing machine. Build to a pace where nasal breathing becomes difficult. Light sweat by the end.'
      },
      {
        id: 'wg-2',
        name: 'BAND PULL-APARTS',
        emoji: '🎯',
        duration: 60,
        instruction: 'ACTIVATE: Hold band at chest height, arms extended. Pull apart until band touches chest, squeeze shoulder blades. 15 controlled reps.'
      },
      {
        id: 'wg-3',
        name: "WORLD'S GREATEST STRETCH",
        emoji: '🌍',
        duration: 120,
        instruction: 'MOBILIZE: Lunge, hands inside foot, rotate and reach. 5 per side. Open up hips, thoracic spine, and shoulders.'
      },
      {
        id: 'wg-4',
        name: 'BANDED MONSTER WALKS',
        emoji: '👹',
        duration: 60,
        instruction: 'ACTIVATE: Band around ankles or above knees. Quarter squat, step laterally. 10 steps each direction. Feel glutes burn.'
      },
      {
        id: 'wg-5',
        name: 'BOX JUMPS',
        emoji: '📦',
        duration: 90,
        instruction: 'POTENTIATE: Stand facing box. Swing arms, jump and land softly on top. Step down, reset. 3 sets of 3. Explosive, not tiring.'
      }
    ]
  },

  'warmup-cardio': {
    id: 'warmup-cardio',
    title: 'GENERAL WARMUP (CARDIO START)',
    category: 'Pre-workout',
    bodyZones: ['full'],
    difficulty: 'beginner',
    duration: 8,
    icon: '🏃',
    poses: [
      {
        id: 'wc-1',
        name: 'TREADMILL INCLINE WALK',
        emoji: '🚶',
        duration: 150,
        instruction: 'RAISE: Set treadmill to 10-15% incline, brisk walk pace. Or jog lightly outdoors. Build heat without exhausting yourself.'
      },
      {
        id: 'wc-2',
        name: 'HIP CIRCLES',
        emoji: '🔄',
        duration: 60,
        instruction: 'MOBILIZE: Stand on one leg, draw big circles with opposite knee. 10 forward, 10 backward each leg. Open up the hip capsule.'
      },
      {
        id: 'wc-3',
        name: "WORLD'S GREATEST STRETCH",
        emoji: '🌍',
        duration: 120,
        instruction: 'MOBILIZE: Lunge deep, hands inside foot, rotate torso and reach. 5 per side. The single best mobility drill.'
      },
      {
        id: 'wc-4',
        name: 'GLUTE BRIDGES',
        emoji: '🍑',
        duration: 60,
        instruction: 'ACTIVATE: Lie down, drive hips up, squeeze glutes hard at top. 15 reps. Wake up the posterior chain.'
      },
      {
        id: 'wc-5',
        name: 'BROAD JUMPS',
        emoji: '🦘',
        duration: 90,
        instruction: 'POTENTIATE: Swing arms and jump forward for distance. Stick the landing, walk back, repeat. 3 sets of 2. Explosive hip extension.'
      }
    ]
  },

  'warmup-jumprope': {
    id: 'warmup-jumprope',
    title: 'GENERAL WARMUP (JUMP ROPE)',
    category: 'Pre-workout',
    bodyZones: ['full'],
    difficulty: 'beginner',
    duration: 7,
    icon: '🪢',
    poses: [
      {
        id: 'wj-1',
        name: 'JUMP ROPE',
        emoji: '🪢',
        duration: 120,
        instruction: 'RAISE: Basic bounce or alternating feet. Find a rhythm you can maintain. If you trip, reset and continue. Build that sweat.'
      },
      {
        id: 'wj-2',
        name: 'ARM CIRCLES',
        emoji: '💫',
        duration: 60,
        instruction: 'MOBILIZE: Small circles forward 15x, backward 15x. Then large circles 10x each direction. Loosen shoulders and upper back.'
      },
      {
        id: 'wj-3',
        name: "WORLD'S GREATEST STRETCH",
        emoji: '🌍',
        duration: 120,
        instruction: 'MOBILIZE: Deep lunge, rotate and reach. 5 per side. Hit hips, hamstrings, thoracic spine, and hip flexors in one move.'
      },
      {
        id: 'wj-4',
        name: 'GLUTE BRIDGES',
        emoji: '🍑',
        duration: 60,
        instruction: 'ACTIVATE: On your back, feet flat, drive hips to ceiling. Squeeze glutes 2 seconds at top. 15 reps total.'
      },
      {
        id: 'wj-5',
        name: 'TUCK JUMPS',
        emoji: '🦵',
        duration: 60,
        instruction: 'POTENTIATE: Jump and drive knees toward chest. Land soft, reset. 3 sets of 3 reps. Quick and powerful.'
      }
    ]
  },

  'warmup-highintensity': {
    id: 'warmup-highintensity',
    title: 'GENERAL WARMUP (HIGH INTENSITY)',
    category: 'Pre-workout',
    bodyZones: ['full'],
    difficulty: 'intermediate',
    duration: 7,
    icon: '⚡',
    poses: [
      {
        id: 'wh-1',
        name: 'HIGH KNEES & BUTT KICKS',
        emoji: '🦵',
        duration: 90,
        instruction: 'RAISE: Alternate 30s high knees, 30s butt kicks, 30s high knees. Stay on balls of feet, pump arms. Get that heart rate up fast.'
      },
      {
        id: 'wh-2',
        name: 'MOUNTAIN CLIMBERS',
        emoji: '⛰️',
        duration: 60,
        instruction: 'RAISE & ACTIVATE: Plank position, drive knees to chest alternating. Controlled pace, not a sprint. Core engaged throughout.'
      },
      {
        id: 'wh-3',
        name: "WORLD'S GREATEST STRETCH",
        emoji: '🌍',
        duration: 120,
        instruction: 'MOBILIZE: Slow down. Deep lunge, rotate, reach. 5 per side. Contrast the intensity with controlled mobility.'
      },
      {
        id: 'wh-4',
        name: 'GLUTE BRIDGES',
        emoji: '🍑',
        duration: 60,
        instruction: 'ACTIVATE: Lie back, drive hips up, hard glute squeeze at top. 15 reps. Make sure glutes are firing, not just hamstrings.'
      },
      {
        id: 'wh-5',
        name: 'EXPLOSIVE LUNGES',
        emoji: '💥',
        duration: 90,
        instruction: 'POTENTIATE: Lunge position, jump and switch legs mid-air. Land soft, immediately jump again. 3 sets of 4 (2 per leg).'
      }
    ]
  },

  'warmup-medball': {
    id: 'warmup-medball',
    title: 'GENERAL WARMUP (MED BALL)',
    category: 'Pre-workout',
    bodyZones: ['full'],
    difficulty: 'intermediate',
    duration: 8,
    icon: '🏀',
    poses: [
      {
        id: 'wm-1',
        name: 'JOG IN PLACE WITH MED BALL',
        emoji: '🏃',
        duration: 120,
        instruction: 'RAISE: Hold med ball at chest. Jog in place, occasionally pressing ball overhead or rotating side to side. Build heat.'
      },
      {
        id: 'wm-2',
        name: 'MED BALL CIRCLES',
        emoji: '🔄',
        duration: 60,
        instruction: 'MOBILIZE: Hold ball with arms extended. Draw big circles around your body, switching directions. Loosen shoulders and core.'
      },
      {
        id: 'wm-3',
        name: "WORLD'S GREATEST STRETCH",
        emoji: '🌍',
        duration: 120,
        instruction: 'MOBILIZE: Set ball aside. Deep lunge, rotate, reach. 5 per side. Open everything up.'
      },
      {
        id: 'wm-4',
        name: 'MED BALL GLUTE BRIDGES',
        emoji: '🍑',
        duration: 60,
        instruction: 'ACTIVATE: Ball on hips for resistance. Drive up, squeeze glutes, lower controlled. 15 reps. Added resistance wakes up glutes.'
      },
      {
        id: 'wm-5',
        name: 'MED BALL SLAMS',
        emoji: '💥',
        duration: 90,
        instruction: 'POTENTIATE: Lift ball overhead, slam it down hard. Catch the bounce, repeat. 3 sets of 5. Full body power, controlled aggression.'
      }
    ]
  },

  'warmup-express': {
    id: 'warmup-express',
    title: 'GENERAL WARMUP (EXPRESS)',
    category: 'Pre-workout',
    bodyZones: ['full'],
    difficulty: 'beginner',
    duration: 6,
    icon: '⏱️',
    poses: [
      {
        id: 'we-1',
        name: 'JUMPING JACKS',
        emoji: '⭐',
        duration: 90,
        instruction: 'RAISE: Fast-paced jumping jacks. Get warm quickly. Should be slightly out of breath by the end.'
      },
      {
        id: 'we-2',
        name: "WORLD'S GREATEST STRETCH",
        emoji: '🌍',
        duration: 90,
        instruction: 'ACTIVATE & MOBILIZE: Lunge, rotate, reach. Move faster than usual - 4 per side. Hit all major areas efficiently.'
      },
      {
        id: 'we-3',
        name: 'LEG SWINGS',
        emoji: '🦵',
        duration: 60,
        instruction: 'MOBILIZE: Quick leg swings - 8 front/back, 8 side/side per leg. Keep moving, stay warm.'
      },
      {
        id: 'we-4',
        name: 'SQUAT JUMPS',
        emoji: '💥',
        duration: 60,
        instruction: 'POTENTIATE: Squat, explode up. 2 sets of 4. Brief but intense. CNS is now primed.'
      }
    ]
  },

  'warmup-bands': {
    id: 'warmup-bands',
    title: 'GENERAL WARMUP (BAND FOCUSED)',
    category: 'Pre-workout',
    bodyZones: ['full'],
    difficulty: 'beginner',
    duration: 8,
    icon: '🎗️',
    poses: [
      {
        id: 'wbd-1',
        name: 'BANDED JUMPING JACKS',
        emoji: '⭐',
        duration: 120,
        instruction: 'RAISE: Band around wrists or ankles. Perform jumping jacks against resistance. Extra glute and shoulder activation while raising temp.'
      },
      {
        id: 'wbd-2',
        name: 'BAND PULL-APARTS',
        emoji: '🎯',
        duration: 60,
        instruction: 'ACTIVATE: Band at chest height, pull apart until it touches your chest. Squeeze shoulder blades. 15 slow, controlled reps.'
      },
      {
        id: 'wbd-3',
        name: "WORLD'S GREATEST STRETCH",
        emoji: '🌍',
        duration: 120,
        instruction: 'MOBILIZE: Set band aside. Deep lunge, rotate, reach. 5 per side. Full range of motion through hips and spine.'
      },
      {
        id: 'wbd-4',
        name: 'BANDED MONSTER WALKS',
        emoji: '👹',
        duration: 60,
        instruction: 'ACTIVATE: Band above knees. Quarter squat, step sideways. 10 steps each direction. Glutes should be burning.'
      },
      {
        id: 'wbd-5',
        name: 'BANDED BROAD JUMPS',
        emoji: '🦘',
        duration: 90,
        instruction: 'POTENTIATE: Light band around waist anchored behind, or just bodyweight. Jump forward explosively. 3 sets of 2 reps.'
      }
    ]
  },

  'warmup-flow': {
    id: 'warmup-flow',
    title: 'GENERAL WARMUP (DYNAMIC FLOW)',
    category: 'Pre-workout',
    bodyZones: ['full'],
    difficulty: 'beginner',
    duration: 8,
    icon: '🌊',
    poses: [
      {
        id: 'wf-1',
        name: 'SUN SALUTATION FLOW',
        emoji: '☀️',
        duration: 150,
        instruction: 'RAISE: Flow through: reach up, fold down, half lift, plank, low push-up, upward dog, downward dog. Repeat 4-5 times continuously.'
      },
      {
        id: 'wf-2',
        name: 'HIP CIRCLES',
        emoji: '🔄',
        duration: 60,
        instruction: 'MOBILIZE: Standing, draw big circles with knee. 10 each direction per leg. Lubricate the hip joint.'
      },
      {
        id: 'wf-3',
        name: "WORLD'S GREATEST STRETCH",
        emoji: '🌍',
        duration: 120,
        instruction: 'MOBILIZE: Deep lunge, rotate torso, reach to sky. 5 per side. Flow smoothly between sides.'
      },
      {
        id: 'wf-4',
        name: 'GLUTE BRIDGES',
        emoji: '🍑',
        duration: 60,
        instruction: 'ACTIVATE: On back, drive hips high, squeeze glutes. 15 reps with 2-second hold at top. Switch on the posterior chain.'
      },
      {
        id: 'wf-5',
        name: 'POWER SKIPS',
        emoji: '🦘',
        duration: 90,
        instruction: 'POTENTIATE: Skip for height, driving knee up explosively. 10 yards out, 10 yards back. Rhythmic but powerful.'
      }
    ]
  },

  'warmup-athletic': {
    id: 'warmup-athletic',
    title: 'GENERAL WARMUP (ATHLETIC)',
    category: 'Pre-workout',
    bodyZones: ['full'],
    difficulty: 'intermediate',
    duration: 8,
    icon: '🎯',
    poses: [
      {
        id: 'wa-1',
        name: 'LATERAL SHUFFLES & CARIOCA',
        emoji: '↔️',
        duration: 120,
        instruction: 'RAISE: 30s lateral shuffle right, 30s left, 30s carioca right, 30s left. Stay low, quick feet. Multi-directional warm-up.'
      },
      {
        id: 'wa-2',
        name: 'LEG SWINGS',
        emoji: '🦵',
        duration: 60,
        instruction: 'MOBILIZE: Dynamic leg swings - 10 front/back, 10 side/side per leg. Progressively increase range of motion.'
      },
      {
        id: 'wa-3',
        name: "WORLD'S GREATEST STRETCH",
        emoji: '🌍',
        duration: 120,
        instruction: 'MOBILIZE: Lunge, rotate, reach. 5 per side. Open hips, thoracic spine, and shoulders for athletic movement.'
      },
      {
        id: 'wa-4',
        name: 'GLUTE BRIDGES',
        emoji: '🍑',
        duration: 60,
        instruction: 'ACTIVATE: Drive hips up, squeeze hard, lower controlled. 15 reps. Glutes power every athletic movement.'
      },
      {
        id: 'wa-5',
        name: 'SPRINT STARTS',
        emoji: '🏁',
        duration: 90,
        instruction: 'POTENTIATE: 3-point stance, explode out for 10 yards. Walk back, repeat. 4-5 reps. Fires up the nervous system for competition.'
      }
    ]
  },

  'squat-prep': {
    id: 'squat-prep',
    title: 'SQUAT DEPTH PREP',
    category: 'Pre-workout',
    bodyZones: ['hips', 'ankles'],
    difficulty: 'intermediate',
    duration: 12,
    icon: '🏋️',
    poses: [
      {
        id: 'squat-1',
        name: 'ANKLE MOBILITY',
        emoji: '🦶',
        duration: 180,
        instruction: 'Kneel with one foot forward. Drive knee over toes, keeping heel down. Feel the stretch in ankle and calf. Switch sides halfway.'
      },
      {
        id: 'squat-2',
        name: 'COSSACK SQUAT',
        emoji: '🕺',
        duration: 180,
        instruction: 'Wide stance, shift weight fully to one side. Keep planted foot flat, extend opposite leg. Alternate sides slowly.'
      },
      {
        id: 'squat-3',
        name: 'DEEP SQUAT HOLD',
        emoji: '🏋️',
        duration: 180,
        instruction: 'Sit in your deepest squat, elbows pressing knees out. Shift weight around to explore the position. Keep chest as tall as possible.'
      },
      {
        id: 'squat-4',
        name: '90/90 HIP SWITCHES',
        emoji: '📐',
        duration: 180,
        instruction: 'Sit with both legs at 90 degrees. Windshield wiper legs to switch sides. Keep torso tall throughout the movement.'
      }
    ]
  },

  'shoulder-mobility': {
    id: 'shoulder-mobility',
    title: 'SHOULDER MOBILITY',
    category: 'Pre-workout',
    bodyZones: ['shoulders'],
    difficulty: 'beginner',
    duration: 12,
    icon: '🙆‍♂️',
    poses: [
      {
        id: 'shoulder-1',
        name: 'THREAD THE NEEDLE RIGHT',
        emoji: '🧵',
        duration: 180,
        instruction: 'From all fours, thread right arm under your body. Rest shoulder and temple on ground. Breathe into the stretch.'
      },
      {
        id: 'shoulder-2',
        name: 'THREAD THE NEEDLE LEFT',
        emoji: '🧵',
        duration: 180,
        instruction: 'Switch sides. Thread left arm under, right arm can reach overhead or press into floor for deeper stretch.'
      },
      {
        id: 'shoulder-3',
        name: 'PUPPY POSE',
        emoji: '🐕',
        duration: 180,
        instruction: 'From all fours, walk hands forward. Keep hips over knees, let chest melt toward floor. Forehead rests on ground.'
      },
      {
        id: 'shoulder-4',
        name: 'PRONE SHOULDER STRETCH',
        emoji: '💪',
        duration: 180,
        instruction: 'Lie face down, extend one arm out to side at shoulder height. Roll onto that side, using other hand for support. Breathe deeply.'
      }
    ]
  },

  // ============ RECOVERY ============
  cooldown: {
    id: 'cooldown',
    title: 'POST-WORKOUT RECOVERY',
    category: 'Recovery',
    bodyZones: ['full', 'spine'],
    difficulty: 'beginner',
    duration: 12,
    icon: '❄️',
    poses: [
      {
        id: 'cooldown-1',
        name: 'STANDING FORWARD FOLD',
        emoji: '🙇',
        duration: 180,
        instruction: 'Stand with feet hip-width apart. Hinge at hips and fold forward. Grab opposite elbows and let your head hang heavy. Sway gently.'
      },
      {
        id: 'cooldown-2',
        name: 'SUPINE TWIST RIGHT',
        emoji: '🌀',
        duration: 180,
        instruction: 'Lie on your back. Draw right knee to chest and let it fall across your body to the left. Extend right arm out. Look right.'
      },
      {
        id: 'cooldown-3',
        name: 'SUPINE TWIST LEFT',
        emoji: '🌀',
        duration: 180,
        instruction: 'Switch sides. Left knee falls to right, left arm extends out. Breathe into the twist, letting gravity do the work.'
      },
      {
        id: 'cooldown-4',
        name: 'LEGS UP WALL',
        emoji: '🦿',
        duration: 180,
        instruction: 'Lie on your back with legs extended up a wall or in the air. Arms relaxed by sides, palms up. Let your nervous system calm.'
      }
    ]
  },

  'hip-release': {
    id: 'hip-release',
    title: 'DEEP HIP RELEASE',
    category: 'Recovery',
    bodyZones: ['hips'],
    difficulty: 'intermediate',
    duration: 18,
    icon: '🧘‍♀️',
    poses: [
      {
        id: 'hip-1',
        name: '90/90 STRETCH RIGHT',
        emoji: '📐',
        duration: 180,
        instruction: 'Sit with right leg forward at 90°, left leg back at 90°. Hinge forward over front shin. Keep both hips grounded.'
      },
      {
        id: 'hip-2',
        name: '90/90 STRETCH LEFT',
        emoji: '📐',
        duration: 180,
        instruction: 'Switch sides. Left leg forward, right leg back. Walk hands forward and breathe into the deep hip stretch.'
      },
      {
        id: 'hip-3',
        name: 'LIZARD POSE RIGHT',
        emoji: '🦎',
        duration: 180,
        instruction: 'Low lunge, both hands inside right foot. Lower to forearms if possible. Let the hip of the front leg open.'
      },
      {
        id: 'hip-4',
        name: 'LIZARD POSE LEFT',
        emoji: '🦎',
        duration: 180,
        instruction: 'Switch sides. Hands inside left foot. Sink hips low and breathe. Let the hip flexor release.'
      },
      {
        id: 'hip-5',
        name: 'FROG POSE',
        emoji: '🐸',
        duration: 180,
        instruction: 'Widen knees as far as comfortable. Ankles in line with knees, feet flexed. Forearms down, breathe into inner thighs.'
      },
      {
        id: 'hip-6',
        name: 'BUTTERFLY',
        emoji: '🦋',
        duration: 180,
        instruction: 'Sit tall, soles of feet together, knees wide. Gently fold forward. Use elbows to press knees toward floor if desired.'
      }
    ]
  },

  // ============ OFFICE ============
  desk: {
    id: 'desk',
    title: 'DESK RESET',
    category: 'Office',
    bodyZones: ['neck', 'shoulders', 'spine'],
    difficulty: 'beginner',
    duration: 10,
    icon: '💻',
    poses: [
      {
        id: 'desk-1',
        name: 'NECK RELEASE',
        emoji: '🙆',
        duration: 120,
        instruction: 'Drop right ear to right shoulder. Use right hand to gently add pressure. Hold, then switch sides. Move slowly and breathe.'
      },
      {
        id: 'desk-2',
        name: 'SEATED SPINAL TWIST',
        emoji: '🪑',
        duration: 180,
        instruction: 'Sit tall, feet flat on floor. Place right hand on left knee, left hand behind you. Twist and look over left shoulder. Switch sides halfway.'
      },
      {
        id: 'desk-3',
        name: 'CHEST OPENER',
        emoji: '🚪',
        duration: 180,
        instruction: 'Stand in doorway, forearms on frame at 90°. Step through and lean forward. Feel chest and shoulders open. Breathe deeply.'
      },
      {
        id: 'desk-4',
        name: 'STANDING HIP FLEXOR',
        emoji: '🚶',
        duration: 120,
        instruction: 'Staggered stance, tuck pelvis under, squeeze glute of back leg. Lean slightly forward. Hold, then switch legs.'
      }
    ]
  },

  'desk-warrior': {
    id: 'desk-warrior',
    title: 'OFFICE WARRIOR',
    category: 'Office',
    bodyZones: ['neck', 'shoulders', 'hips'],
    difficulty: 'beginner',
    duration: 12,
    icon: '💼',
    poses: [
      {
        id: 'warrior-1',
        name: 'CHIN TUCKS & NECK',
        emoji: '🐢',
        duration: 120,
        instruction: 'Draw chin straight back, creating a double chin. Hold 5 seconds, release. Repeat, then add gentle neck rolls.'
      },
      {
        id: 'warrior-2',
        name: 'SHOULDER ROLLS & SHRUGS',
        emoji: '🤷',
        duration: 120,
        instruction: 'Roll shoulders forward, up, back, and down in big circles. Then shrug up to ears, hold, release with a sigh. Repeat.'
      },
      {
        id: 'warrior-3',
        name: 'SEATED FIGURE FOUR',
        emoji: '4️⃣',
        duration: 180,
        instruction: 'Cross right ankle over left knee. Sit tall and hinge forward slightly. Feel the stretch in right glute. Switch sides halfway.'
      },
      {
        id: 'warrior-4',
        name: 'STANDING BACK EXTENSION',
        emoji: '🌈',
        duration: 180,
        instruction: 'Stand, place hands on lower back, fingers pointing down. Gently arch backward, opening chest to ceiling. Breathe and hold.'
      }
    ]
  },

  // ============ SLEEP ============
  'lower-back': {
    id: 'lower-back',
    title: 'LOWER BACK & SLEEP',
    category: 'Sleep',
    bodyZones: ['spine'],
    difficulty: 'beginner',
    duration: 15,
    icon: '🌙',
    poses: [
      {
        id: 'back-1',
        name: 'CAT-COW',
        emoji: '🐱',
        duration: 180,
        instruction: 'On all fours, flow between arching and rounding your spine. Move slowly with your breath. Release tension with each exhale.'
      },
      {
        id: 'back-2',
        name: "CHILD'S POSE",
        emoji: '🙏',
        duration: 180,
        instruction: 'Sink hips back to heels, arms extended forward or by sides. Forehead on floor. Breathe into your lower back.'
      },
      {
        id: 'back-3',
        name: 'KNEES TO CHEST',
        emoji: '🤗',
        duration: 120,
        instruction: 'Lie on back, hug both knees to chest. Rock gently side to side, massaging the lower back.'
      },
      {
        id: 'back-4',
        name: 'SUPINE TWIST',
        emoji: '🌀',
        duration: 180,
        instruction: 'Knees bent, let both knees fall to one side. Arms out wide, look opposite direction. Switch sides halfway.'
      },
      {
        id: 'back-5',
        name: 'LEGS UP WALL',
        emoji: '🦿',
        duration: 180,
        instruction: 'Legs extended up wall or in air. Arms by sides, palms up. Close eyes and let your nervous system settle.'
      }
    ]
  },

  'evening-wind-down': {
    id: 'evening-wind-down',
    title: 'EVENING WIND DOWN',
    category: 'Sleep',
    bodyZones: ['full'],
    difficulty: 'beginner',
    duration: 15,
    icon: '🌜',
    poses: [
      {
        id: 'wind-1',
        name: 'SEATED FORWARD FOLD',
        emoji: '🙇',
        duration: 180,
        instruction: 'Sit with legs extended. Inhale, lengthen spine. Exhale, fold forward from hips. Relax head and neck. Let gravity pull you deeper.'
      },
      {
        id: 'wind-2',
        name: 'BUTTERFLY',
        emoji: '🦋',
        duration: 180,
        instruction: 'Soles of feet together, knees wide. Round forward, letting head hang toward feet. Breathe into outer hips and lower back.'
      },
      {
        id: 'wind-3',
        name: 'RECLINING HAND TO TOE',
        emoji: '🦶',
        duration: 180,
        instruction: 'Lie on back, extend one leg to ceiling. Hold calf, ankle, or use a strap. Keep opposite leg grounded. Switch sides halfway.'
      },
      {
        id: 'wind-4',
        name: 'HAPPY BABY',
        emoji: '👶',
        duration: 120,
        instruction: 'Grab outside edges of feet, draw knees toward armpits. Rock side to side. Let your lower back release into the floor.'
      },
      {
        id: 'wind-5',
        name: 'CORPSE POSE',
        emoji: '🧘‍♂️',
        duration: 180,
        instruction: 'Lie flat, legs long, arms by sides with palms up. Close eyes. Let your body be heavy. Breathe naturally and release all effort.'
      }
    ]
  },

  // ============ GOALS ============
  splits: {
    id: 'splits',
    title: 'ROAD TO SPLITS',
    category: 'Goals',
    bodyZones: ['hips'],
    difficulty: 'advanced',
    duration: 21,
    icon: '🤸',
    poses: [
      {
        id: 'splits-1',
        name: 'LOW LUNGE RIGHT',
        emoji: '🧎',
        duration: 180,
        instruction: 'Right foot forward, left knee down. Press hips forward and down. Keep torso upright, hands on front thigh or reaching up.'
      },
      {
        id: 'splits-2',
        name: 'HALF SPLITS RIGHT',
        emoji: '↗️',
        duration: 180,
        instruction: 'Shift hips back, extend right leg. Flex right foot, fold forward over straight leg. Keep hips square.'
      },
      {
        id: 'splits-3',
        name: 'LOW LUNGE LEFT',
        emoji: '🧎',
        duration: 180,
        instruction: 'Left foot forward, right knee down. Sink hips forward and down. Breathe into the hip flexor of the back leg.'
      },
      {
        id: 'splits-4',
        name: 'HALF SPLITS LEFT',
        emoji: '↗️',
        duration: 180,
        instruction: 'Shift hips back, extend left leg. Hinge forward from hips, keep spine long. Breathe and relax into the hamstring stretch.'
      },
      {
        id: 'splits-5',
        name: 'LIZARD POSE',
        emoji: '🦎',
        duration: 180,
        instruction: 'Low lunge, both hands inside front foot. Lower to forearms if possible. Let the hip of the front leg open.'
      },
      {
        id: 'splits-6',
        name: 'PIGEON POSE',
        emoji: '🕊️',
        duration: 180,
        instruction: 'Front shin across mat, back leg extended. Square hips and fold forward. Breathe into the deep hip stretch.'
      },
      {
        id: 'splits-7',
        name: 'SUPPORTED SPLITS',
        emoji: '🤸',
        duration: 180,
        instruction: 'Use blocks under hands. Slide into your fullest expression of the splits. Only go as far as you can breathe comfortably.'
      }
    ]
  },

  'overhead-mobility': {
    id: 'overhead-mobility',
    title: 'OVERHEAD MOBILITY',
    category: 'Goals',
    bodyZones: ['shoulders', 'spine'],
    difficulty: 'intermediate',
    duration: 15,
    icon: '🙌',
    poses: [
      {
        id: 'overhead-1',
        name: 'LAT STRETCH',
        emoji: '💪',
        duration: 180,
        instruction: 'Hold doorframe or sturdy object overhead. Step away and push hips back. Feel stretch down the side body. Switch sides halfway.'
      },
      {
        id: 'overhead-2',
        name: 'THORACIC EXTENSION',
        emoji: '🧱',
        duration: 180,
        instruction: 'Place foam roller or rolled towel under upper back. Hands behind head, gently extend over the roller. Move roller to different spots.'
      },
      {
        id: 'overhead-3',
        name: 'PRONE Y RAISES',
        emoji: '🙆',
        duration: 120,
        instruction: 'Lie face down, arms in Y position overhead. Lift arms and chest slightly off ground. Squeeze shoulder blades together. Lower and repeat.'
      },
      {
        id: 'overhead-4',
        name: 'WALL SLIDES',
        emoji: '👼',
        duration: 120,
        instruction: 'Back against wall, arms in goalpost position touching wall. Slowly slide arms up and down, keeping contact with wall throughout.'
      },
      {
        id: 'overhead-5',
        name: 'PUPPY POSE',
        emoji: '🐕',
        duration: 180,
        instruction: 'From all fours, walk hands forward. Keep hips over knees, let chest sink toward floor. Forehead down, arms reaching long.'
      }
    ]
  },

  // ============ SPORT ============
  'runner-recovery': {
    id: 'runner-recovery',
    title: 'RUNNER RECOVERY',
    category: 'Sport',
    bodyZones: ['hips', 'ankles'],
    difficulty: 'beginner',
    duration: 15,
    icon: '🏃',
    poses: [
      {
        id: 'runner-1',
        name: 'STANDING QUAD STRETCH',
        emoji: '🦵',
        duration: 180,
        instruction: 'Stand on one leg, grab ankle and pull heel to glute. Keep knees together, tuck pelvis. Use wall for balance. Switch sides halfway.'
      },
      {
        id: 'runner-2',
        name: 'STANDING CALF STRETCH',
        emoji: '🦶',
        duration: 180,
        instruction: 'Step one foot back, press heel into ground, lean into wall. Feel stretch in calf. Switch sides halfway.'
      },
      {
        id: 'runner-3',
        name: 'KNEELING HIP FLEXOR',
        emoji: '🧎',
        duration: 180,
        instruction: 'Half kneeling position, tuck pelvis under, squeeze back glute. Lean forward slightly. Feel front of back hip. Switch sides halfway.'
      },
      {
        id: 'runner-4',
        name: 'FIGURE FOUR',
        emoji: '4️⃣',
        duration: 180,
        instruction: 'Lie on back, cross ankle over opposite knee. Draw bottom leg toward chest. Feel stretch in outer hip. Switch sides halfway.'
      },
      {
        id: 'runner-5',
        name: 'LYING HAMSTRING STRETCH',
        emoji: '🦿',
        duration: 180,
        instruction: 'Lie on back, one leg extended to ceiling. Hold calf or use strap. Keep opposite leg grounded. Switch sides halfway.'
      }
    ]
  },

  'lifter-recovery': {
    id: 'lifter-recovery',
    title: 'LIFTER RECOVERY',
    category: 'Sport',
    bodyZones: ['shoulders', 'hips', 'spine'],
    difficulty: 'intermediate',
    duration: 18,
    icon: '🏋️‍♂️',
    poses: [
      {
        id: 'lifter-1',
        name: 'DEAD HANG',
        emoji: '🙆',
        duration: 120,
        instruction: 'Hang from pull-up bar with relaxed grip. Let shoulders stretch. Breathe and decompress the spine. Come down if needed, then continue.'
      },
      {
        id: 'lifter-2',
        name: 'THORACIC ROTATION',
        emoji: '🌀',
        duration: 180,
        instruction: 'Side lying, knees stacked and bent. Top arm reaches open to opposite side, following with gaze. Switch sides halfway.'
      },
      {
        id: 'lifter-3',
        name: 'PIGEON POSE',
        emoji: '🕊️',
        duration: 180,
        instruction: 'Front shin across mat, back leg extended. Square hips, fold forward. Breathe into the deep glute and hip stretch. Switch sides halfway.'
      },
      {
        id: 'lifter-4',
        name: 'COUCH STRETCH',
        emoji: '🛋️',
        duration: 180,
        instruction: 'Back knee against wall, shin up wall. Front foot forward in lunge. Squeeze glute and stay tall. Intense hip flexor stretch. Switch sides halfway.'
      },
      {
        id: 'lifter-5',
        name: 'PRONE SCORPION',
        emoji: '🦂',
        duration: 180,
        instruction: 'Lie face down, arms out in T. Lift one leg and reach it across body toward opposite hand. Feel twist through spine. Alternate sides.'
      },
      {
        id: 'lifter-6',
        name: "CHILD'S POSE",
        emoji: '🙏',
        duration: 180,
        instruction: 'Knees wide, sit back on heels, reach arms forward. Let forehead rest. Breathe and release all tension. Complete relaxation.'
      }
    ]
  },

  // ============ TARGETED ============
  'neck-shoulders': {
    id: 'neck-shoulders',
    title: 'NECK & SHOULDERS',
    category: 'Targeted',
    bodyZones: ['neck', 'shoulders'],
    difficulty: 'beginner',
    duration: 12,
    icon: '🙆‍♀️',
    poses: [
      {
        id: 'ns-1',
        name: 'NECK STRETCHES',
        emoji: '🙆',
        duration: 180,
        instruction: 'Ear to shoulder, hold. Rotate chin toward armpit, hold. Then opposite side. Use hand for gentle assistance. Move slowly.'
      },
      {
        id: 'ns-2',
        name: 'UPPER TRAP RELEASE',
        emoji: '💆',
        duration: 180,
        instruction: 'Reach one arm behind back. Tilt head away from that arm. Use opposite hand to gently add stretch. Breathe into tight spots. Switch sides.'
      },
      {
        id: 'ns-3',
        name: 'THREAD THE NEEDLE',
        emoji: '🧵',
        duration: 180,
        instruction: 'All fours, thread one arm under and through. Let shoulder and head rest on ground. Reach opposite arm overhead. Switch sides halfway.'
      },
      {
        id: 'ns-4',
        name: 'EAGLE ARMS',
        emoji: '🦅',
        duration: 180,
        instruction: 'Cross right arm under left at elbows. Try to bring palms together. Lift elbows and feel stretch between shoulder blades. Switch arm position halfway.'
      }
    ]
  },

  'thoracic-spine': {
    id: 'thoracic-spine',
    title: 'THORACIC SPINE',
    category: 'Targeted',
    bodyZones: ['spine'],
    difficulty: 'intermediate',
    duration: 12,
    icon: '🔄',
    poses: [
      {
        id: 'ts-1',
        name: 'CAT-COW',
        emoji: '🐱',
        duration: 180,
        instruction: 'Focus movement through mid-back. Exaggerate the arch and round in thoracic spine. Move slowly with breath.'
      },
      {
        id: 'ts-2',
        name: 'THORACIC EXTENSION',
        emoji: '🧱',
        duration: 180,
        instruction: 'Foam roller or rolled towel under upper back. Hands support head. Gently extend over roller. Move roller to different segments.'
      },
      {
        id: 'ts-3',
        name: 'OPEN BOOK',
        emoji: '📖',
        duration: 180,
        instruction: 'Side lying, knees stacked and bent. Top arm opens to opposite side like a book, following with eyes. Let chest open. Switch sides halfway.'
      },
      {
        id: 'ts-4',
        name: 'QUADRUPED ROTATION',
        emoji: '🌀',
        duration: 180,
        instruction: 'All fours, one hand behind head. Rotate elbow down toward opposite arm, then up toward ceiling. Focus rotation in mid-back. Switch sides halfway.'
      }
    ]
  }
};

export function getRoutine(id: string): Routine | undefined {
  return routines[id];
}

export function getRoutinesByCategory(): Record<string, Routine[]> {
  return Object.values(routines).reduce((acc, r) => {
    if (!acc[r.category]) acc[r.category] = [];
    acc[r.category].push(r);
    return acc;
  }, {} as Record<string, Routine[]>);
}

export function formatDuration(seconds: number): string {
  if (seconds < 60) return `${seconds}s`;
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return secs > 0 ? `${mins}m ${secs}s` : `${mins} min`;
}
