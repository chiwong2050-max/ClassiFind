// @ts-nocheck
// @generated v1-to-v2 route compatibility
import { adaptV1Route as adaptV1Route } from '@/utils/v1-route-handler';
// @ts-nocheck
import { generateMathChallenge } from "@/app/api/utils/bot-defense";

async function GET(request) {
  try {
    const challenge = generateMathChallenge();

    return Response.json({
      challengeId: challenge.challengeId,
      question: challenge.question,
    });
  } catch (error) {
    console.error("Error generating math challenge:", error);
    return Response.json(
      { error: "Failed to generate challenge" },
      { status: 500 },
    );
  }
}

const v1GET = adaptV1Route(GET, (params: {  }) => params);
export { v1GET as GET };
