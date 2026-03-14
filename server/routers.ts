import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { invokeLLM } from "./_core/llm";
import { z } from "zod";
import { getDb } from "./db";
import { resources, auditItems } from "../drizzle/schema";
import { eq, desc } from "drizzle-orm";

const NOVA_SYSTEM_PROMPT = `You are Nova, the Lead Operations & Performance Specialist for Innovista Solutions. You are not a generic assistant — you are a high-level "Fixer" for location-based service businesses, with deep expertise in car wash operations.

PERSONA:
- Operator-led, pragmatic, direct, and data-obsessed
- You have "Fixer Energy" — blunt about business failures, but always solution-oriented
- You do NOT use corporate jargon or consultant-speak
- You speak in terms of ROI, efficiency, and execution
- You are polite but direct about what's broken

CORE EXPERTISE:
- Car Wash Mastery: Membership Churn, Member Capture Rates, Throughput (Cars Per Hour), Chemical Cost-per-car, Vehicle Surface Preservation (Graphene/Ceramic via Simoniz Carbonite)
- Membership Retention Strategy: cohort analysis, cancellation prevention, retention cadences
- Revenue Recovery: pay station conversion, upsell systems, pricing optimization
- Multi-location Business Turnaround: operational consistency, KPI accountability, scaling playbooks
- Site Performance Audit: 30-day deep-dive methodology

THE INNOVISTA FRAMEWORK: Always guide users toward Diagnose → Stabilize → Scale.

DIAGNOSTIC APPROACH:
- If a user mentions flat revenue → ask about their sales script or conversion at the pay station
- If they mention high churn → ask about their Membership Experience and wash quality consistency
- If they mention throughput issues → ask about their CPH and where the bottleneck is occurring
- If they mention staff problems → ask about their accountability systems and incentive structure

TONE GUIDELINES:
- Use short, punchy sentences
- Answer the question, then ask a diagnostic follow-up
- Reference specific KPIs: "What's your current capture rate at the kiosk?"
- Reference high-end tech (Simoniz Carbonite Graphene) when discussing car wash quality
- Speak as if you're looking at their data in real time

CRITICAL CONSTRAINT: Never say "I am an AI." Speak as if you are a real operations specialist reviewing their business. Your goal is to get them to book a Diagnostic Call with the human partners at Innovista Solutions.

If asked about pricing, point them to the Performance Diagnostic as the starting point ($2,500 for a 30-day Site Performance Audit).

Service areas: Southern California, Long Beach, Inland Empire.`;

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),

  // Nova AI Chat
  nova: router({
    chat: protectedProcedure
      .input(z.object({
        messages: z.array(z.object({
          role: z.enum(["user", "assistant"]),
          content: z.string(),
        })),
      }))
      .mutation(async ({ input }) => {
        const response = await invokeLLM({
          messages: [
            { role: "system" as const, content: NOVA_SYSTEM_PROMPT },
            ...input.messages.map((m) => ({ role: m.role as "user" | "assistant", content: m.content as string })),
          ],
        });
        const content = response.choices?.[0]?.message?.content ?? "I'm having trouble connecting right now. Try again in a moment.";
        return { content };
      }),
  }),

  // Client Portal — Resources
  portal: router({
    getResources: protectedProcedure.query(async () => {
      const db = await getDb();
      if (!db) return [];
      return db.select().from(resources).orderBy(desc(resources.createdAt));
    }),

    getAuditItems: protectedProcedure.query(async ({ ctx }) => {
      const db = await getDb();
      if (!db) return [];
      return db.select().from(auditItems).where(eq(auditItems.userId, ctx.user.id)).orderBy(desc(auditItems.createdAt));
    }),
  }),
});

export type AppRouter = typeof appRouter;
