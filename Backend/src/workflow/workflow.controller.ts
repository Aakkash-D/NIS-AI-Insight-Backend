import {
  Controller,
  Get,
  Param,
  ParseIntPipe,
} from '@nestjs/common';

import { WorkflowService } from './workflow.service';

@Controller('workflow')
export class WorkflowController {
  constructor(
    private readonly workflowService: WorkflowService,
  ) {}

  @Get('check/:userId')
  checkWorkflow(
    @Param('userId', ParseIntPipe) userId: number,
  ) {
    return this.workflowService.checkWorkflow(userId);
  }
}