import {
  Body,
  Controller,
  Delete,
  Get,
  Headers,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  Req,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { DeckService } from './deck.service.js';
import { type CreateDeckDto } from './dto/create-deck.dto.js';
import { JwtAccessGuard } from '../auth/guards/jwt-access.guard.js';
import { FileInterceptor } from '@nestjs/platform-express';
import { memoryStorage } from 'multer';
import { CardService } from '../cards/card.service.js';
import { type UpdateDeckDto } from './dto/update-deck.dto.js';

@Controller('decks')
export class DeckController {
  constructor(
    private readonly deckService: DeckService,
    private readonly cardService: CardService,
  ) {}

  @UseGuards(JwtAccessGuard)
  @Get('/:id')
  async getOneDeck(@Req() req: any, @Param('id') deckId: string) {
    return this.deckService.findOneDeck(deckId, req.user.id);
  }

  @Get()
  async getAllDecks(
    @Query('limit', new ParseIntPipe({ optional: true })) limit?: number,
  ) {
    return this.deckService.getAllDecks(limit);
  }

  @UseGuards(JwtAccessGuard)
  @Get('/profile/:profileId')
  async getAllMyDecks(
    @Param('profileId') profileId: string,
    @Req() req: any,
    @Query('limit', new ParseIntPipe({ optional: true })) limit?: number,
  ) {
    return this.deckService.findAllUserDecks(profileId, req.user.id, limit);
  }

  @UseGuards(JwtAccessGuard)
  @Get(':id/history')
  async getFullDeckCompletionHistory(
    @Req() req: any,
    @Param('id') deckId: string,
    @Query('limit', new ParseIntPipe({ optional: true })) limit?: number,
  ) {
    return this.deckService.getFullDeckCompletionHistory(
      deckId,
      req.user.id,
      limit,
    );
  }

  @Get(':id/cards')
  async getAllCardsFromDeck(@Param('id') deckId: string) {
    return this.cardService.getCardsFromDeck(deckId);
  }

  private parseExtraOptions(extraOptions: CreateDeckDto['extraOptions']) {
    return typeof extraOptions === 'string'
      ? JSON.parse(extraOptions)
      : extraOptions;
  }

  @Post('generate')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: memoryStorage(),
      limits: {
        fileSize: 50 * 1024 * 1024,
      },
    }),
  )
  async generateGuestDeck(
    @Headers('x-gemini-api-key') geminiApiKey: string | undefined,
    @Body() dto: CreateDeckDto,
    @UploadedFile() pdf?: Express.Multer.File,
  ) {
    return this.deckService.generateGuestDeck(
      geminiApiKey,
      pdf,
      dto?.prompt,
      dto?.url,
      dto?.difficulty,
      dto?.numberOfQuestions,
      dto?.questionType,
      this.parseExtraOptions(dto.extraOptions),
    );
  }

  @Post()
  @UseGuards(JwtAccessGuard)
  @UseInterceptors(
    FileInterceptor('file', {
      storage: memoryStorage(),
      limits: {
        fileSize: 50 * 1024 * 1024,
      },
    }),
  )
  async createDeck(
    @Headers('x-gemini-api-key') geminiApiKey: string | undefined,
    @Req() req: any,
    @Body() dto: CreateDeckDto,
    @UploadedFile() pdf?: Express.Multer.File,
  ) {
    return this.deckService.createDeck(
      geminiApiKey,
      req.user.id,
      dto.title,
      pdf,
      dto?.prompt,
      dto?.url,
      dto?.difficulty,
      dto?.numberOfQuestions,
      dto?.questionType,
      this.parseExtraOptions(dto.extraOptions),
    );
  }

  @UseGuards(JwtAccessGuard)
  @Post(':id/more')
  async generateMoreCards(
    @Headers('x-gemini-api-key') geminiApiKey: string | undefined,
    @Req() req: any,
    @Param('id') deckId: string,
  ) {
    return this.deckService.generateMoreCards(
      geminiApiKey,
      deckId,
      req.user.id,
    );
  }

  @UseGuards(JwtAccessGuard)
  @Patch(':id')
  async updateDesk(@Param('id') deckId: string, @Body() dto: UpdateDeckDto) {
    return this.deckService.updateDesk(deckId, dto);
  }

  @UseGuards(JwtAccessGuard)
  @Delete(':id')
  async deleteDesk(@Param('id') deckId: string) {
    return this.deckService.deleteDeck(deckId);
  }
}
