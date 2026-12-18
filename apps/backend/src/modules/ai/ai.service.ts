import {
  BadRequestException,
  HttpException,
  HttpStatus,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { GenerateContentResponse, GoogleGenAI } from '@google/genai';
import z from 'zod';
import { systemPrompt } from './prompt.js';

const createResponseSchema = (questionCount: number) => ({
  type: 'OBJECT',
  properties: {
    title: { type: 'STRING' },
    cards: {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        properties: {
          question: { type: 'STRING' },
          answer: { type: 'STRING' },
          options: {
            type: 'ARRAY',
            items: { type: 'STRING' },
          },
          explanation: { type: 'STRING' },
        },
        required: ['question', 'answer', 'options', 'explanation'],
        additionalProperties: false,
      },
      minItems: questionCount,
      maxItems: questionCount,
    },
  },
  required: ['title', 'cards'],
  additionalProperties: false,
});

const AiConfig = z.object({
  title: z.string(),
  cards: z.array(
    z.object({
      question: z.string(),
      answer: z.string(),
      options: z.array(z.string()).optional(),
      explanation: z.string().optional(),
    }),
  ),
});

@Injectable()
export class AiService {
  private model: string;

  constructor(private readonly configService: ConfigService) {
    this.model = this.configService.get<string>(
      'GEMINI_MODEL',
      'gemini-3.1-flash-lite',
    );
  }

  async generateCards(
    apiKey: string | undefined,
    pdf: Express.Multer.File | undefined,
    prompt: string,
    url: string,
    options: {
      numberOfQuestions: '5' | '10' | '15' | '20';
      questionType: 'Mixed' | 'Multiple choice' | 'True / False';
      difficulty: 'Easy' | 'Medium' | 'Hard' | 'Mixed';
      extraOptions: string[] | undefined;
    },
    previousCards: Array<{
      question: string;
      answer: string;
      options: string[];
      explanation: string;
    }> = [],
  ) {
    const trimmedApiKey = apiKey?.trim();
    if (!trimmedApiKey) {
      throw new BadRequestException(
        'Gemini API key is required. Add your API key in Settings.',
      );
    }

    const ai = new GoogleGenAI({ apiKey: trimmedApiKey });
    type InputContent =
      { inlineData: { data: string; mimeType: 'application/pdf' } } | string;

    const content: InputContent[] = [];
    const tools: Array<{ urlContext: object }> = [];

    if (pdf) {
      content.push({
        inlineData: {
          data: pdf.buffer.toString('base64'),
          mimeType: 'application/pdf',
        },
      });
    }

    if (url) {
      content.push(`URL: ${url}`);
      tools.push({ urlContext: {} });
    }

    if (prompt) {
      content.push(prompt);
    }

    if (previousCards.length > 0) {
      content.push(`
PREVIOUSLY GENERATED QUESTIONS

The following questions have already been generated from this material. Do not
repeat any question or test the same fact, even with different wording. Use the
answers and options as additional context when avoiding duplicates:

${JSON.stringify(previousCards)}
`);
    }

    let response: GenerateContentResponse;
    const questionCount = Number(options.numberOfQuestions);
    try {
      response = await ai.models.generateContent({
        model: this.model,
        contents: content,
        config: {
          systemInstruction: systemPrompt({
            ...options,
            extraOptions: [
              ...(options.extraOptions ?? []),
              ...(previousCards.length > 0
                ? ['Avoid duplicate questions']
                : []),
            ],
          }),
          responseMimeType: 'application/json',
          responseSchema: createResponseSchema(questionCount),
          tools: url ? tools : undefined,
        },
      });
    } catch (error: unknown) {
      const status =
        typeof error === 'object' && error !== null && 'status' in error
          ? error.status
          : undefined;
      const message =
        typeof error === 'object' &&
        error !== null &&
        'message' in error &&
        typeof error.message === 'string'
          ? error.message
          : '';

      if (status === 429) {
        throw new HttpException(
          'Gemini API quota exceeded. Check your Gemini API plan and billing details.',
          HttpStatus.TOO_MANY_REQUESTS,
        );
      }

      if (
        status === 401 ||
        status === 403 ||
        (status === 400 && /api[_ ]?key/i.test(message))
      ) {
        throw new BadRequestException(
          'Invalid Gemini API key. Please check your key in Settings.',
        );
      }

      throw error;
    }

    if (!response) {
      throw new InternalServerErrorException('Something went wrong with AI.');
    }

    const outputText = response.text;
    if (typeof outputText !== 'string') {
      throw new InternalServerErrorException('AI returned an empty response.');
    }

    const result = AiConfig.parse(JSON.parse(outputText));
    const normalizeQuestion = (question: string) =>
      question
        .normalize('NFKC')
        .toLowerCase()
        .replace(/[^\p{L}\p{N}]+/gu, ' ')
        .trim();
    const seenQuestions = new Set(
      previousCards.map((card) => normalizeQuestion(card.question)),
    );
    for (const card of result.cards) {
      const normalizedQuestion = normalizeQuestion(card.question);
      if (seenQuestions.has(normalizedQuestion)) {
        throw new InternalServerErrorException(
          'Gemini generated a duplicate question. Please try again.',
        );
      }
      seenQuestions.add(normalizedQuestion);
    }
    if (result.cards.length !== questionCount) {
      throw new InternalServerErrorException(
        `AI generated ${result.cards.length} questions instead of ${questionCount}. Please try again.`,
      );
    }

    return {
      ...result,
      cards: result.cards.map((card) => ({
        ...card,
        options:
          card.options && card.options.length > 0
            ? card.options
            : card.answer === 'True' || card.answer === 'False'
              ? ['True', 'False']
              : [],
        explanation: card.explanation ?? '',
      })),
    };
  }
}
