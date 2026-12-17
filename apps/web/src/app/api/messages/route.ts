// @ts-nocheck
// @generated v1-to-v2 route compatibility
import { adaptV1Route as adaptV1Route } from '@/utils/v1-route-handler';
// @ts-nocheck
import sql from "@/app/api/utils/sql";
import { auth } from "../../../auth";

async function GET(request) {
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;
    const { searchParams } = new URL(request.url);
    const listingId = searchParams.get("listingId");
    const conversationWith = searchParams.get("with"); // Get conversation with specific user

    let messages;

    if (listingId) {
      // Get messages for a specific listing
      messages = await sql`
        SELECT 
          m.*,
          sender.name as sender_name,
          sender.email as sender_email,
          receiver.name as receiver_name,
          receiver.email as receiver_email,
          l.title as listing_title
        FROM messages m
        JOIN auth_users sender ON m.sender_id = sender.id
        JOIN auth_users receiver ON m.receiver_id = receiver.id
        JOIN listings l ON m.listing_id = l.id
        WHERE m.listing_id = ${listingId}
        AND (m.sender_id = ${userId} OR m.receiver_id = ${userId})
        ORDER BY m.created_at ASC
      `;
    } else if (conversationWith) {
      // Get conversation between two users
      messages = await sql`
        SELECT 
          m.*,
          sender.name as sender_name,
          sender.email as sender_email,
          receiver.name as receiver_name,
          receiver.email as receiver_email,
          l.title as listing_title
        FROM messages m
        JOIN auth_users sender ON m.sender_id = sender.id
        JOIN auth_users receiver ON m.receiver_id = receiver.id
        JOIN listings l ON m.listing_id = l.id
        WHERE (
          (m.sender_id = ${userId} AND m.receiver_id = ${conversationWith}) OR
          (m.sender_id = ${conversationWith} AND m.receiver_id = ${userId})
        )
        ORDER BY m.created_at ASC
      `;
    } else {
      // Get all conversations for user (grouped by listing and other party)
      messages = await sql`
        SELECT DISTINCT ON (m.listing_id, 
          CASE WHEN m.sender_id = ${userId} THEN m.receiver_id ELSE m.sender_id END)
          m.*,
          sender.name as sender_name,
          sender.email as sender_email,
          receiver.name as receiver_name,
          receiver.email as receiver_email,
          l.title as listing_title,
          l.images->0 as listing_image,
          CASE WHEN m.sender_id = ${userId} THEN m.receiver_id ELSE m.sender_id END as other_user_id,
          CASE WHEN m.sender_id = ${userId} THEN receiver.name ELSE sender.name END as other_user_name
        FROM messages m
        JOIN auth_users sender ON m.sender_id = sender.id
        JOIN auth_users receiver ON m.receiver_id = receiver.id
        JOIN listings l ON m.listing_id = l.id
        WHERE (m.sender_id = ${userId} OR m.receiver_id = ${userId})
        ORDER BY m.listing_id, 
          CASE WHEN m.sender_id = ${userId} THEN m.receiver_id ELSE m.sender_id END,
          m.created_at DESC
      `;
    }

    // Mark messages as read if they were received by current user
    if (listingId || conversationWith) {
      await sql`
        UPDATE messages 
        SET read_at = CURRENT_TIMESTAMP
        WHERE receiver_id = ${userId}
        AND read_at IS NULL
        ${listingId ? sql`AND listing_id = ${listingId}` : sql``}
        ${conversationWith ? sql`AND sender_id = ${conversationWith}` : sql``}
      `;
    }

    return Response.json({ messages });
  } catch (error) {
    console.error("Error fetching messages:", error);
    return Response.json(
      { error: "Failed to fetch messages" },
      { status: 500 },
    );
  }
}

async function POST(request) {
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { listingId, receiverId, message } = await request.json();
    const senderId = session.user.id;

    if (!listingId || !receiverId || !message?.trim()) {
      return Response.json(
        { error: "Listing ID, receiver ID, and message are required" },
        { status: 400 },
      );
    }

    // Verify listing exists and get the owner
    const listing = await sql`
      SELECT id, user_id as owner_id, title
      FROM listings 
      WHERE id = ${listingId} AND status = 'active'
    `;

    if (listing.length === 0) {
      return Response.json({ error: "Listing not found" }, { status: 404 });
    }

    // Verify receiver exists
    const receiver = await sql`
      SELECT id FROM auth_users WHERE id = ${receiverId}
    `;

    if (receiver.length === 0) {
      return Response.json({ error: "Receiver not found" }, { status: 404 });
    }

    // Don't allow messaging yourself
    if (senderId === receiverId) {
      return Response.json(
        { error: "Cannot send message to yourself" },
        { status: 400 },
      );
    }

    // Insert message
    const newMessage = await sql`
      INSERT INTO messages (listing_id, sender_id, receiver_id, message)
      VALUES (${listingId}, ${senderId}, ${receiverId}, ${message.trim()})
      RETURNING *
    `;

    return Response.json({
      message: "Message sent successfully",
      messageId: newMessage[0].id,
    });
  } catch (error) {
    console.error("Error sending message:", error);
    return Response.json({ error: "Failed to send message" }, { status: 500 });
  }
}

const v1GET = adaptV1Route(GET, (params: {  }) => params);
export { v1GET as GET };
const v1POST = adaptV1Route(POST, (params: {  }) => params);
export { v1POST as POST };
