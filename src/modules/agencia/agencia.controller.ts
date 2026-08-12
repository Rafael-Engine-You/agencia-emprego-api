import {
  Controller,
  Get,
  Post,
  Patch,
  Body,
  UseGuards,
  Req,
  HttpStatus,
} from "@nestjs/common";
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from "@nestjs/swagger";
import { AgenciaService } from "./agencia.service";
import { CriarAgenciaRequestDto } from "./dto/criar_agencia_request.dto";
import { AtualizarAgenciaRequestDto } from "./dto/atualizar_agencia_request.dto";

@ApiTags("Agências")
@ApiBearerAuth()
@Controller("agencias")
export class AgenciaController {
  constructor(private readonly agenciaService: AgenciaService) {}

  @Post()
  @ApiOperation({ summary: "Cadastrar a Agência do usuário autenticado" })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: "Agência criada com sucesso.",
  })
  @ApiResponse({
    status: HttpStatus.CONFLICT,
    description: "Usuário já possui uma agência cadastrada.",
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: "Não autorizado.",
  })
  create(@Req() req: any, @Body() dto: CriarAgenciaRequestDto) {
    const usuarioId = req.user.id;
    return this.agenciaService.create(usuarioId, dto);
  }

  @Get("me")
  @ApiOperation({
    summary: "Carregar os dados da Agência do usuário autenticado",
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: "Dados da agência retornados com sucesso.",
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: "Agência não encontrada.",
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: "Não autorizado.",
  })
  findMyAgency(@Req() req: any) {
    const usuarioId = req.user.id;
    return this.agenciaService.findMyAgency(usuarioId);
  }

  @Patch("me")
  @ApiOperation({
    summary: "Alterar os dados da Agência do usuário autenticado",
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: "Agência atualizada com sucesso.",
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: "Agência não encontrada.",
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: "Não autorizado.",
  })
  updateMyAgency(@Req() req: any, @Body() dto: AtualizarAgenciaRequestDto) {
    const usuarioId = req.user.id;
    return this.agenciaService.updateMyAgency(usuarioId, dto);
  }
}
