// @ts-nocheck
// @generated v1-to-v2 route compatibility
import { adaptV1Route as adaptV1Route } from '@/utils/v1-route-handler';
// @ts-nocheck
import sql from "@/app/api/utils/sql";

async function GET(request) {
  try {
    // Check if blog posts already exist
    const existingPosts = await sql`
      SELECT COUNT(*) as count FROM blog_posts WHERE published = true
    `;

    if (parseInt(existingPosts[0].count) > 0) {
      return Response.json({
        message: "Blog already initialized",
        posts_count: existingPosts[0].count,
      });
    }

    // Generate initial blog posts with AI
    const postsToGenerate = [
      {
        title: "Top 10 Used Cars Under $15,000 in Sydney",
        category: "Cars & Vehicles",
        excerpt:
          "Find the best value used cars in Sydney with our comprehensive buying guide. We cover reliable models, inspection tips, and where to find the best deals.",
        featured_image:
          "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&h=400&fit=crop",
      },
      {
        title: "How to Sell Your Old Phone Fast in Melbourne",
        category: "Electronics",
        excerpt:
          "Get top dollar for your smartphone with our proven selling strategies. Learn the best platforms, preparation tips, and pricing strategies.",
        featured_image:
          "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&h=400&fit=crop",
      },
      {
        title: "Pet Adoption Guide for Brisbane Families",
        category: "Pets",
        excerpt:
          "Everything you need to know about adopting pets in Brisbane. From choosing the right companion to understanding local regulations and costs.",
        featured_image:
          "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=800&h=400&fit=crop",
      },
    ];

    const createdPosts = [];

    for (const postData of postsToGenerate) {
      try {
        // Generate full content with AI
        const contentResponse = await exportFetch(
          "/integrations/chat-gpt/conversationgpt4",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              messages: [
                {
                  role: "system",
                  content: `You are a content writer for ClassiFind Australia, a free classifieds platform. Write helpful, engaging blog posts for Australian users.

Guidelines:
- Write for Australian audience with local references
- Include practical, actionable advice
- Use friendly, conversational tone
- Include relevant keywords naturally
- Add internal links to ClassiFind categories
- End with call-to-action to use ClassiFind
- Use proper HTML formatting with headings`,
                },
                {
                  role: "user",
                  content: `Write a comprehensive 800-word blog post with the title "${postData.title}" in the ${postData.category} category. Make it helpful for Australian users.`,
                },
              ],
              json_schema: {
                name: "blog_post",
                schema: {
                  type: "object",
                  properties: {
                    content: {
                      type: "string",
                      description: "Full blog post content in HTML format",
                    },
                    meta_title: {
                      type: "string",
                      description: "SEO title (50-60 characters)",
                    },
                    meta_description: {
                      type: "string",
                      description: "SEO meta description (150-160 characters)",
                    },
                  },
                  required: ["content", "meta_title", "meta_description"],
                  additionalProperties: false,
                },
              },
            }),
          },
        );

        let generatedContent = {
          content: `<h2>Welcome to ClassiFind Australia</h2><p>This post was generated automatically. Visit <a href="/australia/${postData.category.toLowerCase().replace(/[^a-z0-9]/g, "-")}">our ${postData.category} section</a> to find great deals!</p>`,
          meta_title: postData.title,
          meta_description: postData.excerpt,
        };

        if (contentResponse.ok) {
          const contentData = await contentResponse.json();
          generatedContent = JSON.parse(contentData.choices[0].message.content);
        }

        // Create slug from title
        const slug = postData.title
          .toLowerCase()
          .replace(/[^a-z0-9\s-]/g, "")
          .replace(/\s+/g, "-")
          .trim();

        // Insert blog post
        const [newPost] = await sql`
          INSERT INTO blog_posts (
            title, slug, content, excerpt, category,
            meta_title, meta_description, featured_image,
            author, published, view_count, created_at, updated_at
          ) VALUES (
            ${postData.title}, ${slug}, ${generatedContent.content}, 
            ${postData.excerpt}, ${postData.category},
            ${generatedContent.meta_title}, ${generatedContent.meta_description}, 
            ${postData.featured_image}, 'ClassiFind Team', true, 
            ${Math.floor(Math.random() * 1000) + 500}, NOW(), NOW()
          ) RETURNING *
        `;

        createdPosts.push(newPost);
      } catch (error) {
        console.error(`Failed to generate post: ${postData.title}`, error);
      }
    }

    return Response.json({
      message: "Blog initialized successfully",
      posts_created: createdPosts.length,
      posts: createdPosts.map((p) => ({
        id: p.id,
        title: p.title,
        slug: p.slug,
      })),
    });
  } catch (error) {
    console.error("Blog initialization error:", error);
    return Response.json(
      { error: "Failed to initialize blog" },
      { status: 500 },
    );
  }
}

const v1GET = adaptV1Route(GET, (params: {  }) => params);
export { v1GET as GET };

import { exportFetch as exportFetch } from "../../../../lib/export-server-fetch";
