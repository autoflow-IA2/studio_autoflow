import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import { generateImageWithGemini, editImageWithGemini } from "./services/geminiService";
import { getOrCreateCredits, deductCredits, saveImage, getOrCreateSubscription, getUserImages } from "./db";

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

  image: router({
    generate: protectedProcedure
      .input(z.object({ prompt: z.string() }))
      .mutation(async ({ ctx, input }) => {
        // Verificar creditos
        const userCredits = await getOrCreateCredits(ctx.user.id);
        if (userCredits.balance < 1) {
          throw new Error("Creditos insuficientes para gerar imagem");
        }

        // Gerar imagem com Gemini
        const imageUrl = await generateImageWithGemini(input.prompt);

        // Descontar creditos
        await deductCredits(ctx.user.id, 1);

        // Salvar imagem no banco de dados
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
          originalImageUrl: z.string(),
          prompt: z.string(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        // Verificar creditos
        const userCredits = await getOrCreateCredits(ctx.user.id);
        if (userCredits.balance < 1) {
          throw new Error("Creditos insuficientes para editar imagem");
        }

        // Editar imagem com Gemini
        const imageUrl = await editImageWithGemini(
          input.originalImageUrl,
          input.prompt
        );

        // Descontar creditos
        await deductCredits(ctx.user.id, 1);

        // Salvar imagem editada no banco de dados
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
        return await getUserImages(ctx.user.id, input.limit, input.offset);
      }),
  }),

  credits: router({
    getBalance: protectedProcedure.query(async ({ ctx }) => {
      return await getOrCreateCredits(ctx.user.id);
    }),
  }),

  subscription: router({
    getCurrent: protectedProcedure.query(async ({ ctx }) => {
      return await getOrCreateSubscription(ctx.user.id);
    }),
  }),
});

export type AppRouter = typeof appRouter;
