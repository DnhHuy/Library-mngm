import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { AppService } from './app.service.js';
import { BookDTO } from './DTO/book.bto.js';

@Controller('books')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  findAll() {
    return this.appService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.appService.findOne(id);
  }

  @Post()
  createBook(@Body() bookDto: BookDTO) {
    return this.appService.createBook(bookDto);
  }

  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() bookDto: BookDTO) {
    return this.appService.update(id, bookDto);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.appService.delete(id);
  }
}
