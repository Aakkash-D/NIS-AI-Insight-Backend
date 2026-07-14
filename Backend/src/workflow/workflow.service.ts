import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { GeminiService } from '../gemini/gemini.service';
import { RecommendationsService } from '../recommendations/recommendations.service';

@Injectable()
export class WorkflowService {
  constructor(
    private prisma: PrismaService,
    private geminiService: GeminiService,
    private recommendationsService: RecommendationsService,
  ) {}

  // STEP 61
  async checkProfile(userId: number) {
    const user = await this.prisma.user.findUnique({
      where: {
        id: userId,
      },
      include: {
        profile: true,
      },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    if (!user.profile) {
      return {
        completed: false,
        stage: 'PROFILE',
        message: 'Complete your profile first.',
      };
    }

    return {
      completed: true,
      stage: 'PROFILE',
      message: 'Profile completed.',
    };
  }

  // STEP 65
  async checkBio(userId: number) {
    const profile = await this.prisma.profile.findUnique({
      where: {
        userId,
      },
    });

    if (!profile) {
      return {
        completed: false,
        stage: 'PROFILE',
        message: 'Complete your profile first.',
      };
    }

    if (!profile.bio || profile.bio.trim().length === 0) {
      return {
        completed: false,
        stage: 'BIO',
        message: 'Please add your bio.',
      };
    }

    return {
      completed: true,
      stage: 'BIO',
      message: 'Bio completed.',
    };
  }

  // STEP 66
  async checkEmail(userId: number) {
    const profile = await this.prisma.profile.findUnique({
      where: {
        userId,
      },
    });

    if (!profile) {
      return {
        completed: false,
        stage: 'PROFILE',
        message: 'Complete your profile first.',
      };
    }

    if (!profile.emailVerified) {
      return {
        completed: false,
        stage: 'EMAIL',
        message: 'Please verify your email.',
      };
    }

    return {
      completed: true,
      stage: 'EMAIL',
      message: 'Email verified.',
    };
  }

  // STEP 67
  async checkContacts(userId: number) {
    const contacts = await this.prisma.contact.count({
      where: {
        userId,
      },
    });

    if (contacts === 0) {
      return {
        completed: false,
        stage: 'CONTACTS',
        message: 'Add at least one professional contact.',
      };
    }

    return {
      completed: true,
      stage: 'CONTACTS',
      message: 'Contacts completed.',
    };
  }

  // STEP 68
  async checkEvents(userId: number) {
    const events = await this.prisma.event.count({
      where: {
        userId,
      },
    });

    if (events === 0) {
      return {
        completed: false,
        stage: 'EVENTS',
        message: 'Attend at least one networking event.',
      };
    }

    return {
      completed: true,
      stage: 'EVENTS',
      message: 'Events completed.',
    };
  }

  // STEP 86
  async checkWorkflow(userId: number) {
    const profile = await this.checkProfile(userId);

    if (!profile.completed) {
      return profile;
    }

    const bio = await this.checkBio(userId);

    if (!bio.completed) {
      return bio;
    }

    const email = await this.checkEmail(userId);

    if (!email.completed) {
      return email;
    }

    const contacts = await this.checkContacts(userId);

    if (!contacts.completed) {
      return contacts;
    }

    const events = await this.checkEvents(userId);

    if (!events.completed) {
      return events;
    }

    // Build AI prompt
    const prompt = await this.buildPrompt(userId);

    // Generate AI suggestions
    const suggestions =
      await this.geminiService.generateRecommendations(prompt);

    // Save AI suggestions
    await this.recommendationsService.saveRecommendation(
      userId,
      suggestions,
    );

    return {
      completed: true,
      stage: 'AI',
      message: 'AI recommendations generated successfully.',
      recommendations: suggestions,
    };
  }

  // STEP 85
  private async buildPrompt(userId: number): Promise<string> {
    const user = await this.prisma.user.findUnique({
      where: {
        id: userId,
      },
      include: {
        profile: true,
        contacts: true,
        events: true,
      },
    });

    if (!user || !user.profile) {
      throw new NotFoundException('User profile not found.');
    }

    return `
You are an AI Career Mentor.

User Headline:
${user.profile.headline}

User Bio:
${user.profile.bio}

Professional Contacts:
${user.contacts.length}

Networking Events:
${user.events.length}

Based on this information, provide exactly 5 short, practical, actionable career improvement suggestions.

Number each suggestion.
Do not repeat points.
`;
  }
}