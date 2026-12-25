import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Render,
  UseGuards,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AppService } from './app.service.js';
import { BookDTO } from './DTO/book.bto.js';
import { AuthorGuard } from './author.guard.js';

@Controller('books')
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly ConfigService: ConfigService,
  ) {}

  @Get()
  @Render('index')
  findAll() {
    return this.appService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.appService.findOne(id);
  }

  @Post()
  @UseGuards(AuthorGuard)
  createBook(@Body() bookDto: BookDTO) {
    return this.appService.createBook(bookDto);
  }

  @Put(':id')
  @UseGuards(AuthorGuard)
  update(@Param('id') id: string, @Body() bookDto: BookDTO) {
    return this.appService.update(id, bookDto);
  }

  @Delete(':id')
  @UseGuards(AuthorGuard)
  delete(@Param('id') id: string) {
    return this.appService.delete(id);
  }
}
