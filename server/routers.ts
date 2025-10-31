import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import { generateImage } from "./_core/imageGeneration";
import { deductCredits, getOrCreateCredits, saveImage, getUserImages, getOrCreateSubscription } from "./db";
import { TRPCError } from "@trpc/server";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Image generation and editing
  image: router({
    generate: protectedProcedure
      .input(
        z.object({
          prompt: z.string().min(1).max(1000),
        })
      )
      .mutation(async ({ ctx, input }) => {
        // Check subscription and credits
        const subscription = await getOrCreateSubscription(ctx.user.id);
        const userCredits = await getOrCreateCredits(ctx.user.id);

        // Check if user has credits
        if (userCredits.balance < 1) {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "Insufficient credits. Please upgrade your plan.",
          });
        }

        // Generate image using Gemini API
        const { url: imageUrl } = await generateImage({
          prompt: input.prompt,
        });

        // Deduct credits
        await deductCredits(ctx.user.id, 1);

        // Save image to database
        await saveImage({
          userId: ctx.user.id,
          prompt: input.prompt,
          imageUrl,
          type: "generated",
          creditsUsed: 1,
        } as any);

        return {
          imageUrl,
          creditsRemaining: userCredits.balance - 1,
        };
      }),

    edit: protectedProcedure
      .input(
        z.object({
          prompt: z.string().min(1).max(1000),
          originalImageUrl: z.string().url(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        // Check credits
        const userCredits = await getOrCreateCredits(ctx.user.id);

        if (userCredits.balance < 1) {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "Insufficient credits. Please upgrade your plan.",
          });
        }

        // Edit image using Gemini API
        const { url: imageUrl } = await generateImage({
          prompt: input.prompt,
          originalImages: [
            {
              url: input.originalImageUrl,
              mimeType: "image/jpeg",
            },
          ],
        });

        // Deduct credits
        await deductCredits(ctx.user.id, 1);

        // Save edited image to database
        await saveImage({
          userId: ctx.user.id,
          prompt: input.prompt,
          imageUrl,
          originalImageUrl: input.originalImageUrl,
          type: "edited",
          creditsUsed: 1,
        } as any);

        return {
          imageUrl,
          creditsRemaining: userCredits.balance - 1,
        };
      }),

    history: protectedProcedure
      .input(
        z.object({
          limit: z.number().default(20),
          offset: z.number().default(0),
        })
      )
      .query(async ({ ctx, input }) => {
        return getUserImages(ctx.user.id, input.limit, input.offset);
      }),
  }),

  // Credits management
  credits: router({
    getBalance: protectedProcedure.query(async ({ ctx }) => {
      const userCredits = await getOrCreateCredits(ctx.user.id);
      return userCredits;
    }),
  }),

  // Subscription management
  subscription: router({
    getCurrent: protectedProcedure.query(async ({ ctx }) => {
      const subscription = await getOrCreateSubscription(ctx.user.id);
      return subscription;
    }),
  }),
});

export type AppRouter = typeof appRouter;
