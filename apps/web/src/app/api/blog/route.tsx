// @ts-nocheck
// @generated v1-to-v2 route compatibility
import { adaptV1Route as adaptV1Route } from '@/utils/v1-route-handler';
// @ts-nocheck
import sql from "@/app/api/utils/sql";

async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const limit = parseInt(searchParams.get("limit")) || 10;
    const offset = parseInt(searchParams.get("offset")) || 0;

    let query = `
      SELECT 
        id, title, slug, excerpt, category, author, 
        featured_image, published, view_count,
        created_at, updated_at
      FROM blog_posts 
      WHERE published = true
    `;

    const params = [];
    let paramIndex = 0;

    if (category) {
      paramIndex++;
      query += ` AND category = $${paramIndex}`;
      params.push(category);
    }

    query += ` ORDER BY created_at DESC LIMIT $${paramIndex + 1} OFFSET $${paramIndex + 2}`;
    params.push(limit, offset);

    const posts = await sql(query, params);

    // Get total count for pagination
    let countQuery = `SELECT COUNT(*) as total FROM blog_posts WHERE published = true`;
    let countParams = [];

    if (category) {
      countQuery += ` AND category = $1`;
      countParams.push(category);
    }

    const [countResult] = await sql(countQuery, countParams);

    return Response.json({
      posts,
      pagination: {
        total: parseInt(countResult.total),
        limit,
        offset,
        hasMore: offset + limit < parseInt(countResult.total),
      },
    });
  } catch (error) {
    console.error("Blog API error:", error);
    return Response.json(
      { error: "Failed to fetch blog posts" },
      { status: 500 },
    );
  }
}

async function POST(request) {
  try {
    const {
      title,
      content,
      excerpt,
      category,
      meta_title,
      meta_description,
      featured_image,
      published = false,
      auto_generate = false,
    } = await request.json();

    let finalContent = content;
    let finalExcerpt = excerpt;
    let finalMetaTitle = meta_title;
    let finalMetaDescription = meta_description;

    // Auto-generate content using AI if requested
    if (auto_generate && title) {
      const generatedContent = await generateBlogPost(title, category);
      finalContent = generatedContent.content;
      finalExcerpt = generatedContent.excerpt;
      finalMetaTitle = generatedContent.meta_title;
      finalMetaDescription = generatedContent.meta_description;
    }

    // Generate slug from title
    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .trim();

    // Check if slug already exists
    const existingPost = await sql`
      SELECT id FROM blog_posts WHERE slug = ${slug}
    `;

    if (existingPost.length > 0) {
      return Response.json(
        { error: "A post with this title already exists" },
        { status: 409 },
      );
    }

    // Insert new blog post
    const [newPost] = await sql`
      INSERT INTO blog_posts (
        title, slug, content, excerpt, category,
        meta_title, meta_description, featured_image,
        published, created_at, updated_at
      ) VALUES (
        ${title}, ${slug}, ${finalContent}, ${finalExcerpt},
        ${category}, ${finalMetaTitle}, ${finalMetaDescription},
        ${featured_image}, ${published}, NOW(), NOW()
      ) RETURNING *
    `;

    return Response.json({ post: newPost }, { status: 201 });
  } catch (error) {
    console.error("Blog creation error:", error);
    return Response.json(
      { error: "Failed to create blog post" },
      { status: 500 },
    );
  }
}

// Auto-generate blog content using GPT-5
async function generateBlogPost(title, category) {
  try {
    const response = await exportFetch("/integrations/chat-gpt/conversationgpt4", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        messages: [
          {
            role: "system",
            content: `You are a content writer for ClassiFind, Australia's leading free classifieds platform. 
                     Write engaging, informative blog posts that help users buy and sell items effectively.
                     
                     Guidelines:
                     - Write for Australian audience with local references
                     - Include practical tips and actionable advice
                     - Mention ClassiFind naturally but don't oversell
                     - Use conversational, friendly tone
                     - Include relevant keywords for SEO
                     - Structure with H2 and H3 headings for readability
                     - Add internal links to relevant category pages
                     - End with call-to-action to post on ClassiFind`,
          },
          {
            role: "user",
            content: `Write a comprehensive blog post with the title: "${title}"
                     Category: ${category}
                     
                     Make it helpful for Australian classified ad users.`,
          },
        ],
        json_schema: {
          name: "blog_post",
          schema: {
            type: "object",
            properties: {
              content: {
                type: "string",
                description:
                  "Full blog post content in HTML format with proper headings and structure",
              },
              excerpt: {
                type: "string",
                description:
                  "Brief excerpt/summary of the post (150-200 characters)",
              },
              meta_title: {
                type: "string",
                description:
                  "SEO optimized title for search engines (50-60 characters)",
              },
              meta_description: {
                type: "string",
                description: "SEO meta description (150-160 characters)",
              },
              keywords: {
                type: "array",
                items: { type: "string" },
                description: "Relevant SEO keywords for the post",
              },
            },
            required: [
              "content",
              "excerpt",
              "meta_title",
              "meta_description",
              "keywords",
            ],
            additionalProperties: false,
          },
        },
      }),
    });

    if (!response.ok) {
      throw new Error("Failed to generate blog content");
    }

    const data = await response.json();
    return JSON.parse(data.choices[0].message.content);
  } catch (error) {
    console.error("Blog generation failed:", error);

    // Fallback content
    return {
      content: `<h2>Welcome to ClassiFind Australia</h2>
               <p>This is a placeholder blog post. The content generation system is currently unavailable.</p>
               <p>Visit <a href="/australia">ClassiFind Australia</a> to browse our latest listings across all categories.</p>`,
      excerpt: "A helpful guide for Australian classified ad users.",
      meta_title: title,
      meta_description: `Learn more about ${category} on ClassiFind Australia's blog.`,
    };
  }
}

// Generate initial blog posts
export async function generateInitialPosts() {
  const initialPosts = [
    {
      title: "Top 10 Used Cars Under $15,000 in Sydney",
      category: "Cars & Vehicles",
      city: "Sydney",
    },
    {
      title: "How to Sell Your Old Phone Fast in Melbourne",
      category: "Electronics",
      city: "Melbourne",
    },
    {
      title: "Pet Adoption Tips – Brisbane Edition",
      category: "Pets",
      city: "Brisbane",
    },
    {
      title: "Best Suburbs for First-Home Buyers in Perth",
      category: "Real Estate",
      city: "Perth",
    },
    {
      title: "Garage Sale Hacks for Gold Coast Weekends",
      category: "General",
      city: "Gold Coast",
    },
  ];

  const results = [];

  for (const post of initialPosts) {
    try {
      // Check if post already exists
      const existing = await sql`
        SELECT id FROM blog_posts WHERE title = ${post.title}
      `;

      if (existing.length === 0) {
        const generatedContent = await generateBlogPost(
          post.title,
          post.category,
        );

        const slug = post.title
          .toLowerCase()
          .replace(/[^a-z0-9\s-]/g, "")
          .replace(/\s+/g, "-")
          .trim();

        const [newPost] = await sql`
          INSERT INTO blog_posts (
            title, slug, content, excerpt, category,
            meta_title, meta_description, published,
            created_at, updated_at
          ) VALUES (
            ${post.title}, ${slug}, ${generatedContent.content},
            ${generatedContent.excerpt}, ${post.category},
            ${generatedContent.meta_title}, ${generatedContent.meta_description},
            true, NOW(), NOW()
          ) RETURNING *
        `;

        results.push(newPost);
      }
    } catch (error) {
      console.error(`Failed to generate post: ${post.title}`, error);
    }
  }

  return results;
}

const v1GET = adaptV1Route(GET, (params: {  }) => params);
export { v1GET as GET };
const v1POST = adaptV1Route(POST, (params: {  }) => params);
export { v1POST as POST };

import { exportFetch as exportFetch } from "../../../lib/export-server-fetch";
