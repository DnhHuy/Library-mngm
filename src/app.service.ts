import { Injectable, NotFoundException } from '@nestjs/common';
import { BookDTO } from './DTO/book.bto.js';

var bookList: BookDTO[] = [];

@Injectable()
export class AppService {
  createBook(bookDto: BookDTO): BookDTO {
    bookList.push(bookDto);
    return bookDto;
  }

  findAll(): BookDTO[] {
    return bookList;
  }

  findOne(id: string): BookDTO {
    const book = bookList.find((book) => book.id === id);
    if (!book) {
      throw new NotFoundException(`Sách không tìm thấy với id ${id}`);
    }
    return book;
  }

  update(id: string, bookDto: BookDTO): BookDTO | undefined {
    const index = this.findOne(id);
    Object.assign(index, bookDto);
    return index;
  }

  delete(id: string): BookDTO | undefined {
    const index = this.findOne(id);
    const bookIndex = bookList.indexOf(index);
    bookList.splice(bookIndex, 1);
    return index;
  }
}
