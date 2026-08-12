import { PartialType } from "@nestjs/swagger";
import { CriarAgenciaRequestDto } from "./criar_agencia_request.dto";

export class AtualizarAgenciaRequestDto extends PartialType(
  CriarAgenciaRequestDto,
) {}
