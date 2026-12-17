// @ts-nocheck
// @generated v1-to-v2 route compatibility
import { adaptV1Route as adaptV1Route } from '@/utils/v1-route-handler';
// @ts-nocheck
import sql from "@/app/api/utils/sql";

async function POST(request) {
  try {
    const { slug } = await request.json();

    if (!slug) {
      return Response.json({ error: "Slug is required" }, { status: 400 });
    }

    // Update business with comprehensive data
    const result = await sql`
      UPDATE business_homepages
      SET
        story = 'Our journey began 10 years ago with a simple mission: to provide exceptional service that exceeds expectations. What started as a small operation has grown into a trusted name in the industry, serving hundreds of satisfied clients. We believe in quality, integrity, and building lasting relationships with every customer we serve.',
        mission_statement = 'To deliver outstanding results through dedication, expertise, and unwavering commitment to customer satisfaction. We strive to set new standards of excellence in everything we do.',
        years_experience = 10,
        video_links = COALESCE(video_links, '[]'::jsonb) || '["https://www.youtube.com/watch?v=dQw4w9WgXcQ"]'::jsonb,
        gallery_images = COALESCE(gallery_images, '[]'::jsonb) || '[
          "https://images.unsplash.com/photo-1556740738-b6a63e27c4df",
          "https://images.unsplash.com/photo-1497366216548-37526070297c",
          "https://images.unsplash.com/photo-1497366811353-6870744d04b2"
        ]'::jsonb,
        portfolio_items = '[
          {
            "title": "Premium Project Alpha",
            "description": "A comprehensive solution delivered on time and beyond expectations",
            "image": "https://images.unsplash.com/photo-1460925895917-afdab827c52f",
            "link": "https://example.com"
          },
          {
            "title": "Innovative Solution Beta",
            "description": "Cutting-edge implementation that transformed our client business",
            "image": "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40"
          },
          {
            "title": "Success Story Gamma",
            "description": "Outstanding results that exceeded all project goals",
            "image": "https://images.unsplash.com/photo-1551434678-e076c223a692"
          }
        ]'::jsonb,
        testimonials = '[
          {
            "name": "Sarah Johnson",
            "rating": 5,
            "review": "Absolutely phenomenal service! They exceeded all my expectations and delivered outstanding results. Highly recommended!",
            "title": "Business Owner",
            "date": "2024-10-15"
          },
          {
            "name": "Michael Chen",
            "rating": 5,
            "review": "Professional, reliable, and exceptional quality. This is the team you want for your project!",
            "title": "Marketing Director",
            "date": "2024-09-22"
          },
          {
            "name": "Emma Williams",
            "rating": 5,
            "review": "Best decision we made! The attention to detail and customer service was outstanding from start to finish.",
            "title": "Entrepreneur",
            "date": "2024-11-05"
          }
        ]'::jsonb,
        team_members = '[
          {
            "name": "Alex Thompson",
            "role": "Founder & CEO",
            "bio": "10+ years of industry experience and passionate about delivering excellence",
            "email": "alex@example.com"
          },
          {
            "name": "Jordan Lee",
            "role": "Operations Manager",
            "bio": "Expert in streamlining processes and ensuring customer satisfaction"
          },
          {
            "name": "Taylor Smith",
            "role": "Senior Specialist",
            "bio": "Dedicated professional with a track record of exceptional results"
          }
        ]'::jsonb,
        certifications = '[
          {
            "name": "Professional Certification Level 3",
            "issuer": "Industry Standards Authority",
            "year": "2023",
            "credential_id": "PSC-2023-4567"
          },
          {
            "name": "Advanced Training Certificate",
            "issuer": "National Training Board",
            "year": "2022"
          }
        ]'::jsonb,
        awards = '[
          {
            "title": "Excellence in Service Award",
            "issuer": "Business Excellence Council",
            "year": "2024",
            "description": "Recognized for outstanding customer service and business practices"
          },
          {
            "title": "Top Rated Professional 2023",
            "issuer": "Industry Review Board",
            "year": "2023"
          }
        ]'::jsonb,
        faqs = '[
          {
            "question": "What makes your service different from competitors?",
            "answer": "We combine years of experience with personalized attention to every project. Our commitment to quality and customer satisfaction sets us apart from the competition."
          },
          {
            "question": "How quickly can you start on my project?",
            "answer": "Most projects can begin within 1-2 weeks. We offer flexible scheduling to accommodate your timeline and ensure prompt service."
          },
          {
            "question": "Do you offer any guarantees?",
            "answer": "Yes! We stand behind our work with a 100% satisfaction guarantee. If you are not completely satisfied, we will make it right."
          },
          {
            "question": "What areas do you service?",
            "answer": "We proudly serve the entire metropolitan area and surrounding regions. Contact us to confirm service in your specific location."
          },
          {
            "question": "How can I get a quote?",
            "answer": "Simply contact us via phone, email, or our online form. We will schedule a consultation and provide a detailed, transparent quote."
          }
        ]'::jsonb,
        additional_links = '["https://example.com/portfolio"]'::jsonb
      WHERE slug = ${slug}
      RETURNING *
    `;

    if (result.length === 0) {
      return Response.json({ error: "Business not found" }, { status: 404 });
    }

    return Response.json({
      success: true,
      message: "Comprehensive data added successfully!",
      business: result[0],
    });
  } catch (error) {
    console.error("Error adding comprehensive data:", error);
    return Response.json(
      { error: "Failed to add data", details: error.message },
      { status: 500 },
    );
  }
}

const v1POST = adaptV1Route(POST, (params: {  }) => params);
export { v1POST as POST };
