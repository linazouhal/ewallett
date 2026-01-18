import { Controller,Post,Body } from '@nestjs/common';
import { UserService } from 'src/user/user.service';

@Controller('Ewallet')
export class AppController {
  constructor(private readonly userService: UserService) {}

  
@Post('signup')
signup(@Body() user:any){
  return this.userService.register(user);
}



}