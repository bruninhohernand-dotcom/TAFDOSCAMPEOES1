# V5.8.1 — Gestão de equipe
## Acesso
Administrador: Painel admin > Equipe. Somente admin pode conceder ou retirar coordenação.
Coordenador: continua com perfil treinador e flag coordenador autorizada no servidor. Pode cadastrar e aprovar os convites que criou, suspender/reativar professores comuns e gerenciar vínculos com professores comuns. Não pode alterar administradores ou coordenadores, nem recebe acesso financeiro ou acesso clínico global. Professor comum mantém acesso aos alunos vinculados.
## Cadastro
1. Preencher nome, e-mail, WhatsApp, CREF e especialidade. A função convidar-professor-taf registra o convite antes de solicitar envio pelo Supabase Auth.
2. Novo usuário aceita convite e define senha. Conta existente utiliza login próprio; confirmar que o titular deseja mudar para perfil profissional antes de aprovar.
3. Gestor confere CREF e qualificação, então aprova. A aprovação exige e-mail confirmado e senha registrada. Não há verificação automática do CREF.
4. Administrador pode tornar um professor ativo coordenador. Suspensão revoga perfil profissional e flag de coordenação. Reativação retorna como professor comum. Nenhuma conta real recebeu coordenação nesta atualização.
## Configuração externa
- Authentication > URL Configuration: permitir https://bruninhohernand-dotcom.github.io/TAFDOSCAMPEOES1/?convite=1 e preservar URLs existentes.
- Authentication > Emails > Invite user: assunto "Convite para integrar a equipe | TAF dos Campeões"; corpo supabase/templates/invite.html. Preservar {{ .ConfirmationURL }}.
- Testar entrega real do SMTP Brevo e clique no convite em uma conta de teste controlada. Não publicar credenciais nem links de autenticação.
- O professor sem conta associada permanece como cadastro legado; a interface não o associa automaticamente. Evitar duplicar o registro sem revisão.
## Verificação
Teste SQL transacional com rollback: bloqueio aluno, cadastro coordenação, perfil pendente, aprovação após confirmação, proibição de escalonamento de coordenador, vínculo, suspensão, reativação e promoção pelo admin. Sintaxe JS aprovada. Entrega real e navegação publicada ainda não verificadas. O cadastro direto de alunos por professores não faz parte desta implementação; alunos continuam utilizando o cadastro próprio.
