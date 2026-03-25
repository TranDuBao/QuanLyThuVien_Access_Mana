import { Injectable } from '@nestjs/common';

export interface DocumentItem {
  id: number;
  title: string;
  author: string;
}

@Injectable()
export class DocumentsService {
  private readonly docs: DocumentItem[] = [
    { id: 1, title: 'Clean Architecture', author: 'Robert C. Martin' },
    { id: 2, title: 'Designing Data-Intensive Applications', author: 'Martin Kleppmann' },
  ];

  list() {
    return this.docs;
  }

  create(title: string, author: string) {
    const id = this.docs.length + 1;
    const item = { id, title, author };
    this.docs.push(item);
    return item;
  }
}
