import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Agencia } from "./agencia.model";
import { AgenciaService } from "./agencia.service";
import { AgenciaController } from "./agencia.controller";

@Module({
  imports: [TypeOrmModule.forFeature([Agencia])],
  controllers: [AgenciaController],
  providers: [AgenciaService],
  exports: [AgenciaService],
})
export class AgenciaModule {}
