import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProfileDto } from './dto/create-profile.dto';

@Injectable()
export class ProfileService {
  constructor(private prisma: PrismaService) {}

  async create(createProfileDto: CreateProfileDto) {
    return this.prisma.profile.create({
      data: {
        headline: createProfileDto.headline,
        bio: createProfileDto.bio,
        userId: createProfileDto.userId,
      },
    });
  }

  async findAll() {
    return this.prisma.profile.findMany({
      include: {
        user: true,
      },
    });
  }
}