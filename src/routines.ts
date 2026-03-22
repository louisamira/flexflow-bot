export interface Pose {
  id: string;
  name: string;
  emoji: string;
  duration: number; // seconds
  instruction: string;
}

export interface Routine {
  id: string;
  title: string;
  category: string;
  duration: number; // total minutes
  icon: string;
  poses: Pose[];
}

export const routines: Routine[] = [
  {
    id: 'daily',
    title: 'Morning Hip Opener',
    category: 'Daily',
    duration: 14,
    icon: '🧘',
    poses: [
      {
        id: 'daily-1',
        name: 'Pigeon Pose Right',
        emoji: '🧘',
        duration: 180,
        instruction: 'Bring your right shin forward, keeping the knee wide. Extend your left leg behind you. Breathe deeply and let your hips sink toward the floor.',
      },
      {
        id: 'daily-2',
        name: 'Pigeon Pose Left',
        emoji: '🧘',
        duration: 180,
        instruction: 'Switch sides. Bring your left shin forward, right leg extended back. Breathe and relax into the stretch.',
      },
      {
        id: 'daily-3',
        name: 'Frog Pose',
        emoji: '🐸',
        duration: 180,
        instruction: 'Come onto all fours. Slowly widen your knees, keeping ankles in line with knees. Lower onto your forearms. Breathe into the inner thighs.',
      },
      {
        id: 'daily-4',
        name: 'Happy Baby',
        emoji: '👶',
        duration: 120,
        instruction: 'Lie on your back. Grab the outside edges of your feet. Draw knees toward armpits. Rock gently side to side.',
      },
      {
        id: 'daily-5',
        name: "Child's Pose",
        emoji: '🙏',
        duration: 180,
        instruction: 'Kneel and sit back on your heels. Reach arms forward and rest forehead on the floor. Breathe deeply and relax completely.',
      },
    ],
  },
  {
    id: 'warmup-bodyweight',
    title: 'General Warmup (Bodyweight)',
    category: 'Pre-workout',
    duration: 7,
    icon: '🔥',
    poses: [
      {
        id: 'wb-1',
        name: 'Jumping Jacks',
        emoji: '⭐',
        duration: 120,
        instruction: 'RAISE: Stand tall, jump feet wide while raising arms overhead. Jump back to start. Keep a steady rhythm. Goal: light sweat, elevated heart rate.',
      },
      {
        id: 'wb-2',
        name: "World's Greatest Stretch (Right)",
        emoji: '🌍',
        duration: 60,
        instruction: 'ACTIVATE: Step right foot forward into a lunge. Place right hand inside your right foot. Rotate your right arm toward the ceiling, following with your eyes.',
      },
      {
        id: 'wb-3',
        name: "World's Greatest Stretch (Left)",
        emoji: '🌍',
        duration: 60,
        instruction: 'Switch sides. Left foot forward, left hand inside left foot. Rotate left arm up. Keep hips low and core engaged.',
      },
      {
        id: 'wb-4',
        name: 'Hip Circles',
        emoji: '🔄',
        duration: 60,
        instruction: 'MOBILIZE: Stand with feet hip-width. Hands on hips. Make large slow circles with your hips — 5 each direction.',
      },
      {
        id: 'wb-5',
        name: 'Squat to Stand',
        emoji: '🏋️',
        duration: 90,
        instruction: 'POTENTIATE: Hinge forward, grab your toes. Bend knees into a deep squat. Stand tall. Repeat x10. Progressively deepen the squat.',
      },
    ],
  },
  {
    id: 'recovery',
    title: 'Post-Workout Recovery',
    category: 'Recovery',
    duration: 12,
    icon: '💆',
    poses: [
      {
        id: 'rec-1',
        name: 'Standing Quad Stretch',
        emoji: '🦵',
        duration: 60,
        instruction: 'Stand on your left foot, pull right heel toward glute. Keep knees together. Hold a wall if needed. Switch after 60s.',
      },
      {
        id: 'rec-2',
        name: 'Standing Quad Stretch (Left)',
        emoji: '🦵',
        duration: 60,
        instruction: 'Stand on your right foot, pull left heel toward glute. Keep knees together.',
      },
      {
        id: 'rec-3',
        name: 'Hip Flexor Stretch Right',
        emoji: '🧎',
        duration: 90,
        instruction: 'Kneel on your right knee, left foot forward. Shift weight forward until you feel a stretch at the front of your right hip. Keep torso upright.',
      },
      {
        id: 'rec-4',
        name: 'Hip Flexor Stretch Left',
        emoji: '🧎',
        duration: 90,
        instruction: 'Switch sides. Kneel on left knee, right foot forward.',
      },
      {
        id: 'rec-5',
        name: 'Supine Spinal Twist Right',
        emoji: '🌀',
        duration: 90,
        instruction: 'Lie on your back. Pull right knee to chest, then guide it across your body to the left. Extend right arm. Look right. Breathe.',
      },
      {
        id: 'rec-6',
        name: 'Supine Spinal Twist Left',
        emoji: '🌀',
        duration: 90,
        instruction: 'Pull left knee to chest, guide to the right. Extend left arm. Look left.',
      },
      {
        id: 'rec-7',
        name: 'Savasana',
        emoji: '😌',
        duration: 120,
        instruction: 'Lie flat on your back, arms slightly out, palms up. Close your eyes. Let your body be completely still. You\'re done.',
      },
    ],
  },
];

export function getRoutine(id: string): Routine | undefined {
  return routines.find((r) => r.id === id);
}

export function getRoutinesByCategory(): Record<string, Routine[]> {
  return routines.reduce((acc, r) => {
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
