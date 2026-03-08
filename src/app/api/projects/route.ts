import { NextRequest, NextResponse } from 'next/server';
import { SAMPLE_PROJECTS } from '@/lib/mock-data';

/**
 * GET /api/projects - List projects
 * Supports: ?type=game|app|animation|art, ?sort=likes|remixes|newest, ?q=searchTerm
 */
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const type = searchParams.get('type');
  const sort = searchParams.get('sort') || 'likes';
  const query = searchParams.get('q')?.toLowerCase();

  let projects = [...SAMPLE_PROJECTS];

  if (type && ['game', 'app', 'animation', 'art'].includes(type)) {
    projects = projects.filter(p => p.type === type);
  }

  if (query) {
    projects = projects.filter(
      p =>
        p.title.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.tags.some(t => t.includes(query))
    );
  }

  projects.sort((a, b) => {
    if (sort === 'likes') return b.likes - a.likes;
    if (sort === 'remixes') return b.remixes - a.remixes;
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  return NextResponse.json({ projects, total: projects.length });
}

/**
 * POST /api/projects - Create a new project
 * Accepts: { title, description, code, prompt, type, tags }
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { title, description, code, prompt, type, tags } = body;

    if (!title || !code) {
      return NextResponse.json({ error: 'Title and code are required' }, { status: 400 });
    }

    const newProject = {
      id: `proj-${Date.now()}`,
      title,
      description: description || '',
      code,
      prompt: prompt || '',
      authorId: 'user-1',
      authorName: 'PixelNinja',
      authorAvatar: '🦊',
      thumbnail: type === 'game' ? '🎮' : type === 'art' ? '🎨' : type === 'animation' ? '✨' : '📱',
      likes: 0,
      remixes: 0,
      tags: tags || [],
      createdAt: new Date().toISOString().split('T')[0],
      type: type || 'app',
    };

    return NextResponse.json({ project: newProject, message: 'Project created!' }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
