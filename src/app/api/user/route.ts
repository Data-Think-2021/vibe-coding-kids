import { NextRequest, NextResponse } from 'next/server';
import { CURRENT_USER, LEADERBOARD } from '@/lib/mock-data';
import { getLevelFromXP, getLevelTitle } from '@/lib/gamification';

/**
 * GET /api/user - Get current user profile
 */
export async function GET() {
  const levelInfo = getLevelFromXP(CURRENT_USER.xp);

  return NextResponse.json({
    user: CURRENT_USER,
    levelInfo: {
      ...levelInfo,
      title: getLevelTitle(levelInfo.level),
    },
  });
}

/**
 * POST /api/user/xp - Award XP to user
 * Accepts: { amount: number, reason: string }
 */
export async function POST(req: NextRequest) {
  try {
    const { amount, reason } = await req.json();

    if (!amount || amount <= 0) {
      return NextResponse.json({ error: 'Valid XP amount required' }, { status: 400 });
    }

    const newXP = CURRENT_USER.xp + amount;
    const levelInfo = getLevelFromXP(newXP);
    const leveledUp = levelInfo.level > CURRENT_USER.level;

    return NextResponse.json({
      success: true,
      xpAwarded: amount,
      reason,
      totalXP: newXP,
      levelInfo: {
        ...levelInfo,
        title: getLevelTitle(levelInfo.level),
      },
      leveledUp,
      message: leveledUp
        ? `🎉 Level up! You're now level ${levelInfo.level} - ${getLevelTitle(levelInfo.level)}!`
        : `+${amount} XP earned!`,
    });
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
