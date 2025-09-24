import { ApiProperty } from '@nestjs/swagger'
import { IsEmail, IsString, IsOptional, MinLength } from 'class-validator'

export class CreateUserDto {
  @ApiProperty({ example: 'João Silva', description: 'Nome completo do usuário' })
  @IsString()
  @MinLength(2)
  name: string

  @ApiProperty({ example: 'joao@exemplo.com', description: 'Email do usuário' })
  @IsEmail()
  email: string

  @ApiProperty({ example: 'senha123', description: 'Senha do usuário', minLength: 6 })
  @IsString()
  @MinLength(6)
  password: string
}

export class UpdateUserDto {
  @ApiProperty({ example: 'João Silva', description: 'Nome completo do usuário', required: false })
  @IsOptional()
  @IsString()
  @MinLength(2)
  name?: string

  @ApiProperty({ example: 'joao@exemplo.com', description: 'Email do usuário', required: false })
  @IsOptional()
  @IsEmail()
  email?: string

  @ApiProperty({ example: 'novaSenha123', description: 'Nova senha do usuário', required: false, minLength: 6 })
  @IsOptional()
  @IsString()
  @MinLength(6)
  password?: string
}

export class UserResponseDto {
  @ApiProperty({ example: 'uuid-example', description: 'ID único do usuário' })
  id: string

  @ApiProperty({ example: 'João Silva', description: 'Nome completo do usuário' })
  name: string

  @ApiProperty({ example: 'joao@exemplo.com', description: 'Email do usuário' })
  email: string

  @ApiProperty({ example: '2024-01-15T10:30:00.000Z', description: 'Data de criação' })
  createdAt: Date

  @ApiProperty({ example: '2024-01-15T10:30:00.000Z', description: 'Data de atualização' })
  updatedAt: Date
}