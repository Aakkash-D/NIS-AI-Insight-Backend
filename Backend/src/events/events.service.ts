import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateEventDto } from './dto/create-event.dto';

@Injectable()
export class EventsService {
  constructor(private prisma: PrismaService) {}

  async create(createEventDto: CreateEventDto) {
    const user = await this.prisma.user.findUnique({
      where: {
        id: createEventDto.userId,
      },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return this.prisma.event.create({
      data: {
        ...createEventDto,
        attendedAt: new Date(createEventDto.attendedAt),
      },
    });
  }

  async findAll() {
    return this.prisma.event.findMany({
      include: {
        user: true,
      },
    });
  }
}