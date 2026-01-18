import { Controller, Post, Body } from '@nestjs/common';
import { UserService } from './user.service';

@Controller('Ewallet')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post('signup')
  signup(@Body() user: any) {
    return this.userService.register(user);
  }


  @Post('login')
  login(@Body() body: any) {
    const { email, password } = body;
    return this.userService.login(email, password);
  }
}


