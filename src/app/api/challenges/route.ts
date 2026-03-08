import { NextRequest, NextResponse } from 'next/server';
import { CHALLENGES } from '@/lib/mock-data';

/**
 * GET /api/challenges - List all challenges
 * GET /api/challenges?difficulty=beginner - Filter by difficulty
 */
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const difficulty = searchParams.get('difficulty');

  let challenges = CHALLENGES;

  if (difficulty && ['beginner', 'intermediate', 'advanced'].includes(difficulty)) {
    challenges = challenges.filter(c => c.difficulty === difficulty);
  }

  return NextResponse.json({ challenges, total: challenges.length });
}

/**
 * POST /api/challenges - Complete a challenge
 * Accepts: { challengeId: string, userId: string }
 */
export async function POST(req: NextRequest) {
  try {
    const { challengeId } = await req.json();

    const challenge = CHALLENGES.find(c => c.id === challengeId);
    if (!challenge) {
      return NextResponse.json({ error: 'Challenge not found' }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      xpAwarded: challenge.xpReward,
      badge: challenge.badgeReward || null,
      message: `Challenge "${challenge.title}" completed! +${challenge.xpReward} XP`,
    });
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
