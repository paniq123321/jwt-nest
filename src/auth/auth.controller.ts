import { Controller, Post, Body } from '@nestjs/common';
import { AuthPayloadDto } from "./dto/auth.dto";

@Controller('auth')
export class AuthController {
  @Post('login')
  login(@Body() authPayCard: AuthPayloadDto){

  }
}
