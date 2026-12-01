# Homologação V5.8 — 01/12/2026

## Resultado: aprovação parcial (não liberar cobranças)
- Banco: dois testes SQL com dados sintéticos em subtransações revertidas. Cadastro por trigger, avaliação (zero/nulo), aceite, agendamento por cidade, isolamento aluno/professor, vínculo, confirmação, assinatura simulada, bloqueio de treinos sem acesso, acesso a treino publicado com assinatura vigente, bloqueio de rascunho e de assinatura autoatribuída.
- Contato de professor: teste SQL confirmou nome para aluno vinculado, telefone somente com assinatura ativa, ausência de resultado para terceiro e revogação de EXECUTE para anon. Nenhum usuário, aluno ou professor fictício permaneceu.
- Interface: sintaxe JS aprovada; mock de seleção de assinatura ativa, contato e navegação para demonstrações passou. Commit 77ff6526ef22f5f09c4635e132e7268c83a26697.
- Edge Functions: sete funções principais ativas; revisão estática dos mecanismos de autenticação, IA, pagamento e revisão profissional. Não equivale a chamada autenticada.
- Avisos Supabase: cinco funções SECURITY DEFINER executáveis por autenticados e proteção contra senhas vazadas desativada; um aviso informativo de RLS sem políticas na tabela mp_eventos (interna).
- Sem alteração de preços, registros reais ou habilitação de cobranças.

## Bloqueadores de lançamento
- [ ] Abrir o site publicado em navegador real, verificar versão e erros de console.
- [ ] Verificar Site URL e Redirect URLs do Auth; criar contas piloto via formulário, receber e confirmar e-mail, testar recuperação de senha (não implementada).
- [ ] Testar upload de edital fictício, extração de índices, geração de treino e revisão/aprovação via funções reais.
- [ ] Testar check-in, execução, feedback, vídeo privado e impressão A4 em celular e desktop.
- [ ] Implementar upload privado de vídeo do aluno e feedback correspondente. O botão atual foi corrigido para abrir demonstrações, sem prometer upload inexistente.
- [ ] Validar indicação, renovação, cancelamento e liberação por webhook no ambiente de teste do Mercado Pago, sem cobrança real.
- [ ] Revisar funções privilegiadas restantes, proteção de senhas e privacidade/LGPD.
- [ ] Confirmar execução de GitHub Actions e publicação do commit. O acesso HTTP ao GitHub Pages não estava disponível neste ambiente.

## Aceite final
Só liberar a operação comercial após os testes pendentes, verificação de permissões com contas reais e aprovação do responsável. A assinatura usada no teste SQL foi fictícia e revertida; não houve transação Mercado Pago.
