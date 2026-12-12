import bcrypt from "bcryptjs";

const senha = process.argv[2];

if (!senha) {
  console.error("Informe a senha: node server/gerar-hash.js SUA_SENHA");
  process.exit(1);
}

console.log(await bcrypt.hash(senha, 10));
