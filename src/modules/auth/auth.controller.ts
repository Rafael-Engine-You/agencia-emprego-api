import { Controller, Post } from '@nestjs/common';

@Controller('auth')
export class AuthController {

    @Post("/registrar")
    async registrar():Promise<void> {}

    @Post("/logar")
    async autenticar():Promise<void> {}
}
