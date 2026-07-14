import { IsNotEmpty, IsString, IsInt } from 'class-validator';

export class CreateProfileDto {
  @IsInt()
  userId!: number;

  @IsString()
  @IsNotEmpty()
  headline!: string;

  @IsString()
  @IsNotEmpty()
  bio!: string;
}