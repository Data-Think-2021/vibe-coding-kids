import { NextRequest, NextResponse } from 'next/server';

/**
 * POST /api/ai
 * Placeholder AI endpoint. In production, replace with actual LLM API call.
 * Accepts: { prompt: string, action: 'generate' | 'explain' | 'fix' | 'improve', code?: string }
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { prompt, action, code } = body;

    if (!action) {
      return NextResponse.json({ error: 'Action is required' }, { status: 400 });
    }

    // Simulate latency
    await new Promise(r => setTimeout(r, 500));

    switch (action) {
      case 'generate':
        return NextResponse.json({
          code: `// Generated code for: ${prompt}\nconst canvas = document.getElementById('game');\nconst ctx = canvas.getContext('2d');\nctx.fillStyle = '#1a1a2e';\nctx.fillRect(0, 0, 450, 400);\nctx.fillStyle = '#00d4ff';\nctx.font = '20px sans-serif';\nctx.textAlign = 'center';\nctx.fillText('${prompt}', 225, 200);`,
          explanation: `I generated code based on your prompt: "${prompt}". In production this would use a real LLM!`,
        });

      case 'explain':
        return NextResponse.json({
          explanation: `This code creates an interactive project. It uses canvas for graphics and event listeners for interactivity. The main loop updates the display continuously.`,
        });

      case 'fix':
        return NextResponse.json({
          code: code || '',
          explanation: 'Code looks good! No critical issues found.',
        });

      case 'improve':
        return NextResponse.json({
          code: (code || '').replace(/#fff/g, '#ffeaa7'),
          explanation: 'Added visual improvements: better colors and effects!',
        });

      default:
        return NextResponse.json({ error: 'Unknown action' }, { status: 400 });
    }
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
