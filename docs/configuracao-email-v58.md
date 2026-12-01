# Configuração de e-mails — V5.8
Os modelos em português foram preparados em supabase/templates. Não estão ativos no Auth hospedado até a configuração no Dashboard.

1. Supabase > Authentication > Email Templates: Confirm signup: assunto "Confirme seu cadastro | TAF dos Campeões" e conteúdo de confirmation.html.
2. Reset password: assunto "Recuperação de senha | TAF dos Campeões" e conteúdo de recovery.html.
3. Preservar a variável de confirmação `{{ .ConfirmationURL }}`. Não inserir tokens fixos.
4. Configurar SMTP próprio com remetente de domínio verificado, autenticação SPF/DKIM e, preferencialmente, DMARC. Nunca colocar senha SMTP no GitHub.
5. Confirmar Site URL e URLs permitidas para o site atual e para a rota ?recuperar=1.
6. Testar entrega e links com endereço de aluno que não pertence à equipe Supabase.
Documentação: https://supabase.com/docs/guides/auth/auth-email-templates e https://supabase.com/docs/guides/auth/auth-smtp.
