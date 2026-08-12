import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  Length,
} from "class-validator";

export class CriarAgenciaRequestDto {
  @ApiProperty({
    description: "Nome principal ou razão social",
    example: "Agência Tech LTDA",
  })
  @IsString()
  @IsNotEmpty()
  @Length(1, 150)
  nome: string;

  @ApiPropertyOptional({ description: "Nome comercial", example: "Tech Jobs" })
  @IsString()
  @IsOptional()
  @Length(1, 150)
  nomeFantasia?: string;

  @ApiPropertyOptional({
    description: "CNPJ sem formatação",
    example: "12345678000199",
  })
  @IsString()
  @IsOptional()
  @Length(14, 14)
  cnpj?: string;

  @ApiProperty({
    description: "E-mail de contato",
    example: "contato@agenciatech.com",
  })
  @IsEmail()
  @IsNotEmpty()
  @Length(1, 150)
  email: string;

  @ApiPropertyOptional({
    description: "Telefone de contato",
    example: "1133334444",
  })
  @IsString()
  @IsOptional()
  @Length(1, 20)
  telefone?: string;

  @ApiPropertyOptional({
    description: "WhatsApp de contato",
    example: "11999998888",
  })
  @IsString()
  @IsOptional()
  @Length(1, 20)
  whatsapp?: string;

  @ApiPropertyOptional({
    description: "Site da agência",
    example: "https://agenciatech.com",
  })
  @IsString()
  @IsOptional()
  @Length(1, 200)
  site?: string;

  @ApiPropertyOptional({
    description: "CEP sem formatação",
    example: "01001000",
  })
  @IsString()
  @IsOptional()
  @Length(8, 8)
  cep?: string;

  @ApiPropertyOptional({
    description: "Logradouro",
    example: "Avenida Paulista",
  })
  @IsString()
  @IsOptional()
  @Length(1, 200)
  endereco?: string;

  @ApiPropertyOptional({ description: "Número do endereço", example: "1000" })
  @IsString()
  @IsOptional()
  @Length(1, 20)
  numero?: string;

  @ApiPropertyOptional({
    description: "Complemento do endereço",
    example: "Sala 42",
  })
  @IsString()
  @IsOptional()
  @Length(1, 100)
  complemento?: string;

  @ApiPropertyOptional({ description: "Bairro", example: "Bela Vista" })
  @IsString()
  @IsOptional()
  @Length(1, 100)
  bairro?: string;

  @ApiPropertyOptional({ description: "Cidade", example: "São Paulo" })
  @IsString()
  @IsOptional()
  @Length(1, 100)
  cidade?: string;

  @ApiPropertyOptional({ description: "UF", example: "SP" })
  @IsString()
  @IsOptional()
  @Length(2, 2)
  estado?: string;
}
