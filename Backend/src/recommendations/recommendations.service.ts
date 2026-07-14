import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class RecommendationsService {
  constructor(private prisma: PrismaService) {}

  async saveRecommendation(userId: number, suggestions: string) {
    return this.prisma.recommendation.create({
      data: {
        userId,
        suggestions,
      },
    });
  }

  async getRecommendations(userId: number) {
    return this.prisma.recommendation.findMany({
      where: {
        userId,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }
}