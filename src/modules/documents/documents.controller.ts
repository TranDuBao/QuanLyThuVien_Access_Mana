import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { Permissions } from '../../common/decorators/permissions.decorator';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { PermissionsGuard } from '../../common/guards/permissions.guard';
import { DocumentsService } from './documents.service';

@Controller('documents')
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class DocumentsController {
  constructor(private readonly documentsService: DocumentsService) {}

  @Get()
  @Permissions('books.view')
  list() {
    return this.documentsService.list();
  }

  @Post()
  @Permissions('books.manage')
  create(@Body('title') title: string, @Body('author') author: string) {
    return this.documentsService.create(title, author);
  }
}
