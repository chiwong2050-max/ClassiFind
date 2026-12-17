// @ts-nocheck
// @generated v1-to-v2 route compatibility
import { adaptV1Route as adaptV1Route } from '@/utils/v1-route-handler';
// @ts-nocheck
import sql from "@/app/api/utils/sql";
import { auth } from "../../../auth";
import { sendEmail } from "@/app/api/utils/send-email";

async function POST(request) {
  try {
    const session = await auth();
    if (!session) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { action, referee_email, referral_code } = await request.json();

    if (action === "generate_link") {
      // Generate unique referral code
      const referralCode = btoa(session.user.id)
        .replace(/[^a-zA-Z0-9]/g, "")
        .substring(0, 8);
      const referralUrl = `${process.env.APP_URL}/australia?ref=${referralCode}`;

      // Track referral generation
      return Response.json({
        referral_url: referralUrl,
        referral_code: referralCode,
        message: "Referral link generated successfully",
      });
    }

    if (action === "invite_friend" && referee_email) {
      // Create pending referral
      const referralCode = btoa(session.user.id)
        .replace(/[^a-zA-Z0-9]/g, "")
        .substring(0, 8);

      // Check if referral already exists
      const existingReferral = await sql`
        SELECT id FROM referrals 
        WHERE referrer_user_id = ${session.user.id} AND referee_email = ${referee_email}
      `;

      if (existingReferral.length > 0) {
        return Response.json(
          { error: "You've already referred this email" },
          { status: 409 },
        );
      }

      // Insert new referral
      const [newReferral] = await sql`
        INSERT INTO referrals (
          referrer_user_id, referee_email, status, created_at
        ) VALUES (
          ${session.user.id}, ${referee_email}, 'pending', NOW()
        ) RETURNING *
      `;

      // Send invitation email
      try {
        const inviteUrl = `${process.env.APP_URL}/australia?ref=${referralCode}`;
        const emailHtml = `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <div style="background: linear-gradient(135deg, #2563eb, #7c3aed); padding: 40px 20px; text-align: center;">
              <h1 style="color: white; margin: 0;">🎉 You're Invited to ClassiFind Australia!</h1>
            </div>
            
            <div style="padding: 40px 20px; background: #f9fafb;">
              <p style="font-size: 18px; color: #374151; margin-bottom: 20px;">
                Hey there! 👋
              </p>
              
              <p style="color: #6b7280; line-height: 1.6;">
                <strong>${session.user.name}</strong> thinks you'd love ClassiFind Australia - 
                our 100% FREE classifieds platform where you can buy and sell anything across Australia!
              </p>
              
              <div style="background: white; padding: 30px; border-radius: 10px; margin: 30px 0; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
                <h3 style="color: #2563eb; margin-top: 0;">🚀 Why ClassiFind Australia?</h3>
                <ul style="color: #6b7280; line-height: 1.8;">
                  <li>✅ <strong>100% FREE</strong> to post and browse</li>
                  <li>🤖 <strong>AI-powered search</strong> finds exactly what you need</li>
                  <li>🇦🇺 <strong>Australia-wide</strong> coverage</li>
                  <li>🛡️ <strong>Safe & secure</strong> platform</li>
                  <li>📱 <strong>Mobile-friendly</strong> design</li>
                </ul>
              </div>
              
              <div style="text-align: center; margin: 40px 0;">
                <a href="${inviteUrl}" 
                   style="background: #2563eb; color: white; text-decoration: none; padding: 15px 30px; border-radius: 8px; font-weight: bold; display: inline-block; font-size: 16px;">
                  🎁 Join ClassiFind Now (FREE)
                </a>
              </div>
              
              <div style="background: #fef3c7; padding: 20px; border-radius: 8px; border-left: 4px solid #f59e0b;">
                <h4 style="color: #92400e; margin-top: 0;">🎯 Bonus: Help Your Friend Too!</h4>
                <p style="color: #92400e; margin: 0; font-size: 14px;">
                  When you sign up and post your first ad, ${session.user.name} gets a <strong>Featured Badge</strong> 
                  for 7 days, giving their listings extra visibility!
                </p>
              </div>
              
              <p style="color: #9ca3af; font-size: 14px; margin-top: 40px; text-align: center;">
                ClassiFind Australia - 100% Free Forever<br>
                Made with ❤️ for Australian buyers and sellers
              </p>
            </div>
          </div>
        `;

        await sendEmail({
          to: referee_email,
          from: "ClassiFind Australia <noreply@classifind.online>",
          subject: `🎉 ${session.user.name} invited you to ClassiFind Australia!`,
          html: emailHtml,
          text: `${session.user.name} invited you to ClassiFind Australia! Join our free classifieds platform: ${inviteUrl}`,
        });

        return Response.json({
          message: "Invitation sent successfully!",
          referral_id: newReferral.id,
        });
      } catch (emailError) {
        console.error("Failed to send invitation email:", emailError);
        return Response.json({
          message:
            "Referral created but email failed to send. Please share the link manually.",
          manual_link: `${process.env.APP_URL}/australia?ref=${referralCode}`,
        });
      }
    }

    if (action === "process_signup" && referral_code) {
      // Process referral when someone signs up via referral link
      const referrerUserId = atob(referral_code.padEnd(12, "A")).substring(
        0,
        10,
      );

      // Find the referrer
      const referrer = await sql`
        SELECT id FROM auth_users WHERE id = ${referrerUserId}
      `;

      if (referrer.length === 0) {
        return Response.json(
          { error: "Invalid referral code" },
          { status: 400 },
        );
      }

      // Update or create referral record
      const existingReferral = await sql`
        SELECT id FROM referrals 
        WHERE referrer_user_id = ${referrerUserId} AND referee_user_id = ${session.user.id}
      `;

      if (existingReferral.length === 0) {
        // Create new referral
        await sql`
          INSERT INTO referrals (
            referrer_user_id, referee_user_id, status, completed_at, created_at
          ) VALUES (
            ${referrerUserId}, ${session.user.id}, 'completed', NOW(), NOW()
          )
        `;
      } else {
        // Update existing referral
        await sql`
          UPDATE referrals 
          SET referee_user_id = ${session.user.id}, status = 'completed', completed_at = NOW()
          WHERE id = ${existingReferral[0].id}
        `;
      }

      // Give referrer a featured badge for 7 days
      const badgeExpiry = new Date();
      badgeExpiry.setDate(badgeExpiry.getDate() + 7);

      await sql`
        INSERT INTO user_badges (
          user_id, badge_type, badge_reason, expires_at, created_at
        ) VALUES (
          ${referrerUserId}, 'featured', 'referral_reward', ${badgeExpiry.toISOString()}, NOW()
        )
        ON CONFLICT (user_id, badge_type) 
        DO UPDATE SET expires_at = ${badgeExpiry.toISOString()}
      `;

      return Response.json({ message: "Referral processed successfully" });
    }

    return Response.json({ error: "Invalid action" }, { status: 400 });
  } catch (error) {
    console.error("Referral API error:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}

async function GET(request) {
  try {
    const session = await auth();
    if (!session) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Get referral stats
    const [stats] = await sql`
      SELECT 
        COUNT(*) as total_referrals,
        COUNT(CASE WHEN status = 'completed' THEN 1 END) as completed_referrals,
        COUNT(CASE WHEN status = 'pending' THEN 1 END) as pending_referrals
      FROM referrals 
      WHERE referrer_user_id = ${session.user.id}
    `;

    // Get recent referrals
    const recentReferrals = await sql`
      SELECT 
        r.referee_email, r.status, r.created_at, r.completed_at,
        u.name as referee_name
      FROM referrals r
      LEFT JOIN auth_users u ON r.referee_user_id = u.id
      WHERE r.referrer_user_id = ${session.user.id}
      ORDER BY r.created_at DESC
      LIMIT 10
    `;

    // Check current featured badge status
    const [featuredBadge] = await sql`
      SELECT expires_at FROM user_badges 
      WHERE user_id = ${session.user.id} AND badge_type = 'featured' 
      AND expires_at > NOW()
    `;

    return Response.json({
      stats: {
        total: parseInt(stats.total_referrals),
        completed: parseInt(stats.completed_referrals),
        pending: parseInt(stats.pending_referrals),
      },
      recent_referrals: recentReferrals,
      featured_badge: featuredBadge || null,
    });
  } catch (error) {
    console.error("Referral stats error:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}

const v1POST = adaptV1Route(POST, (params: {  }) => params);
export { v1POST as POST };
const v1GET = adaptV1Route(GET, (params: {  }) => params);
export { v1GET as GET };
