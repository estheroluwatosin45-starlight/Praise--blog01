import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase';

// Helper to handle error formatting
function handleSupabaseError(error: any) {
  console.error('Supabase Error:', error);
  if (error.code === 'P0001' || error.message?.includes('does not exist') || error.code === '42P01') {
    return NextResponse.json(
      {
        error: 'Database table not initialized',
        message: 'The "blog_posts" table does not exist in your Supabase database yet. Please run the SQL commands in "/database/supabase_setup.sql" in your Supabase SQL Editor.',
      },
      { status: 409 }
    );
  }
  return NextResponse.json(
    { error: 'Database Error', message: error.message || 'An unknown error occurred.' },
    { status: 500 }
  );
}

// GET: Fetch all posts
export async function GET() {
  try {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from('blog_posts')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      return handleSupabaseError(error);
    }

    // Map DB columns to Frontend types
    const posts = (data || []).map((row) => ({
      id: row.id,
      title: row.title,
      slug: row.slug,
      excerpt: row.excerpt || '',
      content: row.content || '',
      category: row.category,
      readTime: row.read_time || '',
      author: {
        name: row.author_name || 'Anonymous',
        avatar: row.author_avatar || '',
      },
      date: row.date || '',
      image: row.image || '',
      status: row.status as 'Draft' | 'Published',
    }));

    return NextResponse.json({ posts });
  } catch (err: any) {
    console.error('Unexpected server error during GET:', err);
    return NextResponse.json({ error: 'Server Error', message: err.message }, { status: 500 });
  }
}

// POST: Create a new post
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, title, slug, excerpt, content, category, readTime, author, date, image, status } = body;

    if (!title || !slug || !content || !category) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const supabase = getSupabaseAdmin();
    const { error } = await supabase.from('blog_posts').insert({
      id,
      title,
      slug,
      excerpt,
      content,
      category,
      read_time: readTime,
      author_name: author?.name || 'Anonymous',
      author_avatar: author?.avatar || '',
      date,
      image,
      status: status || 'Published',
    });

    if (error) {
      return handleSupabaseError(error);
    }

    return NextResponse.json({ success: true });
  } catch (err: any) {
    console.error('Unexpected server error during POST:', err);
    return NextResponse.json({ error: 'Server Error', message: err.message }, { status: 500 });
  }
}

// PUT: Update an existing post
export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, ...updatedFields } = body;

    if (!id) {
      return NextResponse.json({ error: 'Missing post ID' }, { status: 400 });
    }

    const supabase = getSupabaseAdmin();

    // Map update fields
    const dbPayload: Record<string, any> = {};
    if (updatedFields.title !== undefined) dbPayload.title = updatedFields.title;
    if (updatedFields.slug !== undefined) dbPayload.slug = updatedFields.slug;
    if (updatedFields.excerpt !== undefined) dbPayload.excerpt = updatedFields.excerpt;
    if (updatedFields.content !== undefined) dbPayload.content = updatedFields.content;
    if (updatedFields.category !== undefined) dbPayload.category = updatedFields.category;
    if (updatedFields.readTime !== undefined) dbPayload.read_time = updatedFields.readTime;
    if (updatedFields.image !== undefined) dbPayload.image = updatedFields.image;
    if (updatedFields.status !== undefined) dbPayload.status = updatedFields.status;
    if (updatedFields.date !== undefined) dbPayload.date = updatedFields.date;
    
    if (updatedFields.author !== undefined) {
      if (updatedFields.author.name !== undefined) dbPayload.author_name = updatedFields.author.name;
      if (updatedFields.author.avatar !== undefined) dbPayload.author_avatar = updatedFields.author.avatar;
    }

    dbPayload.updated_at = new Date().toISOString();

    const { error } = await supabase
      .from('blog_posts')
      .update(dbPayload)
      .eq('id', id);

    if (error) {
      return handleSupabaseError(error);
    }

    return NextResponse.json({ success: true });
  } catch (err: any) {
    console.error('Unexpected server error during PUT:', err);
    return NextResponse.json({ error: 'Server Error', message: err.message }, { status: 500 });
  }
}

// DELETE: Delete a post
export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Missing post ID' }, { status: 400 });
    }

    const supabase = getSupabaseAdmin();
    const { error } = await supabase.from('blog_posts').delete().eq('id', id);

    if (error) {
      return handleSupabaseError(error);
    }

    return NextResponse.json({ success: true });
  } catch (err: any) {
    console.error('Unexpected server error during DELETE:', err);
    return NextResponse.json({ error: 'Server Error', message: err.message }, { status: 500 });
  }
}
